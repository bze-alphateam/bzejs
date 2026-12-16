//@ts-nocheck
import { CounterpartyInfo, CounterpartyInfoAmino, CounterpartyInfoSDKType } from "./counterparty";
import { Config, ConfigAmino, ConfigSDKType } from "./config";
import { BinaryReader, BinaryWriter } from "../../../../binary";
import { GlobalDecoderRegistry } from "../../../../registry";
/**
 * QueryCounterpartyInfoRequest is the request type for the Query/CounterpartyInfo RPC
 * method
 * @name QueryCounterpartyInfoRequest
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoRequest
 */
export interface QueryCounterpartyInfoRequest {
  /**
   * client state unique identifier
   */
  clientId: string;
}
export interface QueryCounterpartyInfoRequestProtoMsg {
  typeUrl: "/ibc.core.client.v2.QueryCounterpartyInfoRequest";
  value: Uint8Array;
}
/**
 * QueryCounterpartyInfoRequest is the request type for the Query/CounterpartyInfo RPC
 * method
 * @name QueryCounterpartyInfoRequestAmino
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoRequest
 */
export interface QueryCounterpartyInfoRequestAmino {
  /**
   * client state unique identifier
   */
  client_id?: string;
}
export interface QueryCounterpartyInfoRequestAminoMsg {
  type: "cosmos-sdk/QueryCounterpartyInfoRequest";
  value: QueryCounterpartyInfoRequestAmino;
}
/**
 * QueryCounterpartyInfoRequest is the request type for the Query/CounterpartyInfo RPC
 * method
 * @name QueryCounterpartyInfoRequestSDKType
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoRequest
 */
export interface QueryCounterpartyInfoRequestSDKType {
  client_id: string;
}
/**
 * QueryCounterpartyInfoResponse is the response type for the
 * Query/CounterpartyInfo RPC method.
 * @name QueryCounterpartyInfoResponse
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoResponse
 */
export interface QueryCounterpartyInfoResponse {
  counterpartyInfo?: CounterpartyInfo;
}
export interface QueryCounterpartyInfoResponseProtoMsg {
  typeUrl: "/ibc.core.client.v2.QueryCounterpartyInfoResponse";
  value: Uint8Array;
}
/**
 * QueryCounterpartyInfoResponse is the response type for the
 * Query/CounterpartyInfo RPC method.
 * @name QueryCounterpartyInfoResponseAmino
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoResponse
 */
export interface QueryCounterpartyInfoResponseAmino {
  counterparty_info?: CounterpartyInfoAmino;
}
export interface QueryCounterpartyInfoResponseAminoMsg {
  type: "cosmos-sdk/QueryCounterpartyInfoResponse";
  value: QueryCounterpartyInfoResponseAmino;
}
/**
 * QueryCounterpartyInfoResponse is the response type for the
 * Query/CounterpartyInfo RPC method.
 * @name QueryCounterpartyInfoResponseSDKType
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoResponse
 */
export interface QueryCounterpartyInfoResponseSDKType {
  counterparty_info?: CounterpartyInfoSDKType;
}
/**
 * QueryConfigRequest is the request type for the Query/Config RPC method
 * @name QueryConfigRequest
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigRequest
 */
export interface QueryConfigRequest {
  /**
   * client state unique identifier
   */
  clientId: string;
}
export interface QueryConfigRequestProtoMsg {
  typeUrl: "/ibc.core.client.v2.QueryConfigRequest";
  value: Uint8Array;
}
/**
 * QueryConfigRequest is the request type for the Query/Config RPC method
 * @name QueryConfigRequestAmino
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigRequest
 */
export interface QueryConfigRequestAmino {
  /**
   * client state unique identifier
   */
  client_id?: string;
}
export interface QueryConfigRequestAminoMsg {
  type: "cosmos-sdk/QueryConfigRequest";
  value: QueryConfigRequestAmino;
}
/**
 * QueryConfigRequest is the request type for the Query/Config RPC method
 * @name QueryConfigRequestSDKType
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigRequest
 */
export interface QueryConfigRequestSDKType {
  client_id: string;
}
/**
 * QueryConfigResponse is the response type for the Query/Config RPC method
 * @name QueryConfigResponse
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigResponse
 */
export interface QueryConfigResponse {
  config?: Config;
}
export interface QueryConfigResponseProtoMsg {
  typeUrl: "/ibc.core.client.v2.QueryConfigResponse";
  value: Uint8Array;
}
/**
 * QueryConfigResponse is the response type for the Query/Config RPC method
 * @name QueryConfigResponseAmino
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigResponse
 */
