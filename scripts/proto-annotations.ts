// Reads protos/ with the parser telescope itself uses, so codegen and the amino patches
// can decide every field from its proto annotations (nullable, customtype, scalar,
// dont_omitempty, amino.encoding) the way the chain's aminojson encoder does.
import { readdirSync, readFileSync, statSync } from 'fs';
import { join, relative, sep } from 'path';
import { createRequire } from 'module';
import type { Operation } from 'fast-json-patch';

// the parser and the JSON patcher telescope itself runs, resolved through telescope's own
// dependencies, so this file always reads protos exactly as the installed telescope does
const telescopeRequire = createRequire(require.resolve('@hyperweb/telescope'));
const parserRequire = createRequire(telescopeRequire.resolve('@cosmology/proto-parser'));
const { parseProto } = telescopeRequire('@cosmology/proto-parser') as typeof import('@cosmology/proto-parser');
const { validate } = parserRequire('fast-json-patch') as typeof import('fast-json-patch');

// telescope's default prototypes.parser options (codegen.ts does not override them)
const PARSER_OPTIONS = { keepCase: false, alternateCommentMode: true, preferTrailingComment: false };

export interface ProtoField {
  /** proto field name, as written in the .proto file (snake_case) */
  orig: string;
  /** camelCase property name of the generated TS type */
  camel: string;
  type: string;
  repeated: boolean;
  isMap: boolean;
  isOneOf: boolean;
  options: Record<string, unknown>;
}

export interface ProtoMessage {
  /** e.g. bze.tradebin.MsgUpdatePools */
  fullName: string;
  pkg: string;
  /** relative proto path, e.g. bze/tradebin/tx.proto */
  file: string;
  /** name of the generated codec object (nested messages are joined with `_`) */
  tsName: string;
  options: Record<string, unknown>;
  fields: ProtoField[];
}

export interface ProtoFile {
  file: string;
  pkg: string;
  imports: string[];
  json: any;
}

function listProtos(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...listProtos(p));
    else if (name.endsWith('.proto')) out.push(p);
  }
  return out;
}

export function loadProtoFiles(protosDir: string): ProtoFile[] {
  return listProtos(protosDir).map((abs) => {
    const json = parseProto(readFileSync(abs, 'utf8'), PARSER_OPTIONS);
    return {
      file: relative(protosDir, abs).split(sep).join('/'),
      pkg: json.package ?? '',
      imports: json.imports ?? [],
      json,
    };
  });
}

function packageNode(f: ProtoFile): any {
  let node = f.json.root;
  for (const part of f.pkg.split('.').filter(Boolean)) node = node?.nested?.[part];
  return node?.nested ?? {};
}

function isMessage(node: any): boolean {
  return node && typeof node === 'object' && node.fields !== undefined;
}

/** Every message of every file, nested ones included. */
export function loadMessages(files: ProtoFile[]): ProtoMessage[] {
  const out: ProtoMessage[] = [];
  const walk = (f: ProtoFile, nested: Record<string, any>, scope: string[]) => {
    for (const [name, node] of Object.entries(nested)) {
      if (!isMessage(node)) continue;
      const path = [...scope, name];
      const oneOfFields = new Set<string>(
        Object.values<any>(node.oneofs ?? {}).flatMap((o: any) => o.oneof ?? []),
      );
      out.push({
        fullName: [f.pkg, ...path].filter(Boolean).join('.'),
        pkg: f.pkg,
        file: f.file,
        tsName: path.join('_'),
        options: node.options ?? {},
        fields: Object.entries<any>(node.fields).map(([key, fd]) => ({
          orig: (fd.options?.['(telescope:orig)'] as string) ?? key,
          camel: (fd.options?.['(telescope:camel)'] as string) ?? key,
          type: fd.type,
          repeated: fd.rule === 'repeated',
          isMap: fd.keyType !== undefined,
          isOneOf: oneOfFields.has(key),
          options: fd.options ?? {},
        })),
      });
      if (node.nested) walk(f, node.nested, path);
    }
  };
  for (const f of files) walk(f, packageNode(f), []);
  return out;
}

/**
 * telescope resolves an unqualified field type through the file's imports in import order,
 * whatever their package, while protobuf looks in the file's own package first. A field typed
 * `Params` in bze/tokenfactory/tx.proto, which imports cosmos/bank/v1beta1/bank.proto before
 * bze/tokenfactory/params.proto, was generated as the bank Params. This returns
 * `prototypes.patch` operations that write the package-qualified name for every unqualified
 * field type that is not defined in its own file, is defined by an import from the same package,
 * and would be taken by telescope from an earlier import of another package.
 */
export function qualifySamePackageTypes(files: ProtoFile[]): Record<string, Operation[]> {
  const byFile = new Map(files.map((f) => [f.file, f]));
  const topLevelTypes = (f: ProtoFile) => new Set(Object.keys(packageNode(f)));
  const patches: Record<string, Operation[]> = {};

  for (const f of files) {
    const own = topLevelTypes(f);
    // the import telescope picks for an unqualified name: the first one defining it
    const firstImportPkg = new Map<string, string>();
    const samePkgImported = new Set<string>();
    for (const imp of f.imports) {
      const dep = byFile.get(imp);
      if (!dep) continue;
      for (const t of topLevelTypes(dep)) {
        if (!firstImportPkg.has(t)) firstImportPkg.set(t, dep.pkg);
        if (dep.pkg === f.pkg) samePkgImported.add(t);
      }
    }

    const ops: Operation[] = [];
    const walk = (nested: Record<string, any>, jsonPath: string, scopeNames: Set<string>) => {
      for (const [name, node] of Object.entries(nested)) {
        if (!isMessage(node)) continue;
        const local = new Set([...scopeNames, ...Object.keys(node.nested ?? {})]);
        for (const [key, fd] of Object.entries<any>(node.fields)) {
          const t: string = fd.type;
          if (t.includes('.') || own.has(t) || local.has(t) || !samePkgImported.has(t)) continue;
          if (firstImportPkg.get(t) === f.pkg) continue; // telescope already picks the right one
          ops.push({ op: 'replace', path: `@${jsonPath}/${name}/fields/${key}/type`, value: `${f.pkg}.${t}` });
        }
        if (node.nested) walk(node.nested, `${jsonPath}/${name}/nested`, local);
      }
    };
    walk(packageNode(f), '', new Set());
    if (!ops.length) continue;

    // telescope applies these with fast-json-patch and only logs a failure: validate them here
    // against the same document so a broken path stops codegen instead
    const pkgPath = '/root/nested' + f.pkg.split('.').map((p) => `/${p}/nested`).join('');
    const resolved = ops.map((op) => ({ ...op, path: pkgPath + op.path.substring(1) }));
    const err = validate(resolved, JSON.parse(JSON.stringify(f.json)));
    if (err) throw new Error(`proto-annotations: invalid type patch for ${f.file}: ${err.message}`);
    patches[f.file] = ops;
  }
  return patches;
}
