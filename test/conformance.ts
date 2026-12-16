// Amino JSON conformance: every message the chain can sign in SIGN_MODE_LEGACY_AMINO_JSON,
// checked against the sign docs the chain itself produced (test/fixtures/amino, refreshed with
// `npm run fixtures:amino`). The package is imported the way a consumer imports it, so the
// codecs are the ones registered at module load. The *.test.ts files run these suites in each
// registration mode a consumer can be in.
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { makeSignDoc, serializeSignDoc } from '@interchainjs/amino';
import { AminoSigner } from '@interchainjs/cosmos';
import { decodePubkey } from '@interchainjs/pubkey';

import { GlobalDecoderRegistry } from '../src';
import { Any } from '../src/google/protobuf/any';
import { MsgExec } from '../src/cosmos/authz/v1beta1/tx';
import { BaseAccount } from '../src/cosmos/auth/v1beta1/auth';
import { PrivKey as Ed25519PrivKey, PubKey as Ed25519PubKey } from '../src/cosmos/crypto/ed25519/keys';
import { LegacyAminoPubKey } from '../src/cosmos/crypto/multisig/keys';
import { PrivKey as Secp256k1PrivKey, PubKey as Secp256k1PubKey } from '../src/cosmos/crypto/secp256k1/keys';
import { MsgCreateClient, MsgUpdateClient } from '../src/ibc/core/client/v1/tx';
import { ClientState, ConsensusState, Header } from '../src/ibc/lightclients/tendermint/v1/tendermint';

