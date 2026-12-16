import { TelescopeInput } from '@hyperweb/telescope';
import telescope from '@hyperweb/telescope';
import { join } from 'path';
import { rimrafSync as rimraf } from 'rimraf';

import { AMINO_MAP } from './aminos';
import { patchAmino } from './patch-amino';
import { loadProtoFiles, qualifySamePackageTypes } from './proto-annotations';

const protoDirs: string[] = [join(__dirname, '/../protos')];
const outPath: string = join(__dirname, '../src');
rimraf(outPath);

export const options: TelescopeInput = {
  protoDirs,
  outPath,
  options: {
    env: 'v-next',
    useInterchainJs: true,

    interfaces: {
      enabled: true,
      useUnionTypes: true,
      useGlobalDecoderRegistry: true,
      registerAllDecodersToGlobal: true
    },
    prototypes: {
      enabled: true,
      // resolve same-package field types the way protoc does (see proto-annotations.ts)
      patch: qualifySamePackageTypes(loadProtoFiles(protoDirs[0])),
      excluded: {
        packages: [
          'ibc.applications.fee.v1', // issue with parsing protos (LCD routes with nested objects in params)
          'cosmos.app.v1alpha1',
          'cosmos.app.v1beta1',
          'cosmos.base.kv.v1beta1',
          'cosmos.base.reflection.v1beta1',
          'cosmos.base.snapshots.v1beta1',
          'cosmos.base.store.v1beta1',
          'cosmos.crisis.v1beta1',
          'cosmos.evidence.v1beta1',
          'cosmos.genutil.v1beta1',
          'cosmos.autocli.v1',
          'cosmos.msg.v1',
          'cosmos.nft.v1beta1',
          'cosmos.group.v1',
          'cosmos.group.module.v1',
          'cosmos.capability.v1beta1',
          'cosmos.orm.v1alpha1',
          'cosmos.orm.v1',
          'cosmos.slashing.v1beta1',
          'google.api',
          'ibc.core.port.v1',
          'ibc.core.types.v1'
        ]
      },
      typingsFormat: {
        num64: 'bigint',
        customTypes: {
          useCosmosSDKDec: true
        }
      }
    },

    bundle: {
      enabled: true
    },

    tsDisable: {
      files: [],
      patterns: [],
      disableAll: true
    },

    eslintDisable: {
      files: [],
      patterns: [],
      disableAll: false
    },

    stargateClients: {
      enabled: false
    },

    aminoEncoding: {
      enabled: true,
      customTypes: {
        useCosmosSDKDec: true
      },
      exceptions: {
        ...AMINO_MAP
      },
    },

    lcdClients: {
      enabled: true
    },

    rpcClients: {
      type: 'tendermint',
      enabled: false
    },

    helperFunctions: {
      enabled: true,
      useGlobalDecoderRegistry: true
    }
  }
};


telescope(options)
  .then(() => {
    patchAmino();
    console.log('✨ all done!');
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