export interface QueryConfigResponseAmino {
  config?: ConfigAmino;
}
export interface QueryConfigResponseAminoMsg {
  type: "cosmos-sdk/QueryConfigResponse";
  value: QueryConfigResponseAmino;
}
/**
 * QueryConfigResponse is the response type for the Query/Config RPC method
 * @name QueryConfigResponseSDKType
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigResponse
 */
export interface QueryConfigResponseSDKType {
  config?: ConfigSDKType;
}
function createBaseQueryCounterpartyInfoRequest(): QueryCounterpartyInfoRequest {
  return {
    clientId: ""
  };
}
/**
 * QueryCounterpartyInfoRequest is the request type for the Query/CounterpartyInfo RPC
 * method
 * @name QueryCounterpartyInfoRequest
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoRequest
 */
export const QueryCounterpartyInfoRequest = {
  typeUrl: "/ibc.core.client.v2.QueryCounterpartyInfoRequest",
  aminoType: "/ibc.core.client.v2.QueryCounterpartyInfoRequest",
  is(o: any): o is QueryCounterpartyInfoRequest {
    return o && (o.$typeUrl === QueryCounterpartyInfoRequest.typeUrl || typeof o.clientId === "string");
  },
  isSDK(o: any): o is QueryCounterpartyInfoRequestSDKType {
    return o && (o.$typeUrl === QueryCounterpartyInfoRequest.typeUrl || typeof o.client_id === "string");
  },
  isAmino(o: any): o is QueryCounterpartyInfoRequestAmino {
    return o && (o.$typeUrl === QueryCounterpartyInfoRequest.typeUrl || typeof o.client_id === "string");
  },
  encode(message: QueryCounterpartyInfoRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.clientId !== "") {
      writer.uint32(10).string(message.clientId);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryCounterpartyInfoRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryCounterpartyInfoRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.clientId = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryCounterpartyInfoRequest>): QueryCounterpartyInfoRequest {
    const message = createBaseQueryCounterpartyInfoRequest();
    message.clientId = object.clientId ?? "";
    return message;
  },
  fromAmino(object: QueryCounterpartyInfoRequestAmino): QueryCounterpartyInfoRequest {
    const message = createBaseQueryCounterpartyInfoRequest();
    if (object.client_id !== undefined && object.client_id !== null) {
      message.clientId = object.client_id;
    }
    return message;
  },
  toAmino(message: QueryCounterpartyInfoRequest): QueryCounterpartyInfoRequestAmino {
    const obj: any = {};
    obj.client_id = message.clientId ? message.clientId : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryCounterpartyInfoRequestAminoMsg): QueryCounterpartyInfoRequest {
    return QueryCounterpartyInfoRequest.fromAmino(object.value);
  },
  toAminoMsg(message: QueryCounterpartyInfoRequest): QueryCounterpartyInfoRequestAminoMsg {
    return {
      type: "/ibc.core.client.v2.QueryCounterpartyInfoRequest",
      value: QueryCounterpartyInfoRequest.toAmino(message)
    };
  },
  fromProtoMsg(message: QueryCounterpartyInfoRequestProtoMsg): QueryCounterpartyInfoRequest {
    return QueryCounterpartyInfoRequest.decode(message.value);
  },
  toProto(message: QueryCounterpartyInfoRequest): Uint8Array {
    return QueryCounterpartyInfoRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryCounterpartyInfoRequest): QueryCounterpartyInfoRequestProtoMsg {
    return {
      typeUrl: "/ibc.core.client.v2.QueryCounterpartyInfoRequest",
      value: QueryCounterpartyInfoRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryCounterpartyInfoRequest.typeUrl, QueryCounterpartyInfoRequest);
GlobalDecoderRegistry.registerAminoProtoMapping(QueryCounterpartyInfoRequest.aminoType, QueryCounterpartyInfoRequest.typeUrl);
function createBaseQueryCounterpartyInfoResponse(): QueryCounterpartyInfoResponse {
  return {
    counterpartyInfo: undefined
  };
}
/**
 * QueryCounterpartyInfoResponse is the response type for the
 * Query/CounterpartyInfo RPC method.
 * @name QueryCounterpartyInfoResponse
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryCounterpartyInfoResponse
 */
export const QueryCounterpartyInfoResponse = {
  typeUrl: "/ibc.core.client.v2.QueryCounterpartyInfoResponse",
  aminoType: "/ibc.core.client.v2.QueryCounterpartyInfoResponse",
  is(o: any): o is QueryCounterpartyInfoResponse {
    return o && o.$typeUrl === QueryCounterpartyInfoResponse.typeUrl;
  },
  isSDK(o: any): o is QueryCounterpartyInfoResponseSDKType {
    return o && o.$typeUrl === QueryCounterpartyInfoResponse.typeUrl;
  },
  isAmino(o: any): o is QueryCounterpartyInfoResponseAmino {
    return o && o.$typeUrl === QueryCounterpartyInfoResponse.typeUrl;
  },
  encode(message: QueryCounterpartyInfoResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.counterpartyInfo !== undefined) {
      CounterpartyInfo.encode(message.counterpartyInfo, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryCounterpartyInfoResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryCounterpartyInfoResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.counterpartyInfo = CounterpartyInfo.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryCounterpartyInfoResponse>): QueryCounterpartyInfoResponse {
    const message = createBaseQueryCounterpartyInfoResponse();
    message.counterpartyInfo = object.counterpartyInfo !== undefined && object.counterpartyInfo !== null ? CounterpartyInfo.fromPartial(object.counterpartyInfo) : undefined;
    return message;
  },
  fromAmino(object: QueryCounterpartyInfoResponseAmino): QueryCounterpartyInfoResponse {
    const message = createBaseQueryCounterpartyInfoResponse();
    if (object.counterparty_info !== undefined && object.counterparty_info !== null) {
      message.counterpartyInfo = CounterpartyInfo.fromAmino(object.counterparty_info);
    }
    return message;
  },
  toAmino(message: QueryCounterpartyInfoResponse): QueryCounterpartyInfoResponseAmino {
    const obj: any = {};
    obj.counterparty_info = message.counterpartyInfo ? CounterpartyInfo.toAmino(message.counterpartyInfo) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryCounterpartyInfoResponseAminoMsg): QueryCounterpartyInfoResponse {
    return QueryCounterpartyInfoResponse.fromAmino(object.value);
  },
  toAminoMsg(message: QueryCounterpartyInfoResponse): QueryCounterpartyInfoResponseAminoMsg {
    return {
      type: "/ibc.core.client.v2.QueryCounterpartyInfoResponse",
      value: QueryCounterpartyInfoResponse.toAmino(message)
    };
  },
  fromProtoMsg(message: QueryCounterpartyInfoResponseProtoMsg): QueryCounterpartyInfoResponse {
    return QueryCounterpartyInfoResponse.decode(message.value);
  },
  toProto(message: QueryCounterpartyInfoResponse): Uint8Array {
    return QueryCounterpartyInfoResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryCounterpartyInfoResponse): QueryCounterpartyInfoResponseProtoMsg {
    return {
      typeUrl: "/ibc.core.client.v2.QueryCounterpartyInfoResponse",
      value: QueryCounterpartyInfoResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryCounterpartyInfoResponse.typeUrl)) {
      return;
    }
    CounterpartyInfo.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryCounterpartyInfoResponse.typeUrl, QueryCounterpartyInfoResponse);
GlobalDecoderRegistry.registerAminoProtoMapping(QueryCounterpartyInfoResponse.aminoType, QueryCounterpartyInfoResponse.typeUrl);
function createBaseQueryConfigRequest(): QueryConfigRequest {
  return {
    clientId: ""
  };
}
/**
 * QueryConfigRequest is the request type for the Query/Config RPC method
 * @name QueryConfigRequest
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigRequest
 */
export const QueryConfigRequest = {
  typeUrl: "/ibc.core.client.v2.QueryConfigRequest",
  aminoType: "/ibc.core.client.v2.QueryConfigRequest",
  is(o: any): o is QueryConfigRequest {
    return o && (o.$typeUrl === QueryConfigRequest.typeUrl || typeof o.clientId === "string");
  },
  isSDK(o: any): o is QueryConfigRequestSDKType {
    return o && (o.$typeUrl === QueryConfigRequest.typeUrl || typeof o.client_id === "string");
  },
  isAmino(o: any): o is QueryConfigRequestAmino {
    return o && (o.$typeUrl === QueryConfigRequest.typeUrl || typeof o.client_id === "string");
  },
  encode(message: QueryConfigRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.clientId !== "") {
      writer.uint32(10).string(message.clientId);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryConfigRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryConfigRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.clientId = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryConfigRequest>): QueryConfigRequest {
    const message = createBaseQueryConfigRequest();
    message.clientId = object.clientId ?? "";
    return message;
  },
  fromAmino(object: QueryConfigRequestAmino): QueryConfigRequest {
    const message = createBaseQueryConfigRequest();
    if (object.client_id !== undefined && object.client_id !== null) {
      message.clientId = object.client_id;
    }
    return message;
  },
  toAmino(message: QueryConfigRequest): QueryConfigRequestAmino {
    const obj: any = {};
    obj.client_id = message.clientId ? message.clientId : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryConfigRequestAminoMsg): QueryConfigRequest {
    return QueryConfigRequest.fromAmino(object.value);
  },
  toAminoMsg(message: QueryConfigRequest): QueryConfigRequestAminoMsg {
    return {
      type: "/ibc.core.client.v2.QueryConfigRequest",
      value: QueryConfigRequest.toAmino(message)
    };
  },
  fromProtoMsg(message: QueryConfigRequestProtoMsg): QueryConfigRequest {
    return QueryConfigRequest.decode(message.value);
  },
  toProto(message: QueryConfigRequest): Uint8Array {
    return QueryConfigRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryConfigRequest): QueryConfigRequestProtoMsg {
    return {
      typeUrl: "/ibc.core.client.v2.QueryConfigRequest",
      value: QueryConfigRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryConfigRequest.typeUrl, QueryConfigRequest);
GlobalDecoderRegistry.registerAminoProtoMapping(QueryConfigRequest.aminoType, QueryConfigRequest.typeUrl);
function createBaseQueryConfigResponse(): QueryConfigResponse {
  return {
    config: undefined
  };
}
/**
 * QueryConfigResponse is the response type for the Query/Config RPC method
 * @name QueryConfigResponse
 * @package ibc.core.client.v2
 * @see proto type: ibc.core.client.v2.QueryConfigResponse
 */
export const QueryConfigResponse = {
  typeUrl: "/ibc.core.client.v2.QueryConfigResponse",
  aminoType: "/ibc.core.client.v2.QueryConfigResponse",
  is(o: any): o is QueryConfigResponse {
    return o && o.$typeUrl === QueryConfigResponse.typeUrl;
  },
  isSDK(o: any): o is QueryConfigResponseSDKType {
    return o && o.$typeUrl === QueryConfigResponse.typeUrl;
  },
  isAmino(o: any): o is QueryConfigResponseAmino {
    return o && o.$typeUrl === QueryConfigResponse.typeUrl;
  },
  encode(message: QueryConfigResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.config !== undefined) {
      Config.encode(message.config, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryConfigResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryConfigResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.config = Config.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryConfigResponse>): QueryConfigResponse {
    const message = createBaseQueryConfigResponse();
    message.config = object.config !== undefined && object.config !== null ? Config.fromPartial(object.config) : undefined;
    return message;
  },
  fromAmino(object: QueryConfigResponseAmino): QueryConfigResponse {
    const message = createBaseQueryConfigResponse();
    if (object.config !== undefined && object.config !== null) {
      message.config = Config.fromAmino(object.config);
    }
    return message;
  },
  toAmino(message: QueryConfigResponse): QueryConfigResponseAmino {
    const obj: any = {};
    obj.config = message.config ? Config.toAmino(message.config) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryConfigResponseAminoMsg): QueryConfigResponse {
    return QueryConfigResponse.fromAmino(object.value);
  },
  toAminoMsg(message: QueryConfigResponse): QueryConfigResponseAminoMsg {
    return {
      type: "/ibc.core.client.v2.QueryConfigResponse",
      value: QueryConfigResponse.toAmino(message)
    };
  },
  fromProtoMsg(message: QueryConfigResponseProtoMsg): QueryConfigResponse {
    return QueryConfigResponse.decode(message.value);
  },
  toProto(message: QueryConfigResponse): Uint8Array {
    return QueryConfigResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryConfigResponse): QueryConfigResponseProtoMsg {
    return {
      typeUrl: "/ibc.core.client.v2.QueryConfigResponse",
      value: QueryConfigResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryConfigResponse.typeUrl)) {
      return;
    }
    Config.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryConfigResponse.typeUrl, QueryConfigResponse);
GlobalDecoderRegistry.registerAminoProtoMapping(QueryConfigResponse.aminoType, QueryConfigResponse.typeUrl);