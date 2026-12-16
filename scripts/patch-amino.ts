// Post-generation patches that make the generated amino converters produce exactly the JSON
// the chain signs (`cosmossdk.io/x/tx` aminojson, SIGN_MODE_LEGACY_AMINO_JSON).
//
// The chain decodes every message, nested Any included, into its gogoproto Go type and
// re-encodes it before building the sign doc. So a field is in the amino JSON when the Go
// type sets it after that round trip, or when it carries (amino.dont_omitempty):
//   - non-nullable sub-messages and non-nullable customtype fields (math.Int, LegacyDec) are
//     always set: an empty sub-message is `{}`, a zero Int is "0", a zero Dec "0.000000000000000000";
//   - scalars, enums, bytes, lists and nullable fields are set only when non-zero / non-empty;
//   - an unset field with dont_omitempty is written as its zero value, an empty list as `null`,
//     or `[]` with (amino.encoding) = "legacy_coins";
//   - a LegacyDec with (cosmos_proto.scalar) = "cosmos.Dec" is written with a point and
//     18 decimals, a LegacyDec without it as its raw 18-decimal integer;
//   - a message without (amino.name) is named by its type URL.
// Every rule below is driven by those proto annotations and applies to every generated file.
// Each patch throws when the generated code it expects is not there, so a telescope upgrade
// that changes its output stops codegen instead of silently dropping a fix.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'fs';
import { dirname, join, relative, sep } from 'path';
import { loadMessages, loadProtoFiles, ProtoField, ProtoMessage, qualifySamePackageTypes } from './proto-annotations';

const srcDir = join(__dirname, '../src');
const protosDir = join(__dirname, '../protos');

const LEGACY_DEC = 'cosmossdk.io/math.LegacyDec';
const INT_TYPES = ['int64', 'uint64', 'sint64', 'fixed64', 'sfixed64'];
const NUMBER_TYPES = ['int32', 'uint32', 'sint32', 'fixed32', 'sfixed32', 'double', 'float'];
const SCALAR_TYPES = [...INT_TYPES, ...NUMBER_TYPES, 'string', 'bool', 'bytes'];

function fail(msg: string): never {
  throw new Error(`patch-amino: ${msg}`);
}

function listTs(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...listTs(p));
    else if (name.endsWith('.ts')) out.push(p);
  }
  return out;
}

function replaceOnce(content: string, file: string, from: string, to: string): string {
  if (!content.includes(from)) fail(`expected pattern not found in ${file}\n--- expected ---\n${from}\n---`);
  return content.replace(from, to);
}

// ---------------------------------------------------------------------------------------------
// field rules

const opt = (f: ProtoField, name: string) => f.options[name];
const dontOmit = (f: ProtoField) => opt(f, '(amino.dont_omitempty)') === true;
const nonNullable = (f: ProtoField) => opt(f, '(gogoproto.nullable)') === false;
const customType = (f: ProtoField) => opt(f, '(gogoproto.customtype)') as string | undefined;
const isLegacyDec = (f: ProtoField) => customType(f) === LEGACY_DEC;
/** written with a point and 18 decimals by the chain's cosmos.Dec encoder */
const isScalarDec = (f: ProtoField) => isLegacyDec(f) && opt(f, '(cosmos_proto.scalar)') === 'cosmos.Dec';
/** written as "0" when empty by the chain's cosmos.Int encoder */
const isCosmosInt = (f: ProtoField) =>
  /(^|[./])Int$/.test(customType(f) ?? '') || opt(f, '(cosmos_proto.scalar)') === 'cosmos.Int';
/** the gogoproto Go type always sets it, so the chain always writes it */
const alwaysSet = (f: ProtoField) => nonNullable(f) && (!SCALAR_TYPES.includes(f.type) || customType(f) !== undefined);
const aminoKey = (f: ProtoField) => (opt(f, '(amino.field_name)') as string | undefined) ?? f.orig;

