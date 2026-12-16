// Amino JSON conformance: every message the chain can sign in SIGN_MODE_LEGACY_AMINO_JSON,
// checked against the sign docs the chain itself produced (test/fixtures/amino, refreshed with
// `npm run fixtures:amino`). The package is imported the way a consumer imports it, so the
// codecs are the ones registered at module load.
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { makeSignDoc, serializeSignDoc } from '@interchainjs/amino';
import { AminoSigner } from '@interchainjs/cosmos';

import { GlobalDecoderRegistry } from '../src';

interface FixtureCase {
  name: string;
  type_url: string;
  proto_b64: string;
  amino_msg: { type: string; value: unknown };
  sign_doc: string;
}

interface Fixtures {
  signer: { chain_id: string; account_number: string; sequence: string };
  fee: { amount: { amount: string; denom: string }[]; gas: string };
  memo: string;
  cases: FixtureCase[];
}

const fixtures: Fixtures = JSON.parse(
  readFileSync(join(__dirname, 'fixtures/amino/sign_docs.json'), 'utf8'),
);
const { signer, fee, memo, cases } = fixtures;

/** JSON with sorted keys, the form the chain signs */
function canonical(value: unknown): string {
  const sort = (v: any): any => {
    if (Array.isArray(v)) return v.map(sort);
    if (v && typeof v === 'object' && !(v instanceof Uint8Array)) {
      return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort(v[k])]));
    }
    return v;
  };
  return JSON.stringify(sort(value), (_k, v) => {
    if (typeof v === 'bigint') throw new Error(`bigint ${v} in amino JSON`);
    if (v instanceof Uint8Array) throw new Error('raw bytes in amino JSON');
    return v;
  });
}

function codecOf(typeUrl: string) {
  const codec = GlobalDecoderRegistry.getAminoCodec<any, any, any>(typeUrl);
  if (!codec) throw new Error(`no bzejs type for ${typeUrl}`);
  return codec;
}

const bytes = (b64: string) => new Uint8Array(Buffer.from(b64, 'base64'));
const b64 = (u: Uint8Array) => Buffer.from(u).toString('base64');
const decodeCase = (c: FixtureCase) => codecOf(c.type_url).decode(bytes(c.proto_b64));
/** the canonical protobuf of a case: its bytes decoded and encoded again */
const reencoded = (c: FixtureCase) => b64(codecOf(c.type_url).encode(decodeCase(c)).finish());

function signDocOf(msgs: unknown[]): string {
  const doc = makeSignDoc(msgs as any, fee, signer.chain_id, memo, signer.account_number, signer.sequence);
  return new TextDecoder().decode(serializeSignDoc(doc));
}

describe('amino conformance fixtures', () => {
  it('cover every message type with a bzejs codec', () => {
    assert.ok(cases.length > 0, 'no fixture cases');
    const missing = [...new Set(cases.map((c) => c.type_url))].filter(
      (t) => !GlobalDecoderRegistry.getAminoCodec(t),
    );
    assert.deepEqual(missing, [], `type URLs without a bzejs type: ${missing.join(', ')}`);
  });
});

describe('toAminoMsg matches the chain', () => {
  for (const c of cases) {
    it(c.name, () => {
      const codec = codecOf(c.type_url);
      const aminoMsg = codec.toAminoMsg!(decodeCase(c));
      assert.equal(canonical(aminoMsg), canonical(c.amino_msg));
      assert.equal(signDocOf([aminoMsg]), c.sign_doc);
    });
  }
});

describe('fromAmino round trips to the chain message', () => {
  // the `sparse` twin of a case encodes the same message with fewer bytes and has the same sign
  // doc, so the amino JSON can only give back one of them: any twin's canonical bytes match
  const twins = new Map<string, string[]>();
  for (const c of cases) {
    const key = `${c.type_url}\n${c.sign_doc}`;
    twins.set(key, [...(twins.get(key) ?? []), reencoded(c)]);
  }
  for (const c of cases) {
    it(c.name, () => {
      const codec = codecOf(c.type_url);
      const message = codec.fromAminoMsg!(c.amino_msg as any);
      const encoded = b64(codec.encode(message).finish());
      const expected = twins.get(`${c.type_url}\n${c.sign_doc}`)!;
      assert.ok(
        expected.includes(encoded),
        `fromAmino(amino_msg) encodes to ${encoded}, expected one of ${expected.join(', ')}`,
      );
    });
  }
});

describe('nested messages', () => {
  // a MsgExec, a DAO or a gov proposal carries its messages packed ({ typeUrl, value: bytes }):
  // decode() must leave them that way, the shape callers build and the converters read
  const nested = cases.filter((c) => {
    const m = decodeCase(c);
    return ['msgs', 'messages'].some((f) => Array.isArray(m[f]) && m[f].length > 0);
  });
  it('are covered by the fixtures', () => assert.ok(nested.length > 0));
  for (const c of nested) {
    it(`${c.name} stays packed after decode`, () => {
      const message = decodeCase(c);
      for (const f of ['msgs', 'messages']) {
        for (const m of message[f] ?? []) {
          assert.equal(typeof m.typeUrl, 'string');
          assert.ok(m.value instanceof Uint8Array, `${f} entry ${m.typeUrl} was unpacked`);
          assert.ok(GlobalDecoderRegistry.getAminoCodec(m.typeUrl), `no bzejs type for ${m.typeUrl}`);
        }
      }
    });
  }
});

describe('the sign doc an amino wallet receives', () => {
  // the path of the dapps: an interchainjs amino signer with an offline amino signer (Keplr, Leap)
  // plugged in; the wallet gets the StdSignDoc object and serializes it itself
  const address = 'bze1v9skzctpv9skzctpv9skzctpv9skzctprx5np2';
  const typeUrls = [...new Set(cases.map((c) => c.type_url))];

  async function signDocSentToWallet(c: FixtureCase): Promise<unknown> {
    let received: unknown;
    const wallet = {
      getAccounts: async () => [{ address, algo: 'secp256k1', pubkey: new Uint8Array(33).fill(2) }],
      signAmino: async (_signer: string, signDoc: unknown) => {
        received = signDoc;
        throw new Error('captured');
      },
    };
    const client = new AminoSigner(wallet as any, { queryClient: {} as any, chainId: signer.chain_id });
    client.addEncoders(typeUrls.map((typeUrl) => {
      const codec = codecOf(typeUrl);
      return { typeUrl, fromPartial: codec.fromPartial, encode: (v: any) => codec.encode(codec.fromPartial(v)).finish() };
    }));
    client.addConverters(typeUrls.map((typeUrl) => {
      const codec = codecOf(typeUrl);
      return { typeUrl, aminoType: codec.aminoType!, toAmino: codec.toAmino!, fromAmino: codec.fromAmino! };
    }));
    await assert.rejects(
      client.sign({
        messages: [{ typeUrl: c.type_url, value: decodeCase(c) }],
        fee,
        memo,
        options: {
          signerAddress: address,
          chainId: signer.chain_id,
          accountNumber: BigInt(signer.account_number),
          sequence: BigInt(signer.sequence),
        },
      }),
      /captured/,
    );
    return received;
  }

  for (const c of cases) {
    it(c.name, async () => {
      const signDoc = await signDocSentToWallet(c);
      assert.equal(new TextDecoder().decode(serializeSignDoc(signDoc as any)), c.sign_doc);
    });
  }
});
