# @bze/bzejs v2

BeeZee JS library — TypeScript SDK for interacting with the BZE blockchain.

Generated with [@hyperweb/telescope](https://github.com/hyperweb-io/telescope) v2 using InterchainJS as the signing/encoding stack.

## Installation

```bash
npm install @bze/bzejs
```

### Security note: override axios

The LCD (REST) clients come from `@cosmology/lcd`, which pins an old, vulnerable axios (`1.8.2` in `0.16.0`). An `overrides` entry in this package does not reach your install, so pin a patched axios in your own app:

npm, in `package.json`:

```json
"overrides": { "axios": "1.21.1" }
```

pnpm, in `pnpm-workspace.yaml`:

```yaml
overrides:
  axios: "1.21.1"
```

## Development

```bash
npm install              # Install dependencies
npm run codegen          # Generate TypeScript from proto files
npm run build            # Compile CJS + ESM to dist/
```

### Regenerating from protos

```bash
npm run download-protos  # Download the cosmos-sdk, ibc-go and rate-limiting protos at the tags pinned in scripts/download-protos.ts
npm run codegen          # Regenerate TypeScript source
npm run build            # Rebuild
npm test                 # Amino conformance test against the chain's sign docs
```

`npm run codegen` runs telescope and then `scripts/patch-amino.ts`, which rewrites the generated
amino converters from the proto annotations (`amino.dont_omitempty`, `amino.encoding`,
`gogoproto.nullable`, `gogoproto.customtype`, `cosmos_proto.scalar`, `amino.name`) so they produce
the JSON the chain signs in `SIGN_MODE_LEGACY_AMINO_JSON`. Never edit `src/` by hand:
`npm run check:codegen` fails when `src/` differs from a fresh codegen.

### Amino conformance fixtures

`test/fixtures/amino/` holds the sign docs the chain itself builds for every message it can sign
in amino JSON (`app/testdata/amino-json/` in [bze-alphateam/bze](https://github.com/bze-alphateam/bze));
`source.json` records the commit they came from and the case count. `npm test` checks every case, both
right after import and after `registerTypeUrl()`: `toAminoMsg` of the decoded message, the full sign doc
byte for byte, the sign doc an offline amino signer (Keplr, Leap) receives from the interchainjs amino
signer, and that `fromAmino` gives back the chain's protobuf bytes. It also fails when a `bze` message
has no fixture case, so stale fixtures are caught after a chain release.

After a chain release (or any change to the chain's protos), refresh them from a local checkout
of the chain repo and regenerate:

```bash
npm run fixtures:amino -- <chain-ref> [path to the chain checkout, default ../bze]
npm run codegen
npm test
```

## Publishing to npm

```bash
# 1. Update version in package.json
# 2. Build and publish
npm run build
npm publish
```

Only `dist/`, `LICENSE`, and `README.md` are included in the published package (configured via `"files"` in package.json).

## Architecture

### What changed from v1

| Aspect | v1 | v2 |
|--------|----|----|
| Code generator | `@cosmology/telescope@1.x` | `@hyperweb/telescope@2.x` |
| Signing stack | `@cosmjs/*` (stargate, proto-signing) | `@interchainjs/*` (cosmos, types) |
| 64-bit numbers | `Long` | `bigint` |
| Signing clients | `getSigningBzeClient()` (cosmjs SigningStargateClient) | Helper functions using `ISigningClient` from `@interchainjs/cosmos` |
| Query clients | LCD via `@cosmology/lcd` (unchanged) | LCD via `@cosmology/lcd` (unchanged) |

### Signing (v2 pattern)

v2 replaces the old `getSigningBzeClient()` with per-message helper functions:

```typescript
import { bze } from '@bze/bzejs';
import { ISigningClient } from '@interchainjs/cosmos';

// Each tx message has a helper function
const result = await bze.tradebin.v1.createOrder(
  signingClient,    // ISigningClient from interchain-kit
  signerAddress,
  message,
  fee,
  memo
);
```

### Querying (unchanged)

LCD querying works the same as v1:

```typescript
import { bze } from '@bze/bzejs';

const client = await bze.ClientFactory.createLCDClient({ restEndpoint });
const markets = await client.bze.tradebin.allMarkets({});
```

### Types (unchanged)

All SDKType interfaces are the same:

```typescript
import { MarketSDKType } from '@bze/bzejs/bze/tradebin/store';
import { Coin } from '@bze/bzejs/cosmos/base/v1beta1/coin';
```

## Project structure

```
bzejs-v2/
├── package.json          # Package config (single source of truth)
├── tsconfig.json         # CJS compilation
├── tsconfig.esm.json     # ESM compilation
├── scripts/
│   ├── codegen.ts        # Telescope v2 configuration
│   ├── patch-amino.ts    # Post-codegen amino converter fixes (annotation driven)
│   ├── proto-annotations.ts # Proto reader used by codegen and patch-amino
│   ├── fixtures-amino.ts # Refreshes the amino fixtures from the chain repo
│   ├── download-protos.ts
│   └── aminos.ts         # Amino type mappings
├── protos/               # Protocol buffer definitions
├── test/                 # Amino conformance test + chain fixtures
├── src/                  # Generated TypeScript (do not edit)
└── dist/                 # Build output (published to npm)
```