/** the value written for an unset field: its zero value with dont_omitempty, otherwise omitted */
function unset(f: ProtoField, zero: string): string {
  return dontOmit(f) ? zero : 'undefined';
}

interface Stmt {
  text: string;
  key: string;
}

/** Splits a generated toAmino body into one statement per field (`if/else` blocks included). */
function splitStatements(body: string): Stmt[] {
  const groups: string[][] = [];
  for (const line of body.split('\n')) {
    // a statement starts at an `obj.x = ...;` or `if (...) {` line; `} else {`, `}` and deeper lines continue it
    if (/^    (obj\.|if \()/.test(line)) groups.push([line]);
    else if (groups.length && /^    (\}|  )/.test(line)) groups[groups.length - 1].push(line);
    else fail(`unexpected toAmino line:\n${line}`);
  }
  return groups.map((g) => {
    const text = g.join('\n');
    const key = /obj\.(\w+) =/.exec(text)?.[1];
    if (!key) fail(`cannot read the field of a toAmino statement:\n${text}`);
    return { text, key };
  });
}

const isAnyType = (f: ProtoField) => f.type === 'google.protobuf.Any' || f.type === 'Any';
const isPlainAny = (f: ProtoField, st: string) => isAnyType(f) && /\bAny\.toAmino\(/.test(st);

/**
 * The chain refuses to encode an unset nullable message field that has (amino.dont_omitempty):
 * no rule here can match it, so such a field stops codegen until one is written.
 */
function noNilWithDontOmit(f: ProtoField, where: string): void {
  if (!f.repeated && dontOmit(f) && !nonNullable(f)) {
    fail(`${where}: nullable message field with amino.dont_omitempty has no amino rule`);
  }
}

/** The new toAmino statement of one field, or null to keep the generated one. */
function toAminoStatement(msg: ProtoMessage, f: ProtoField, st: string): string | null {
  const m = `message.${f.camel}`;
  const where = `${msg.fullName}.${f.orig}`;
  const assign = (expr: string) => `    obj.${aminoKey(f)} = ${expr};`;

  if (f.isMap || f.isOneOf) return null;
  // a plain google.protobuf.Any (no accepts_interface) is still a packed message to the chain
  if (isPlainAny(f, st)) st = st.replace(/\bAny\.toAmino\(/g, 'GlobalDecoderRegistry.toAminoMsg(');
  // packed messages and public keys keep their generated encoders
  if (/GlobalDecoderRegistry\.toAminoMsg\(|decodePubkey\(/.test(st)) {
    noNilWithDontOmit(f, where);
    if (f.repeated) {
      const elem = /\.map\(e => (.+)\);\n/.exec(st)?.[1] ?? fail(`no element encoder in ${where}`);
      return assign(`${m}?.length ? ${m}.map(e => ${elem}) : ${unset(f, 'null')}`);
    }
    return null;
  }

  if (f.repeated) {
    let elem = /\.map\(e => (.+)\);\n/.exec(st)?.[1] ?? fail(`no element encoder in ${where}:\n${st}`);
    if (isScalarDec(f)) {
      if (elem !== 'Decimal.fromUserInput(e, 18).atomics') fail(`unexpected Dec element encoder in ${where}: ${elem}`);
      elem = 'legacyDecToAmino(e)';
    }
    const empty = opt(f, '(amino.encoding)') === 'legacy_coins' ? '[]' : 'null';
    return assign(`${m}?.length ? ${m}.map(e => ${elem}) : ${unset(f, empty)}`);
  }

  if (f.type === 'google.protobuf.Timestamp' || f.type === 'Timestamp') {
    const T = /(\w+)\.toAmino\(toTimestamp\(/.exec(st)?.[1] ?? fail(`no Timestamp encoder in ${where}:\n${st}`);
    noNilWithDontOmit(f, where);
    // the zero time.Time of a non-nullable stdtime field
    if (alwaysSet(f)) return assign(`${T}.toAmino(toTimestamp(${m} ?? new Date(-62135596800000)))`);
    return assign(`${m} ? ${T}.toAmino(toTimestamp(${m})) : undefined`);
  }

  const sub = /(\w+)\.toAmino\(message\./.exec(st);
  if (sub) {
    const T = sub[1];
    noNilWithDontOmit(f, where);
    if (alwaysSet(f)) return assign(`${T}.toAmino(${m} ?? ${T}.fromPartial({}))`);
    return assign(`${m} ? ${T}.toAmino(${m}) : undefined`);
  }

  if (f.type === 'string') {
    if (isScalarDec(f)) {
      if (alwaysSet(f)) return assign(`legacyDecToAmino(${m})`);
      return assign(`${m} ? legacyDecToAmino(${m}) : ${unset(f, '"0"')}`);
    }
    if (isLegacyDec(f)) {
      if (alwaysSet(f)) return assign(`Decimal.fromUserInput(${m} || "0", 18).atomics`);
      return assign(`${m} ? Decimal.fromUserInput(${m}, 18).atomics : ${unset(f, '""')}`);
    }
    if (isCosmosInt(f)) {
      if (alwaysSet(f)) return assign(`${m} ? ${m} : "0"`);
      return assign(`${m} ? ${m} : ${unset(f, '"0"')}`);
    }
    return assign(`${m} ? ${m} : ${unset(f, '""')}`);
  }
  if (INT_TYPES.includes(f.type)) return assign(`${m} ? ${m}.toString() : ${unset(f, '"0"')}`);
  if (f.type === 'bool') return assign(`${m} ? true : ${unset(f, 'false')}`);
  if (f.type === 'bytes') {
    if (!st.includes('base64FromBytes(')) fail(`unexpected bytes encoder in ${where}:\n${st}`);
    return assign(`${m}?.length ? base64FromBytes(${m}) : ${unset(f, '""')}`);
  }
  // numbers, and enums (written as numbers, 0 omitted)
  if (NUMBER_TYPES.includes(f.type) || !SCALAR_TYPES.includes(f.type)) {
    if (/toAmino\(/.test(st)) fail(`unexpected encoder for ${where}:\n${st}`);
    return assign(`${m} ? ${m} : ${unset(f, '0')}`);
  }
  return fail(`no amino rule for ${where} (${f.type})`);
}

// ---------------------------------------------------------------------------------------------
// patches

/** Rewrites every field statement of every generated toAmino by the rules above. */
function rewriteToAmino(file: string, content: string, messages: Map<string, ProtoMessage>): string {
  const re = /export const (\w+) = \{\n[\s\S]*?\n  toAmino\((message|_): (\w+)\): \w+ \{\n([\s\S]*?)\n  \},\n/g;
  return content.replace(re, (whole, name: string, _v: string, _t: string, body: string) => {
    const msg = messages.get(name);
    if (!msg) fail(`no proto message for codec ${name} in ${file}`);
    const head = '    const obj: any = {};';
    const tail = '    return obj;';
    if (!body.startsWith(head) || !body.endsWith(tail)) fail(`unexpected toAmino body of ${name} in ${file}`);
    const inner = body.slice(head.length, body.length - tail.length).replace(/^\n|\n$/g, '');
    const stmts = inner ? splitStatements(inner) : [];
    const byKey = new Map(stmts.map((s) => [s.key, s]));
    if (byKey.size !== stmts.length) fail(`duplicate field statements in ${name} (${file})`);
    const expected = msg.fields.filter((f) => !f.isOneOf).map((f) => f.orig);
    const extra = [...byKey.keys()].filter((k) => !expected.includes(k));
    const missing = expected.filter((k) => !byKey.has(k));
    // oneof members are written by telescope under their own names: keep those statements
    const oneOfKeys = new Set(msg.fields.filter((f) => f.isOneOf).map((f) => f.orig));
    if (missing.length || extra.some((k) => !oneOfKeys.has(k))) {
      fail(`toAmino of ${name} (${file}) does not match ${msg.fullName}: missing [${missing}] extra [${extra}]`);
    }
    const out = stmts.map((s) => {
      const field = msg.fields.find((f) => f.orig === s.key)!;
      return toAminoStatement(msg, field, s.text) ?? s.text;
    });
    return whole.replace(body, [head, ...out, tail].join('\n'));
  });
}

/**
 * A LegacyDec without the cosmos.Dec scalar travels in amino JSON as its raw 18-decimal integer,
 * so fromAmino must turn it back into the decimal string the TS types hold.
 */
function fixRawDecFromAmino(file: string, content: string, messages: Map<string, ProtoMessage>): string {
  for (const msg of messages.values()) {
    for (const f of msg.fields) {
      if (!isLegacyDec(f) || isScalarDec(f)) continue;
      const fnStart = content.indexOf(`  fromAmino(object: ${msg.tsName}Amino): ${msg.tsName} {\n`);
      if (fnStart < 0) fail(`no fromAmino for ${msg.tsName} in ${file}`);
      const fnEnd = content.indexOf('\n  },\n', fnStart);
      const fn = content.slice(fnStart, fnEnd);
      let fixed: string;
      if (f.repeated) {
        fixed = replaceOnce(fn, file,
          `message.${f.camel} = object.${f.orig}?.map(e => e) || [];`,
          `message.${f.camel} = object.${f.orig}?.map(e => Decimal.fromAtomics(e, 18).toString()) || [];`);
      } else {
        fixed = replaceOnce(fn, file,
          `      message.${f.camel} = object.${f.orig};`,
          `      message.${f.camel} = Decimal.fromAtomics(object.${f.orig}, 18).toString();`);
      }
      content = content.slice(0, fnStart) + fixed + content.slice(fnEnd);
    }
  }
  return content;
}

/** fromAmino of a plain google.protobuf.Any field unpacks the amino message and packs it again. */
function fixPlainAnyFromAmino(file: string, content: string, messages: Map<string, ProtoMessage>): string {
  for (const msg of messages.values()) {
    for (const f of msg.fields) {
      if (!isAnyType(f) || f.isMap || f.isOneOf) continue;
      const fnStart = content.indexOf(`  fromAmino(object: ${msg.tsName}Amino): ${msg.tsName} {\n`);
      if (fnStart < 0) fail(`no fromAmino for ${msg.tsName} in ${file}`);
      const fnEnd = content.indexOf('\n  },\n', fnStart);
      const fn = content.slice(fnStart, fnEnd);
      const plain = f.repeated
        ? `message.${f.camel} = object.${f.orig}?.map(e => Any.fromAmino(e)) || [];`
        : `      message.${f.camel} = Any.fromAmino(object.${f.orig});`;
      if (!fn.includes(plain)) {
        // a field that accepts an interface is generated with the registry (or public key) converters already
        const viaRegistry = f.repeated
          ? `message.${f.camel} = object.${f.orig}?.map(e => GlobalDecoderRegistry.fromAminoMsg(e)) || [];`
          : `      message.${f.camel} = GlobalDecoderRegistry.fromAminoMsg(object.${f.orig});`;
        const pubkey = `      message.${f.camel} = encodePubkey(object.${f.orig});`;
        if (f.options['(cosmos_proto.accepts_interface)'] === undefined || !(fn.includes(viaRegistry) || fn.includes(pubkey))) {
          fail(`unexpected fromAmino of the Any field ${msg.fullName}.${f.orig} in ${file}`);
        }
        continue;
      }
      const fixed = fn.replace(plain, f.repeated
        ? `message.${f.camel} = object.${f.orig}?.map(e => GlobalDecoderRegistry.wrapAny(GlobalDecoderRegistry.fromAminoMsg(e))) || [];`
        : `      message.${f.camel} = GlobalDecoderRegistry.wrapAny(GlobalDecoderRegistry.fromAminoMsg(object.${f.orig}));`);
      content = content.slice(0, fnStart) + fixed + content.slice(fnEnd);
      if (!/^import \{[^}]*\bGlobalDecoderRegistry\b[^}]*\} from /m.test(content)) {
        fail(`${file} uses GlobalDecoderRegistry for ${msg.fullName}.${f.orig} but does not import it`);
      }
    }
  }
  return content;
}

/** The chain names a message by its (amino.name), or by its type URL when it has none. */
function fixAminoTypes(file: string, content: string, messages: Map<string, ProtoMessage>): string {
  const renames: [string, string, string][] = [];
  content = content.replace(/export const (\w+) = \{\n  typeUrl: "([^"]+)",\n  aminoType: "([^"]+)",/g,
    (whole, name: string, typeUrl: string, aminoType: string) => {
      const msg = messages.get(name) ?? fail(`no proto message for codec ${name} in ${file}`);
      // telescope drops the parent of nested messages from their type URL; only check top-level ones
      if (!msg.tsName.includes('_') && typeUrl !== `/${msg.fullName}`) fail(`type URL ${typeUrl} of ${name} does not match ${msg.fullName}`);
      const name_ = msg.options['(amino.name)'] as string | undefined;
      // only types a transaction can carry (messages naming a signer, and the interface
      // implementations packed in an Any) fall back to the type URL; other types keep
      // telescope's names, which nothing signs
      const signable = msg.options['(cosmos.msg.v1.signer)'] !== undefined
        || msg.options['(cosmos_proto.implements_interface)'] !== undefined;
      if (name_ === undefined && !signable) return whole;
      const want = name_ ?? typeUrl;
      if (want === aminoType) return whole;
      renames.push([name, aminoType, want]);
      return whole.replace(`aminoType: "${aminoType}"`, `aminoType: "${want}"`);
    });
  for (const [name, from, to] of renames) {
    content = replaceOnce(content, file,
      `      type: "${from}",\n      value: ${name}.toAmino(message)`,
      `      type: "${to}",\n      value: ${name}.toAmino(message)`);
  }
  return content;
}

/**
 * With registerAllDecodersToGlobal, telescope registers every type at module load. Putting them
 * in the main registry would make decode() unpack every nested Any and look values up by shape,
 * so they go to the registry's amino codec table instead: nested messages stay packed `Any`
 * after decode, and toAminoMsg / fromAminoMsg find their codec by type URL or amino name.
 */
function registerAminoCodecs(file: string, content: string): string {
  return content.replace(/^GlobalDecoderRegistry\.register\((\w+)\.typeUrl, \1\);$/gm,
    'GlobalDecoderRegistry.registerAminoCodec($1.typeUrl, $1);');
}

function patchRegistry(): void {
  const file = 'registry.ts';
  const path = join(srcDir, file);
  let c = readFileSync(path, 'utf8');
  if (!/^GlobalDecoderRegistry\.register\(Any\.typeUrl, Any\);$/m.test(c)) {
    fail(`${file} no longer registers Any in the main registry`);
  }
  c = replaceOnce(c, file,
    `  static existingTypeUrls: string[] = [];
`,
    `  static existingTypeUrls: string[] = [];

  /** every generated type by type URL, registered at module load, used by the amino converters */
  static aminoCodecs: {
    [key: string]: TelescopeGeneratedCodec<any, any, any>;
  } = {};

  static registerAminoCodec<T, SDK, Amino>(
    key: string,
    decoder: TelescopeGeneratedCodec<T, SDK, Amino>
  ) {
    GlobalDecoderRegistry.aminoCodecs[key] = decoder;
  }

  static getAminoCodec<T, SDK, Amino>(
    key: string
  ): TelescopeGeneratedCodec<T, SDK, Amino> | undefined {
    return GlobalDecoderRegistry.registry[key] ?? GlobalDecoderRegistry.aminoCodecs[key];
  }
`);
  // a value that names its type is converted by the codec of that type
  c = replaceOnce(c, file,
    `    if (protoType.$typeUrl) {
      return GlobalDecoderRegistry.getDecoder<T, SDK, Amino>(
        protoType.$typeUrl
      );
    }`,
    `    if (protoType.$typeUrl) {
      return GlobalDecoderRegistry.getAminoCodec<T, SDK, Amino>(
        protoType.$typeUrl
      ) ?? null;
    }`);
  // a message without (amino.name) carries its type URL as amino type
  c = replaceOnce(c, file,
    `    const typeUrl = GlobalDecoderRegistry.aminoProtoMapping[type];

    if (!typeUrl) {
      return null;
    }

    return GlobalDecoderRegistry.getDecoder<T, SDK, Amino>(typeUrl);`,
    `    const typeUrl =
      GlobalDecoderRegistry.aminoProtoMapping[type] ??
      (type.startsWith("/") ? type : undefined);

    if (!typeUrl) {
      return null;
    }

    return GlobalDecoderRegistry.getAminoCodec<T, SDK, Amino>(typeUrl) ?? null;`);
  // fromAminoMsg packs a message the way decode() leaves it
  c = replaceOnce(c, file,
    `    return decoder.fromAminoMsg!(object);
  }`,
    `    const message = decoder.fromAminoMsg!(object);

    // an interface implementation (authorization, allowance, proposal content, ...) carries its
    // $typeUrl and stays decoded, a message is packed as decode() leaves it; either way, whether
    // or not registerTypeUrl() was called
    if ((message as any)?.$typeUrl === decoder.typeUrl) {
      return message;
    }

    return {
      typeUrl: decoder.typeUrl,
      value: decoder.encode(message).finish(),
    } as T;
  }`);
  // toAmino / toAminoMsg of a packed Any decode it with the codec of its type URL
  const anyBranch = (method: string) => `    if (Any.is(object)) {
      data = GlobalDecoderRegistry.unwrapAny(object);

      decoder = GlobalDecoderRegistry.getDecoder(object.typeUrl);

      if (!decoder) {
        decoder = Any;
      }
    } else {
      data = object;
      decoder = getDecoderByInstance<T, unknown, Amino>(object);
    }

    return decoder.${method}!(data);`;
  // the chain signs a packed message as its own amino JSON: one bzejs does not know cannot be signed
  const anyBranchFixed = (method: string) => `    if (Any.is(object)) {
      decoder = GlobalDecoderRegistry.getAminoCodec(object.typeUrl);

      if (!decoder) {
        throw new Error(\`No amino codec for the packed message \${object.typeUrl}\`);
      }

      data = decoder.decode(object.value);
    } else {
      data = object;
      decoder = getDecoderByInstance<T, unknown, Amino>(object);
    }

    return decoder.${method}!(data);`;
  c = replaceOnce(c, file, anyBranch('toAmino'), anyBranchFixed('toAmino'));
  c = replaceOnce(c, file, anyBranch('toAminoMsg'), anyBranchFixed('toAminoMsg'));
  writeFileSync(path, c, 'utf8');
}

function appendHelpers(): void {
  const file = 'helpers.ts';
  const path = join(srcDir, file);
  const c = readFileSync(path, 'utf8');
  if (c.includes('legacyDecToAmino')) fail(`${file} already defines legacyDecToAmino`);
  writeFileSync(path, `${c.trimEnd()}

/**
 * The amino JSON of a cosmos.Dec (LegacyDec) value: the decimal with exactly 18 decimals,
 * as the chain's LegacyDec.String() writes it ("0.01" -> "0.010000000000000000", "" -> "0.000000000000000000").
 */
export function legacyDecToAmino(value: string | null | undefined): string {
  let s = (value ?? "").trim();
  const negative = s.startsWith("-");
  if (negative) s = s.slice(1);
  if (s === "") s = "0";
  if (!/^\\d*(\\.\\d*)?$/.test(s) || s === ".") {
    throw new Error(\`Invalid decimal: \${value}\`);
  }
  const [whole, fraction = ""] = s.split(".");
  if (fraction.length > 18) {
    throw new Error(\`Decimal has more than 18 fractional digits: \${value}\`);
  }
  const int = whole.replace(/^0+(?=\\d)/, "") || "0";
  const frac = fraction.padEnd(18, "0");
  const isZero = /^0*$/.test(int + frac);
  return \`\${negative && !isZero ? "-" : ""}\${int}.\${frac}\`;
}
`, 'utf8');
}

function addHelperImport(file: string, content: string): string {
  if (!/\blegacyDecToAmino\(/.test(content)) return content;
  const rel = relative(dirname(file), join(srcDir, 'helpers')).split(sep).join('/');
  const spec = rel.startsWith('.') ? rel : `./${rel}`;
  const lastImport = [...content.matchAll(/^import .*;$/gm)].pop() ?? fail(`no imports in ${file}`);
  const at = lastImport.index! + lastImport[0].length;
  return `${content.slice(0, at)}\nimport { legacyDecToAmino } from "${spec}";${content.slice(at)}`;
}

/** telescope only logs a failed prototypes.patch: check that every qualified type took effect */
function checkQualifiedTypes(protoFiles: ReturnType<typeof loadProtoFiles>): void {
  for (const [protoFile, ops] of Object.entries(qualifySamePackageTypes(protoFiles))) {
    const ts = join(srcDir, protoFile.replace(/\.proto$/, '.ts'));
    const c = readFileSync(ts, 'utf8');
    for (const op of ops) {
      const t = String((op as { value: string }).value).split('.').pop()!;
      const ok = [...c.matchAll(/^import \{([^}]*)\} from "([^"]+)";$/gm)]
        .some(([, names, from]) => from.startsWith('./') && new RegExp(`\\b${t}\\b`).test(names));
      if (!ok) fail(`${protoFile}: ${t} is not imported from its own package (type patch not applied)`);
    }
  }
}

export function patchAmino(): void {
  const protoFiles = loadProtoFiles(protosDir);
  checkQualifiedTypes(protoFiles);
  const byGeneratedFile = new Map<string, Map<string, ProtoMessage>>();
  for (const msg of loadMessages(protoFiles)) {
    const ts = join(srcDir, msg.file.replace(/\.proto$/, '.ts'));
    if (!byGeneratedFile.has(ts)) byGeneratedFile.set(ts, new Map());
    byGeneratedFile.get(ts)!.set(msg.tsName, msg);
  }

  let rewritten = 0;
  let registered = 0;
  for (const file of listTs(srcDir)) {
    const before = readFileSync(file, 'utf8');
    const messages = byGeneratedFile.get(file);
    let c = before;
    if (messages && !file.startsWith(join(srcDir, 'google', 'protobuf'))) {
      c = rewriteToAmino(file, c, messages);
      c = fixRawDecFromAmino(file, c, messages);
      c = fixPlainAnyFromAmino(file, c, messages);
      c = fixAminoTypes(file, c, messages);
      c = addHelperImport(file, c);
    }
    // registry.ts keeps Any in the main registry, so the main registry holds at load exactly
    // what it held before registerAllDecodersToGlobal (Any only); every other type goes to the
    // amino codec table
    if (file !== join(srcDir, 'registry.ts')) {
      const reg = registerAminoCodecs(file, c);
      if (reg !== c) registered++;
      c = reg;
    }
    if (c !== before) {
      writeFileSync(file, c, 'utf8');
      rewritten++;
    }
  }
  if (!registered) fail('no top-level GlobalDecoderRegistry.register calls found (registerAllDecodersToGlobal off?)');
  patchRegistry();
  appendHelpers();
  console.log(`✨ patched amino converters in ${rewritten} files`);
}
