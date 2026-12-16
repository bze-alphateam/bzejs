//@ts-nocheck
import { EpochInfo, EpochInfoAmino, EpochInfoSDKType } from "./epoch";
import { BinaryReader, BinaryWriter } from "../../binary";
import { GlobalDecoderRegistry } from "../../registry";
/**
 * GenesisState defines the epoch module's genesis state.
 * @name GenesisState
 * @package bze.epochs
 * @see proto type: bze.epochs.GenesisState
 */
export interface GenesisState {
  epochs: EpochInfo[];
}
export interface GenesisStateProtoMsg {
  typeUrl: "/bze.epochs.GenesisState";
  value: Uint8Array;
}
/**
 * GenesisState defines the epoch module's genesis state.
 * @name GenesisStateAmino
 * @package bze.epochs
 * @see proto type: bze.epochs.GenesisState
 */
export interface GenesisStateAmino {
  epochs?: EpochInfoAmino[];
}
export interface GenesisStateAminoMsg {
  type: "/bze.epochs.GenesisState";
  value: GenesisStateAmino;
}
/**
 * GenesisState defines the epoch module's genesis state.
 * @name GenesisStateSDKType
 * @package bze.epochs
 * @see proto type: bze.epochs.GenesisState
 */
export interface GenesisStateSDKType {
  epochs: EpochInfoSDKType[];
}
function createBaseGenesisState(): GenesisState {
  return {
    epochs: []
  };
}
/**
 * GenesisState defines the epoch module's genesis state.
 * @name GenesisState
 * @package bze.epochs
 * @see proto type: bze.epochs.GenesisState
 */
export const GenesisState = {
  typeUrl: "/bze.epochs.GenesisState",
  is(o: any): o is GenesisState {
    return o && (o.$typeUrl === GenesisState.typeUrl || Array.isArray(o.epochs) && (!o.epochs.length || EpochInfo.is(o.epochs[0])));
  },
  isSDK(o: any): o is GenesisStateSDKType {
    return o && (o.$typeUrl === GenesisState.typeUrl || Array.isArray(o.epochs) && (!o.epochs.length || EpochInfo.isSDK(o.epochs[0])));
  },
  isAmino(o: any): o is GenesisStateAmino {
    return o && (o.$typeUrl === GenesisState.typeUrl || Array.isArray(o.epochs) && (!o.epochs.length || EpochInfo.isAmino(o.epochs[0])));
  },
  encode(message: GenesisState, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.epochs) {
      EpochInfo.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): GenesisState {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGenesisState();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.epochs.push(EpochInfo.decode(reader, reader.uint32()));
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<GenesisState>): GenesisState {
    const message = createBaseGenesisState();
    message.epochs = object.epochs?.map(e => EpochInfo.fromPartial(e)) || [];
    return message;
  },
  fromAmino(object: GenesisStateAmino): GenesisState {
    const message = createBaseGenesisState();
    message.epochs = object.epochs?.map(e => EpochInfo.fromAmino(e)) || [];
    return message;
  },
  toAmino(message: GenesisState): GenesisStateAmino {
    const obj: any = {};
    obj.epochs = message.epochs?.length ? message.epochs.map(e => e ? EpochInfo.toAmino(e) : undefined) : undefined;
    return obj;
  },
  fromAminoMsg(object: GenesisStateAminoMsg): GenesisState {
    return GenesisState.fromAmino(object.value);
  },
  fromProtoMsg(message: GenesisStateProtoMsg): GenesisState {
    return GenesisState.decode(message.value);
  },
  toProto(message: GenesisState): Uint8Array {
    return GenesisState.encode(message).finish();
  },
  toProtoMsg(message: GenesisState): GenesisStateProtoMsg {
    return {
      typeUrl: "/bze.epochs.GenesisState",
      value: GenesisState.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(GenesisState.typeUrl)) {
      return;
    }
    EpochInfo.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(GenesisState.typeUrl, GenesisState);