export interface FixtureCase {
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

const fixtureDir = join(__dirname, 'fixtures/amino');
const fixtures: Fixtures = JSON.parse(readFileSync(join(fixtureDir, 'sign_docs.json'), 'utf8'));
const source: { commit: string; cases: number } = JSON.parse(readFileSync(join(fixtureDir, 'source.json'), 'utf8'));
export const { signer, fee, memo, cases } = fixtures;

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

export function codecOf(typeUrl: string) {
  const codec = GlobalDecoderRegistry.getAminoCodec<any, any, any>(typeUrl);
  if (!codec) throw new Error(`no bzejs type for ${typeUrl}`);
  return codec;
}

const bytes = (b64: string) => new Uint8Array(Buffer.from(b64, 'base64'));
const b64 = (u: Uint8Array) => Buffer.from(u).toString('base64');
const decodeCase = (c: FixtureCase) => codecOf(c.type_url).decode(bytes(c.proto_b64));

function signDocOf(msgs: unknown[]): string {
  const doc = makeSignDoc(msgs as any, fee, signer.chain_id, memo, signer.account_number, signer.sequence);
  return new TextDecoder().decode(serializeSignDoc(doc));
}

/**
 * The chain's protobuf of every case with the same type and sign doc. A `sparse` twin encodes
 * the same message with fewer bytes (e.g. without an empty non-nullable sub-message, which gogo
 * writes) and has the same sign doc, so the amino JSON can only give back one of the twins'
 * bytes: a round trip must give back the chain's bytes of one of them, exactly.
 */
const chainBytes = new Map<string, string[]>();
for (const c of cases) {
  const key = `${c.type_url}\n${c.sign_doc}`;
  chainBytes.set(key, [...(chainBytes.get(key) ?? []), c.proto_b64]);
}
const twinsOf = (c: FixtureCase) => chainBytes.get(`${c.type_url}\n${c.sign_doc}`)!;

function assertChainBytes(c: FixtureCase, encoded: Uint8Array, what: string) {
  const got = b64(encoded);
  const expected = twinsOf(c);
  assert.ok(expected.includes(got), `${what} encodes to ${got}, the chain's bytes are ${expected.join(' or ')}`);
}

/** the signing client's encoder (interchainjs, the dapps): fromPartial, then encode */
const encodeLikeSigningClient = (typeUrl: string, value: unknown) => {
  const codec = codecOf(typeUrl);
  return codec.encode(codec.fromPartial(value)).finish();
};

const NESTED_MSG_FIELDS = ['msgs', 'messages'];
/** interface implementations packed in an Any, which bzejs gives back decoded with their $typeUrl */
const INTERFACE_FIELDS: Record<string, (m: any) => unknown> = {
  '/cosmos.authz.v1beta1.MsgGrant': (m) => m.grant?.authorization,
  '/cosmos.feegrant.v1beta1.MsgGrantAllowance': (m) => m.allowance,
  '/cosmos.gov.v1.MsgExecLegacyContent': (m) => m.content,
};

export function conformanceSuites(mode: string): void {
  describe(`${mode}: amino conformance fixtures`, () => {
    it('are complete', () => {
      assert.equal(cases.length, source.cases, `sign_docs.json has ${cases.length} cases, source.json records ${source.cases}`);
    });

    it('cover only message types bzejs has', () => {
      const missing = [...new Set(cases.map((c) => c.type_url))].filter((t) => !GlobalDecoderRegistry.getAminoCodec(t));
      assert.deepEqual(missing, [], `type URLs without a bzejs type: ${missing.join(', ')}`);
    });

    it('cover every bze message bzejs has', () => {
      // a chain release adds a message: regenerated bzejs with stale fixtures fails here
      const covered = new Set(cases.map((c) => c.type_url));
      const bzeMsgs = Object.entries(GlobalDecoderRegistry.aminoCodecs)
        // selected by type URL, so a message without an amino.name is not left out
        .filter(([typeUrl]) => /^\/bze\..*\.Msg\w+$/.test(typeUrl) && !typeUrl.endsWith('Response'))
        .map(([typeUrl]) => typeUrl);
      assert.ok(bzeMsgs.length > 0, 'no bze messages registered');
      const uncovered = bzeMsgs.filter((t) => !covered.has(t));
      assert.deepEqual(uncovered, [], `bze messages without a fixture case: ${uncovered.join(', ')}`);
    });

    it('keep Any in the main registry', () => {
      assert.equal(GlobalDecoderRegistry.getDecoder(Any.typeUrl), Any);
    });
  });

  describe(`${mode}: toAminoMsg matches the chain`, () => {
    for (const c of cases) {
      it(c.name, () => {
        const aminoMsg = codecOf(c.type_url).toAminoMsg!(decodeCase(c));
        assert.equal(canonical(aminoMsg), canonical(c.amino_msg));
        assert.equal(signDocOf([aminoMsg]), c.sign_doc);
      });
    }
  });

  describe(`${mode}: fromAmino gives back the chain's message`, () => {
    for (const c of cases) {
      it(c.name, () => {
        const codec = codecOf(c.type_url);
        const message = codec.fromAminoMsg!(c.amino_msg as any);
        assertChainBytes(c, codec.encode(message).finish(), 'encode(fromAminoMsg(amino_msg))');
        assertChainBytes(c, encodeLikeSigningClient(c.type_url, message), 'the signing client encoding of fromAminoMsg(amino_msg)');
      });
    }
  });

  describe(`${mode}: the signing client encodes decoded messages`, () => {
    // fromPartial must keep every field (nested packed messages included). The bytes are compared
    // with encode(decode(proto)), not the chain's: a sparse case leaves a non-nullable
    // sub-message out, decode() gives it back unset and encode() then writes it empty, which the
    // chain reads as the same message but which is not byte-equal to either twin
    for (const c of cases) {
      it(c.name, () => {
        const decoded = decodeCase(c);
        assert.equal(
          b64(encodeLikeSigningClient(c.type_url, decoded)),
          b64(codecOf(c.type_url).encode(decodeCase(c)).finish()),
        );
      });
    }
  });

  describe(`${mode}: nested messages`, () => {
    // a MsgExec, a DAO or a gov proposal carries its messages packed ({ typeUrl, value: bytes }):
    // decode() and fromAmino leave them that way, the shape callers build and the converters read;
    // an interface implementation (authorization, allowance, content) comes back decoded
    const nested = cases.filter((c) => NESTED_MSG_FIELDS.some((f) => (decodeCase(c)[f] ?? []).length > 0));
    it('are covered by the fixtures', () => assert.ok(nested.length > 0));
    for (const c of nested) {
      it(`${c.name} stays packed`, () => {
        const codec = codecOf(c.type_url);
        for (const [how, message] of [['decode', decodeCase(c)], ['fromAminoMsg', codec.fromAminoMsg!(c.amino_msg as any)]]) {
          for (const f of NESTED_MSG_FIELDS) {
            for (const m of message[f] ?? []) {
              assert.equal(typeof m.typeUrl, 'string', `${how}: ${f} entry has no typeUrl`);
              assert.ok(m.value instanceof Uint8Array, `${how}: ${f} entry ${m.typeUrl} was unpacked`);
              assert.ok(GlobalDecoderRegistry.getAminoCodec(m.typeUrl), `no bzejs type for ${m.typeUrl}`);
            }
          }
        }
      });
    }
    const withInterface = cases.filter((c) => INTERFACE_FIELDS[c.type_url] && INTERFACE_FIELDS[c.type_url](decodeCase(c)));
    it('include interface implementations', () => assert.ok(withInterface.length > 0));
    for (const c of withInterface) {
      it(`${c.name} gives back its interface implementation decoded`, () => {
        const value: any = INTERFACE_FIELDS[c.type_url](codecOf(c.type_url).fromAminoMsg!(c.amino_msg as any));
        assert.equal(typeof value?.$typeUrl, 'string', `not decoded: ${JSON.stringify(value)}`);
        assert.ok(GlobalDecoderRegistry.getAminoCodec(value.$typeUrl));
      });
    }

    it('of an unknown type cannot be signed', () => {
      const exec = { grantee: 'bze1v9skzctpv9skzctpv9skzctpv9skzctprx5np2', msgs: [{ typeUrl: '/unknown.v1.MsgNope', value: new Uint8Array([10, 1, 97]) }] };
      assert.throws(() => MsgExec.toAminoMsg(exec as any), /No amino codec for the packed message \/unknown\.v1\.MsgNope/);
    });
  });

  describe(`${mode}: packed public keys`, () => {
    // the chain writes key types with amino.message_encoding: a single key as the base64 of its
    // bytes (key_field), a multisig as {pubkeys, threshold as a string} (threshold_string);
    // decodePubkey, the converter MsgCreateValidator uses, is the independent reference
    const b64 = (bytes: Uint8Array) => Buffer.from(bytes).toString('base64');
    const secpKey = (fill: number) => Uint8Array.from([2, ...new Array(32).fill(fill)]);
    const secpAny = (key: Uint8Array) => ({ typeUrl: Secp256k1PubKey.typeUrl, value: Secp256k1PubKey.encode({ key }).finish() });
    const roundTrip = (any: { typeUrl: string; value: Uint8Array }) => {
      const back = GlobalDecoderRegistry.wrapAny(GlobalDecoderRegistry.fromAminoMsg(GlobalDecoderRegistry.toAminoMsg(any)));
      assert.equal(back.typeUrl, any.typeUrl);
      assert.deepEqual(Buffer.from(back.value), Buffer.from(any.value));
    };

    it('secp256k1', () => {
      const key = secpKey(7);
      const any = secpAny(key);
      const want = { type: 'tendermint/PubKeySecp256k1', value: b64(key) };
      assert.deepEqual(GlobalDecoderRegistry.toAminoMsg(any), want);
      assert.deepEqual(decodePubkey(any), want);
      roundTrip(any);
      const account = { address: 'bze1v9skzctpv9skzctpv9skzctpv9skzctprx5np2', pubKey: any, accountNumber: 4n, sequence: 2n };
      assert.deepEqual(BaseAccount.toAmino(account).public_key, want);
      assert.deepEqual(Buffer.from(BaseAccount.encode(BaseAccount.fromAmino(BaseAccount.toAmino(account))).finish()),
        Buffer.from(BaseAccount.encode(account).finish()));
    });

    it('ed25519, as in the MsgCreateValidator fixture', () => {
      const fixture = cases.find((c) => c.type_url === '/cosmos.staking.v1beta1.MsgCreateValidator');
      assert.ok(fixture, 'no MsgCreateValidator fixture');
      const want = (fixture.amino_msg.value as any).pubkey;
      assert.equal(want.type, 'tendermint/PubKeyEd25519');
      const any = { typeUrl: Ed25519PubKey.typeUrl, value: Ed25519PubKey.encode({ key: Buffer.from(want.value, 'base64') }).finish() };
      assert.deepEqual(GlobalDecoderRegistry.toAminoMsg(any), want);
      assert.deepEqual(decodePubkey(any), want);
      roundTrip(any);
    });

    it('multisig', () => {
      const keys = [secpKey(1), secpKey(3)];
      const any = {
        typeUrl: LegacyAminoPubKey.typeUrl,
        value: LegacyAminoPubKey.encode({ threshold: 2, publicKeys: keys.map(secpAny) }).finish(),
      };
      const want = {
        type: 'tendermint/PubKeyMultisigThreshold',
        value: { pubkeys: keys.map((k) => ({ type: 'tendermint/PubKeySecp256k1', value: b64(k) })), threshold: '2' },
      };
      assert.deepEqual(GlobalDecoderRegistry.toAminoMsg(any), want);
      assert.deepEqual(decodePubkey(any), want);
      roundTrip(any);
    });
    it('an empty key is null, and null or "" reads back as an empty key', () => {
      // the chain's key_field encoder writes null for an empty key
      for (const codec of [Secp256k1PubKey, Ed25519PubKey, Secp256k1PrivKey, Ed25519PrivKey] as any[]) {
        assert.equal(codec.toAmino({ key: new Uint8Array() }), null);
        assert.deepEqual(codec.toAminoMsg({ key: new Uint8Array() }).value, null);
        for (const amino of [null, '']) {
          const back = codec.fromAmino(amino);
          assert.deepEqual(Buffer.from(back.key), Buffer.alloc(0));
          assert.equal(codec.encode(back).finish().length, 0);
        }
      }
    });

    it('private keys', () => {
      const secp = new Uint8Array(32).fill(9);
      const ed = new Uint8Array(64).fill(5);
      for (const [codec, key, type] of [
        [Secp256k1PrivKey, secp, 'tendermint/PrivKeySecp256k1'],
        [Ed25519PrivKey, ed, 'tendermint/PrivKeyEd25519'],
      ] as [any, Uint8Array, string][]) {
        const any = { typeUrl: codec.typeUrl, value: codec.encode({ key }).finish() };
        assert.deepEqual(GlobalDecoderRegistry.toAminoMsg(any), { type, value: b64(key) });
        assert.equal(codec.toAmino({ key }), b64(key));
        assert.deepEqual(Buffer.from(codec.fromAmino(b64(key)).key), Buffer.from(key));
        roundTrip(any);
      }
    });

    it('multisig without keys', () => {
      // the chain's threshold_string encoder writes an empty key list as []
      const any = { typeUrl: LegacyAminoPubKey.typeUrl, value: LegacyAminoPubKey.encode({ threshold: 1, publicKeys: [] }).finish() };
      assert.deepEqual(GlobalDecoderRegistry.toAminoMsg(any), { type: 'tendermint/PubKeyMultisigThreshold', value: { pubkeys: [], threshold: '1' } });
      roundTrip(any);
    });
  });

  describe(`${mode}: packed IBC client types`, () => {
    // a plain google.protobuf.Any is written as {type, value}: the amino.name of the packed
    // message, or its type URL when it has none, as for every packed message
    // packed as the chain re-encodes them: decode() sets every non-nullable sub-message, so the
    // bytes include the empty ones fromAmino restores
    const pack = (codec: any, value: unknown) => ({ typeUrl: codec.typeUrl, value: codec.encode(codec.decode(codec.encode(value).finish())).finish() });
    const signer = 'bze1v9skzctpv9skzctpv9skzctpv9skzctprx5np2';
    const clientState = ClientState.fromPartial({ chainId: 'beezee-1', trustLevel: { numerator: 1n, denominator: 3n }, latestHeight: { revisionNumber: 1n, revisionHeight: 42n } });
    const consensusState = ConsensusState.fromPartial({ timestamp: new Date('2026-01-02T03:04:05Z'), root: { hash: new Uint8Array([1, 2, 3]) }, nextValidatorsHash: new Uint8Array([4, 5]) });
    const header = Header.fromPartial({ trustedHeight: { revisionNumber: 1n, revisionHeight: 41n } });
    const sameBytes = (codec: any, msg: unknown) => assert.deepEqual(
      Buffer.from(codec.encode(codec.fromAminoMsg(codec.toAminoMsg(msg))).finish()), Buffer.from(codec.encode(msg).finish()));

    it('MsgCreateClient client_state and consensus_state', () => {
      const msg = { clientState: pack(ClientState, clientState), consensusState: pack(ConsensusState, consensusState), signer };
      const amino = MsgCreateClient.toAmino(msg);
      assert.deepEqual(amino.client_state, { type: '/ibc.lightclients.tendermint.v1.ClientState', value: ClientState.toAmino(clientState) });
      assert.deepEqual(amino.consensus_state, { type: '/ibc.lightclients.tendermint.v1.ConsensusState', value: ConsensusState.toAmino(consensusState) });
      sameBytes(MsgCreateClient, msg);
    });

    it('MsgUpdateClient client_message', () => {
      const msg = { clientId: '07-tendermint-0', clientMessage: pack(Header, header), signer };
      assert.deepEqual(MsgUpdateClient.toAmino(msg).client_message, { type: '/ibc.lightclients.tendermint.v1.Header', value: Header.toAmino(header) });
      sameBytes(MsgUpdateClient, msg);
    });

    it('of an unknown type cannot be signed', () => {
      const msg = { clientState: { typeUrl: '/unknown.v1.ClientState', value: new Uint8Array([10, 1, 97]) }, signer };
      assert.throws(() => MsgCreateClient.toAminoMsg(msg as any), /No amino codec for the packed message \/unknown\.v1\.ClientState/);
    });
  });

  describe(`${mode}: the sign doc an amino wallet receives`, () => {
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
      client.addEncoders(typeUrls.map((typeUrl) => ({
        typeUrl,
        fromPartial: codecOf(typeUrl).fromPartial,
        encode: (v: any) => encodeLikeSigningClient(typeUrl, v),
      })));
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
}
