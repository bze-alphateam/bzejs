//@ts-nocheck
import { PageRequest, PageRequestAmino, PageRequestSDKType, PageResponse, PageResponseAmino, PageResponseSDKType } from "../../cosmos/base/query/v1beta1/pagination";
import { Params, ParamsAmino, ParamsSDKType } from "./v2/params";
import { Market, MarketAmino, MarketSDKType, OrderReference, OrderReferenceAmino, OrderReferenceSDKType, AggregatedOrder, AggregatedOrderAmino, AggregatedOrderSDKType, HistoryOrder, HistoryOrderAmino, HistoryOrderSDKType, Order, OrderAmino, OrderSDKType, UserDust, UserDustAmino, UserDustSDKType, LiquidityPool, LiquidityPoolAmino, LiquidityPoolSDKType } from "./store";
import { BinaryReader, BinaryWriter } from "../../binary";
import { GlobalDecoderRegistry } from "../../registry";
import { Decimal } from "@interchainjs/math";
/**
 * QueryParamsRequest is request type for the Query/Params RPC method.
 * @name QueryParamsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsRequest
 */
export interface QueryParamsRequest {}
export interface QueryParamsRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryParamsRequest";
  value: Uint8Array;
}
/**
 * QueryParamsRequest is request type for the Query/Params RPC method.
 * @name QueryParamsRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsRequest
 */
export interface QueryParamsRequestAmino {}
export interface QueryParamsRequestAminoMsg {
  type: "/bze.tradebin.QueryParamsRequest";
  value: QueryParamsRequestAmino;
}
/**
 * QueryParamsRequest is request type for the Query/Params RPC method.
 * @name QueryParamsRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsRequest
 */
export interface QueryParamsRequestSDKType {}
/**
 * QueryParamsResponse is response type for the Query/Params RPC method.
 * @name QueryParamsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsResponse
 */
export interface QueryParamsResponse {
  /**
   * params holds all the parameters of this module.
   */
  params: Params;
}
export interface QueryParamsResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryParamsResponse";
  value: Uint8Array;
}
/**
 * QueryParamsResponse is response type for the Query/Params RPC method.
 * @name QueryParamsResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsResponse
 */
export interface QueryParamsResponseAmino {
  /**
   * params holds all the parameters of this module.
   */
  params: ParamsAmino;
}
export interface QueryParamsResponseAminoMsg {
  type: "/bze.tradebin.QueryParamsResponse";
  value: QueryParamsResponseAmino;
}
/**
 * QueryParamsResponse is response type for the Query/Params RPC method.
 * @name QueryParamsResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsResponse
 */
export interface QueryParamsResponseSDKType {
  params: ParamsSDKType;
}
/**
 * @name QueryMarketRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketRequest
 */
export interface QueryMarketRequest {
  base: string;
  quote: string;
}
export interface QueryMarketRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketRequest";
  value: Uint8Array;
}
/**
 * @name QueryMarketRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketRequest
 */
export interface QueryMarketRequestAmino {
  base?: string;
  quote?: string;
}
export interface QueryMarketRequestAminoMsg {
  type: "/bze.tradebin.QueryMarketRequest";
  value: QueryMarketRequestAmino;
}
/**
 * @name QueryMarketRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketRequest
 */
export interface QueryMarketRequestSDKType {
  base: string;
  quote: string;
}
/**
 * @name QueryMarketResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketResponse
 */
export interface QueryMarketResponse {
  market: Market;
}
export interface QueryMarketResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketResponse";
  value: Uint8Array;
}
/**
 * @name QueryMarketResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketResponse
 */
export interface QueryMarketResponseAmino {
  market?: MarketAmino;
}
export interface QueryMarketResponseAminoMsg {
  type: "/bze.tradebin.QueryMarketResponse";
  value: QueryMarketResponseAmino;
}
/**
 * @name QueryMarketResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketResponse
 */
export interface QueryMarketResponseSDKType {
  market: MarketSDKType;
}
/**
 * @name QueryAllMarketsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsRequest
 */
export interface QueryAllMarketsRequest {
  pagination?: PageRequest;
}
export interface QueryAllMarketsRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryAllMarketsRequest";
  value: Uint8Array;
}
/**
 * @name QueryAllMarketsRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsRequest
 */
export interface QueryAllMarketsRequestAmino {
  pagination?: PageRequestAmino;
}
export interface QueryAllMarketsRequestAminoMsg {
  type: "/bze.tradebin.QueryAllMarketsRequest";
  value: QueryAllMarketsRequestAmino;
}
/**
 * @name QueryAllMarketsRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsRequest
 */
export interface QueryAllMarketsRequestSDKType {
  pagination?: PageRequestSDKType;
}
/**
 * @name QueryAllMarketsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsResponse
 */
export interface QueryAllMarketsResponse {
  market: Market[];
  pagination?: PageResponse;
}
export interface QueryAllMarketsResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryAllMarketsResponse";
  value: Uint8Array;
}
/**
 * @name QueryAllMarketsResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsResponse
 */
export interface QueryAllMarketsResponseAmino {
  market?: MarketAmino[];
  pagination?: PageResponseAmino;
}
export interface QueryAllMarketsResponseAminoMsg {
  type: "/bze.tradebin.QueryAllMarketsResponse";
  value: QueryAllMarketsResponseAmino;
}
/**
 * @name QueryAllMarketsResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsResponse
 */
export interface QueryAllMarketsResponseSDKType {
  market: MarketSDKType[];
  pagination?: PageResponseSDKType;
}
/**
 * @name QueryAssetMarketsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsRequest
 */
export interface QueryAssetMarketsRequest {
  asset: string;
}
export interface QueryAssetMarketsRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryAssetMarketsRequest";
  value: Uint8Array;
}
/**
 * @name QueryAssetMarketsRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsRequest
 */
export interface QueryAssetMarketsRequestAmino {
  asset?: string;
}
export interface QueryAssetMarketsRequestAminoMsg {
  type: "/bze.tradebin.QueryAssetMarketsRequest";
  value: QueryAssetMarketsRequestAmino;
}
/**
 * @name QueryAssetMarketsRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsRequest
 */
export interface QueryAssetMarketsRequestSDKType {
  asset: string;
}
/**
 * @name QueryAssetMarketsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsResponse
 */
export interface QueryAssetMarketsResponse {
  base: Market[];
  quote: Market[];
}
export interface QueryAssetMarketsResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryAssetMarketsResponse";
  value: Uint8Array;
}
/**
 * @name QueryAssetMarketsResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsResponse
 */
export interface QueryAssetMarketsResponseAmino {
  base?: MarketAmino[];
  quote?: MarketAmino[];
}
export interface QueryAssetMarketsResponseAminoMsg {
  type: "/bze.tradebin.QueryAssetMarketsResponse";
  value: QueryAssetMarketsResponseAmino;
}
/**
 * @name QueryAssetMarketsResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsResponse
 */
export interface QueryAssetMarketsResponseSDKType {
  base: MarketSDKType[];
  quote: MarketSDKType[];
}
/**
 * @name QueryUserMarketOrdersRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersRequest
 */
export interface QueryUserMarketOrdersRequest {
  address: string;
  market: string;
  pagination?: PageRequest;
}
export interface QueryUserMarketOrdersRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryUserMarketOrdersRequest";
  value: Uint8Array;
}
/**
 * @name QueryUserMarketOrdersRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersRequest
 */
export interface QueryUserMarketOrdersRequestAmino {
  address?: string;
  market?: string;
  pagination?: PageRequestAmino;
}
export interface QueryUserMarketOrdersRequestAminoMsg {
  type: "/bze.tradebin.QueryUserMarketOrdersRequest";
  value: QueryUserMarketOrdersRequestAmino;
}
/**
 * @name QueryUserMarketOrdersRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersRequest
 */
export interface QueryUserMarketOrdersRequestSDKType {
  address: string;
  market: string;
  pagination?: PageRequestSDKType;
}
/**
 * @name QueryUserMarketOrdersResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersResponse
 */
export interface QueryUserMarketOrdersResponse {
  list: OrderReference[];
  pagination?: PageResponse;
}
export interface QueryUserMarketOrdersResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryUserMarketOrdersResponse";
  value: Uint8Array;
}
/**
 * @name QueryUserMarketOrdersResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersResponse
 */
export interface QueryUserMarketOrdersResponseAmino {
  list?: OrderReferenceAmino[];
  pagination?: PageResponseAmino;
}
export interface QueryUserMarketOrdersResponseAminoMsg {
  type: "/bze.tradebin.QueryUserMarketOrdersResponse";
  value: QueryUserMarketOrdersResponseAmino;
}
/**
 * @name QueryUserMarketOrdersResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersResponse
 */
export interface QueryUserMarketOrdersResponseSDKType {
  list: OrderReferenceSDKType[];
  pagination?: PageResponseSDKType;
}
/**
 * @name QueryMarketAggregatedOrdersRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersRequest
 */
export interface QueryMarketAggregatedOrdersRequest {
  market: string;
  orderType: string;
  pagination?: PageRequest;
}
export interface QueryMarketAggregatedOrdersRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketAggregatedOrdersRequest";
  value: Uint8Array;
}
/**
 * @name QueryMarketAggregatedOrdersRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersRequest
 */
export interface QueryMarketAggregatedOrdersRequestAmino {
  market?: string;
  order_type?: string;
  pagination?: PageRequestAmino;
}
export interface QueryMarketAggregatedOrdersRequestAminoMsg {
  type: "/bze.tradebin.QueryMarketAggregatedOrdersRequest";
  value: QueryMarketAggregatedOrdersRequestAmino;
}
/**
 * @name QueryMarketAggregatedOrdersRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersRequest
 */
export interface QueryMarketAggregatedOrdersRequestSDKType {
  market: string;
  order_type: string;
  pagination?: PageRequestSDKType;
}
/**
 * @name QueryMarketAggregatedOrdersResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersResponse
 */
export interface QueryMarketAggregatedOrdersResponse {
  list: AggregatedOrder[];
  pagination?: PageResponse;
}
export interface QueryMarketAggregatedOrdersResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketAggregatedOrdersResponse";
  value: Uint8Array;
}
/**
 * @name QueryMarketAggregatedOrdersResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersResponse
 */
export interface QueryMarketAggregatedOrdersResponseAmino {
  list?: AggregatedOrderAmino[];
  pagination?: PageResponseAmino;
}
export interface QueryMarketAggregatedOrdersResponseAminoMsg {
  type: "/bze.tradebin.QueryMarketAggregatedOrdersResponse";
  value: QueryMarketAggregatedOrdersResponseAmino;
}
/**
 * @name QueryMarketAggregatedOrdersResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersResponse
 */
export interface QueryMarketAggregatedOrdersResponseSDKType {
  list: AggregatedOrderSDKType[];
  pagination?: PageResponseSDKType;
}
/**
 * @name QueryMarketHistoryRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryRequest
 */
export interface QueryMarketHistoryRequest {
  market: string;
  pagination?: PageRequest;
}
export interface QueryMarketHistoryRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketHistoryRequest";
  value: Uint8Array;
}
/**
 * @name QueryMarketHistoryRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryRequest
 */
export interface QueryMarketHistoryRequestAmino {
  market?: string;
  pagination?: PageRequestAmino;
}
export interface QueryMarketHistoryRequestAminoMsg {
  type: "/bze.tradebin.QueryMarketHistoryRequest";
  value: QueryMarketHistoryRequestAmino;
}
/**
 * @name QueryMarketHistoryRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryRequest
 */
export interface QueryMarketHistoryRequestSDKType {
  market: string;
  pagination?: PageRequestSDKType;
}
/**
 * @name QueryMarketHistoryResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryResponse
 */
export interface QueryMarketHistoryResponse {
  list: HistoryOrder[];
  pagination?: PageResponse;
}
export interface QueryMarketHistoryResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketHistoryResponse";
  value: Uint8Array;
}
/**
 * @name QueryMarketHistoryResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryResponse
 */
export interface QueryMarketHistoryResponseAmino {
  list?: HistoryOrderAmino[];
  pagination?: PageResponseAmino;
}
export interface QueryMarketHistoryResponseAminoMsg {
  type: "/bze.tradebin.QueryMarketHistoryResponse";
  value: QueryMarketHistoryResponseAmino;
}
/**
 * @name QueryMarketHistoryResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryResponse
 */
export interface QueryMarketHistoryResponseSDKType {
  list: HistoryOrderSDKType[];
  pagination?: PageResponseSDKType;
}
/**
 * @name QueryMarketOrderRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderRequest
 */
export interface QueryMarketOrderRequest {
  market: string;
  orderType: string;
  orderId: string;
}
export interface QueryMarketOrderRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketOrderRequest";
  value: Uint8Array;
}
/**
 * @name QueryMarketOrderRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderRequest
 */
export interface QueryMarketOrderRequestAmino {
  market?: string;
  order_type?: string;
  order_id?: string;
}
export interface QueryMarketOrderRequestAminoMsg {
  type: "/bze.tradebin.QueryMarketOrderRequest";
  value: QueryMarketOrderRequestAmino;
}
/**
 * @name QueryMarketOrderRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderRequest
 */
export interface QueryMarketOrderRequestSDKType {
  market: string;
  order_type: string;
  order_id: string;
}
/**
 * @name QueryMarketOrderResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderResponse
 */
export interface QueryMarketOrderResponse {
  order: Order;
}
export interface QueryMarketOrderResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryMarketOrderResponse";
  value: Uint8Array;
}
/**
 * @name QueryMarketOrderResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderResponse
 */
export interface QueryMarketOrderResponseAmino {
  order?: OrderAmino;
}
export interface QueryMarketOrderResponseAminoMsg {
  type: "/bze.tradebin.QueryMarketOrderResponse";
  value: QueryMarketOrderResponseAmino;
}
/**
 * @name QueryMarketOrderResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderResponse
 */
export interface QueryMarketOrderResponseSDKType {
  order: OrderSDKType;
}
/**
 * @name QueryAllUserDustRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustRequest
 */
export interface QueryAllUserDustRequest {
  address: string;
}
export interface QueryAllUserDustRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryAllUserDustRequest";
  value: Uint8Array;
}
/**
 * @name QueryAllUserDustRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustRequest
 */
export interface QueryAllUserDustRequestAmino {
  address?: string;
}
export interface QueryAllUserDustRequestAminoMsg {
  type: "/bze.tradebin.QueryAllUserDustRequest";
  value: QueryAllUserDustRequestAmino;
}
/**
 * @name QueryAllUserDustRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustRequest
 */
export interface QueryAllUserDustRequestSDKType {
  address: string;
}
/**
 * @name QueryAllUserDustResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustResponse
 */
export interface QueryAllUserDustResponse {
  list: UserDust[];
}
export interface QueryAllUserDustResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryAllUserDustResponse";
  value: Uint8Array;
}
/**
 * @name QueryAllUserDustResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustResponse
 */
export interface QueryAllUserDustResponseAmino {
  list?: UserDustAmino[];
}
export interface QueryAllUserDustResponseAminoMsg {
  type: "/bze.tradebin.QueryAllUserDustResponse";
  value: QueryAllUserDustResponseAmino;
}
/**
 * @name QueryAllUserDustResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustResponse
 */
export interface QueryAllUserDustResponseSDKType {
  list: UserDustSDKType[];
}
/**
 * @name QueryAllLiquidityPoolsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsRequest
 */
export interface QueryAllLiquidityPoolsRequest {
  pagination?: PageRequest;
}
export interface QueryAllLiquidityPoolsRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryAllLiquidityPoolsRequest";
  value: Uint8Array;
}
/**
 * @name QueryAllLiquidityPoolsRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsRequest
 */
export interface QueryAllLiquidityPoolsRequestAmino {
  pagination?: PageRequestAmino;
}
export interface QueryAllLiquidityPoolsRequestAminoMsg {
  type: "/bze.tradebin.QueryAllLiquidityPoolsRequest";
  value: QueryAllLiquidityPoolsRequestAmino;
}
/**
 * @name QueryAllLiquidityPoolsRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsRequest
 */
export interface QueryAllLiquidityPoolsRequestSDKType {
  pagination?: PageRequestSDKType;
}
/**
 * @name QueryAllLiquidityPoolsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsResponse
 */
export interface QueryAllLiquidityPoolsResponse {
  list: LiquidityPool[];
  pagination?: PageResponse;
}
export interface QueryAllLiquidityPoolsResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryAllLiquidityPoolsResponse";
  value: Uint8Array;
}
/**
 * @name QueryAllLiquidityPoolsResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsResponse
 */
export interface QueryAllLiquidityPoolsResponseAmino {
  list?: LiquidityPoolAmino[];
  pagination?: PageResponseAmino;
}
export interface QueryAllLiquidityPoolsResponseAminoMsg {
  type: "/bze.tradebin.QueryAllLiquidityPoolsResponse";
  value: QueryAllLiquidityPoolsResponseAmino;
}
/**
 * @name QueryAllLiquidityPoolsResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsResponse
 */
export interface QueryAllLiquidityPoolsResponseSDKType {
  list: LiquidityPoolSDKType[];
  pagination?: PageResponseSDKType;
}
/**
 * @name QueryLiquidityPoolRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolRequest
 */
export interface QueryLiquidityPoolRequest {
  poolId: string;
}
export interface QueryLiquidityPoolRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryLiquidityPoolRequest";
  value: Uint8Array;
}
/**
 * @name QueryLiquidityPoolRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolRequest
 */
export interface QueryLiquidityPoolRequestAmino {
  pool_id?: string;
}
export interface QueryLiquidityPoolRequestAminoMsg {
  type: "/bze.tradebin.QueryLiquidityPoolRequest";
  value: QueryLiquidityPoolRequestAmino;
}
/**
 * @name QueryLiquidityPoolRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolRequest
 */
export interface QueryLiquidityPoolRequestSDKType {
  pool_id: string;
}
/**
 * @name QueryLiquidityPoolResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolResponse
 */
export interface QueryLiquidityPoolResponse {
  pool?: LiquidityPool;
}
export interface QueryLiquidityPoolResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryLiquidityPoolResponse";
  value: Uint8Array;
}
/**
 * @name QueryLiquidityPoolResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolResponse
 */
export interface QueryLiquidityPoolResponseAmino {
  pool?: LiquidityPoolAmino;
}
export interface QueryLiquidityPoolResponseAminoMsg {
  type: "/bze.tradebin.QueryLiquidityPoolResponse";
  value: QueryLiquidityPoolResponseAmino;
}
/**
 * @name QueryLiquidityPoolResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolResponse
 */
export interface QueryLiquidityPoolResponseSDKType {
  pool?: LiquidityPoolSDKType;
}
/**
 * @name QueryPoolPriceAverageRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageRequest
 */
export interface QueryPoolPriceAverageRequest {
  poolId: string;
}
export interface QueryPoolPriceAverageRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryPoolPriceAverageRequest";
  value: Uint8Array;
}
/**
 * @name QueryPoolPriceAverageRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageRequest
 */
export interface QueryPoolPriceAverageRequestAmino {
  pool_id?: string;
}
export interface QueryPoolPriceAverageRequestAminoMsg {
  type: "/bze.tradebin.QueryPoolPriceAverageRequest";
  value: QueryPoolPriceAverageRequestAmino;
}
/**
 * @name QueryPoolPriceAverageRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageRequest
 */
export interface QueryPoolPriceAverageRequestSDKType {
  pool_id: string;
}
/**
 * @name QueryPoolPriceAverageResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageResponse
 */
export interface QueryPoolPriceAverageResponse {
  avgPrice: string;
  lastHeight: bigint;
}
export interface QueryPoolPriceAverageResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryPoolPriceAverageResponse";
  value: Uint8Array;
}
/**
 * @name QueryPoolPriceAverageResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageResponse
 */
export interface QueryPoolPriceAverageResponseAmino {
  avg_price?: string;
  last_height?: string;
}
export interface QueryPoolPriceAverageResponseAminoMsg {
  type: "/bze.tradebin.QueryPoolPriceAverageResponse";
  value: QueryPoolPriceAverageResponseAmino;
}
/**
 * @name QueryPoolPriceAverageResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageResponse
 */
export interface QueryPoolPriceAverageResponseSDKType {
  avg_price: string;
  last_height: bigint;
}
/**
 * @name QueryHaltedDenomsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsRequest
 */
export interface QueryHaltedDenomsRequest {
  pagination?: PageRequest;
}
export interface QueryHaltedDenomsRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryHaltedDenomsRequest";
  value: Uint8Array;
}
/**
 * @name QueryHaltedDenomsRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsRequest
 */
export interface QueryHaltedDenomsRequestAmino {
  pagination?: PageRequestAmino;
}
export interface QueryHaltedDenomsRequestAminoMsg {
  type: "/bze.tradebin.QueryHaltedDenomsRequest";
  value: QueryHaltedDenomsRequestAmino;
}
/**
 * @name QueryHaltedDenomsRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsRequest
 */
export interface QueryHaltedDenomsRequestSDKType {
  pagination?: PageRequestSDKType;
}
/**
 * @name QueryHaltedDenomsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsResponse
 */
export interface QueryHaltedDenomsResponse {
  denoms: string[];
  pagination?: PageResponse;
}
export interface QueryHaltedDenomsResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryHaltedDenomsResponse";
  value: Uint8Array;
}
/**
 * @name QueryHaltedDenomsResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsResponse
 */
export interface QueryHaltedDenomsResponseAmino {
  denoms?: string[];
  pagination?: PageResponseAmino;
}
export interface QueryHaltedDenomsResponseAminoMsg {
  type: "/bze.tradebin.QueryHaltedDenomsResponse";
  value: QueryHaltedDenomsResponseAmino;
}
/**
 * @name QueryHaltedDenomsResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsResponse
 */
export interface QueryHaltedDenomsResponseSDKType {
  denoms: string[];
  pagination?: PageResponseSDKType;
}
/**
 * @name QueryDenomHaltedRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedRequest
 */
export interface QueryDenomHaltedRequest {
  denom: string;
}
export interface QueryDenomHaltedRequestProtoMsg {
  typeUrl: "/bze.tradebin.QueryDenomHaltedRequest";
  value: Uint8Array;
}
/**
 * @name QueryDenomHaltedRequestAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedRequest
 */
export interface QueryDenomHaltedRequestAmino {
  denom?: string;
}
export interface QueryDenomHaltedRequestAminoMsg {
  type: "/bze.tradebin.QueryDenomHaltedRequest";
  value: QueryDenomHaltedRequestAmino;
}
/**
 * @name QueryDenomHaltedRequestSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedRequest
 */
export interface QueryDenomHaltedRequestSDKType {
  denom: string;
}
/**
 * @name QueryDenomHaltedResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedResponse
 */
export interface QueryDenomHaltedResponse {
  halted: boolean;
}
export interface QueryDenomHaltedResponseProtoMsg {
  typeUrl: "/bze.tradebin.QueryDenomHaltedResponse";
  value: Uint8Array;
}
/**
 * @name QueryDenomHaltedResponseAmino
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedResponse
 */
export interface QueryDenomHaltedResponseAmino {
  halted?: boolean;
}
export interface QueryDenomHaltedResponseAminoMsg {
  type: "/bze.tradebin.QueryDenomHaltedResponse";
  value: QueryDenomHaltedResponseAmino;
}
/**
 * @name QueryDenomHaltedResponseSDKType
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedResponse
 */
export interface QueryDenomHaltedResponseSDKType {
  halted: boolean;
}
function createBaseQueryParamsRequest(): QueryParamsRequest {
  return {};
}
/**
 * QueryParamsRequest is request type for the Query/Params RPC method.
 * @name QueryParamsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsRequest
 */
export const QueryParamsRequest = {
  typeUrl: "/bze.tradebin.QueryParamsRequest",
  is(o: any): o is QueryParamsRequest {
    return o && o.$typeUrl === QueryParamsRequest.typeUrl;
  },
  isSDK(o: any): o is QueryParamsRequestSDKType {
    return o && o.$typeUrl === QueryParamsRequest.typeUrl;
  },
  isAmino(o: any): o is QueryParamsRequestAmino {
    return o && o.$typeUrl === QueryParamsRequest.typeUrl;
  },
  encode(_: QueryParamsRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryParamsRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryParamsRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(_: Partial<QueryParamsRequest>): QueryParamsRequest {
    const message = createBaseQueryParamsRequest();
    return message;
  },
  fromAmino(_: QueryParamsRequestAmino): QueryParamsRequest {
    const message = createBaseQueryParamsRequest();
    return message;
  },
  toAmino(_: QueryParamsRequest): QueryParamsRequestAmino {
    const obj: any = {};
    return obj;
  },
  fromAminoMsg(object: QueryParamsRequestAminoMsg): QueryParamsRequest {
    return QueryParamsRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryParamsRequestProtoMsg): QueryParamsRequest {
    return QueryParamsRequest.decode(message.value);
  },
  toProto(message: QueryParamsRequest): Uint8Array {
    return QueryParamsRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryParamsRequest): QueryParamsRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryParamsRequest",
      value: QueryParamsRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryParamsRequest.typeUrl, QueryParamsRequest);
function createBaseQueryParamsResponse(): QueryParamsResponse {
  return {
    params: Params.fromPartial({})
  };
}
/**
 * QueryParamsResponse is response type for the Query/Params RPC method.
 * @name QueryParamsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryParamsResponse
 */
export const QueryParamsResponse = {
  typeUrl: "/bze.tradebin.QueryParamsResponse",
  is(o: any): o is QueryParamsResponse {
    return o && (o.$typeUrl === QueryParamsResponse.typeUrl || Params.is(o.params));
  },
  isSDK(o: any): o is QueryParamsResponseSDKType {
    return o && (o.$typeUrl === QueryParamsResponse.typeUrl || Params.isSDK(o.params));
  },
  isAmino(o: any): o is QueryParamsResponseAmino {
    return o && (o.$typeUrl === QueryParamsResponse.typeUrl || Params.isAmino(o.params));
  },
  encode(message: QueryParamsResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.params !== undefined) {
      Params.encode(message.params, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryParamsResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryParamsResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.params = Params.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryParamsResponse>): QueryParamsResponse {
    const message = createBaseQueryParamsResponse();
    message.params = object.params !== undefined && object.params !== null ? Params.fromPartial(object.params) : undefined;
    return message;
  },
  fromAmino(object: QueryParamsResponseAmino): QueryParamsResponse {
    const message = createBaseQueryParamsResponse();
    if (object.params !== undefined && object.params !== null) {
      message.params = Params.fromAmino(object.params);
    }
    return message;
  },
  toAmino(message: QueryParamsResponse): QueryParamsResponseAmino {
    const obj: any = {};
    obj.params = Params.toAmino(message.params ?? Params.fromPartial({}));
    return obj;
  },
  fromAminoMsg(object: QueryParamsResponseAminoMsg): QueryParamsResponse {
    return QueryParamsResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryParamsResponseProtoMsg): QueryParamsResponse {
    return QueryParamsResponse.decode(message.value);
  },
  toProto(message: QueryParamsResponse): Uint8Array {
    return QueryParamsResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryParamsResponse): QueryParamsResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryParamsResponse",
      value: QueryParamsResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryParamsResponse.typeUrl)) {
      return;
    }
    Params.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryParamsResponse.typeUrl, QueryParamsResponse);
function createBaseQueryMarketRequest(): QueryMarketRequest {
  return {
    base: "",
    quote: ""
  };
}
/**
 * @name QueryMarketRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketRequest
 */
export const QueryMarketRequest = {
  typeUrl: "/bze.tradebin.QueryMarketRequest",
  is(o: any): o is QueryMarketRequest {
    return o && (o.$typeUrl === QueryMarketRequest.typeUrl || typeof o.base === "string" && typeof o.quote === "string");
  },
  isSDK(o: any): o is QueryMarketRequestSDKType {
    return o && (o.$typeUrl === QueryMarketRequest.typeUrl || typeof o.base === "string" && typeof o.quote === "string");
  },
  isAmino(o: any): o is QueryMarketRequestAmino {
    return o && (o.$typeUrl === QueryMarketRequest.typeUrl || typeof o.base === "string" && typeof o.quote === "string");
  },
  encode(message: QueryMarketRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.base !== "") {
      writer.uint32(10).string(message.base);
    }
    if (message.quote !== "") {
      writer.uint32(18).string(message.quote);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.base = reader.string();
          break;
        case 2:
          message.quote = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketRequest>): QueryMarketRequest {
    const message = createBaseQueryMarketRequest();
    message.base = object.base ?? "";
    message.quote = object.quote ?? "";
    return message;
  },
  fromAmino(object: QueryMarketRequestAmino): QueryMarketRequest {
    const message = createBaseQueryMarketRequest();
    if (object.base !== undefined && object.base !== null) {
      message.base = object.base;
    }
    if (object.quote !== undefined && object.quote !== null) {
      message.quote = object.quote;
    }
    return message;
  },
  toAmino(message: QueryMarketRequest): QueryMarketRequestAmino {
    const obj: any = {};
    obj.base = message.base ? message.base : undefined;
    obj.quote = message.quote ? message.quote : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryMarketRequestAminoMsg): QueryMarketRequest {
    return QueryMarketRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketRequestProtoMsg): QueryMarketRequest {
    return QueryMarketRequest.decode(message.value);
  },
  toProto(message: QueryMarketRequest): Uint8Array {
    return QueryMarketRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketRequest): QueryMarketRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketRequest",
      value: QueryMarketRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketRequest.typeUrl, QueryMarketRequest);
function createBaseQueryMarketResponse(): QueryMarketResponse {
  return {
    market: Market.fromPartial({})
  };
}
/**
 * @name QueryMarketResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketResponse
 */
export const QueryMarketResponse = {
  typeUrl: "/bze.tradebin.QueryMarketResponse",
  is(o: any): o is QueryMarketResponse {
    return o && (o.$typeUrl === QueryMarketResponse.typeUrl || Market.is(o.market));
  },
  isSDK(o: any): o is QueryMarketResponseSDKType {
    return o && (o.$typeUrl === QueryMarketResponse.typeUrl || Market.isSDK(o.market));
  },
  isAmino(o: any): o is QueryMarketResponseAmino {
    return o && (o.$typeUrl === QueryMarketResponse.typeUrl || Market.isAmino(o.market));
  },
  encode(message: QueryMarketResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.market !== undefined) {
      Market.encode(message.market, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.market = Market.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketResponse>): QueryMarketResponse {
    const message = createBaseQueryMarketResponse();
    message.market = object.market !== undefined && object.market !== null ? Market.fromPartial(object.market) : undefined;
    return message;
  },
  fromAmino(object: QueryMarketResponseAmino): QueryMarketResponse {
    const message = createBaseQueryMarketResponse();
    if (object.market !== undefined && object.market !== null) {
      message.market = Market.fromAmino(object.market);
    }
    return message;
  },
  toAmino(message: QueryMarketResponse): QueryMarketResponseAmino {
    const obj: any = {};
    obj.market = Market.toAmino(message.market ?? Market.fromPartial({}));
    return obj;
  },
  fromAminoMsg(object: QueryMarketResponseAminoMsg): QueryMarketResponse {
    return QueryMarketResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketResponseProtoMsg): QueryMarketResponse {
    return QueryMarketResponse.decode(message.value);
  },
  toProto(message: QueryMarketResponse): Uint8Array {
    return QueryMarketResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketResponse): QueryMarketResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketResponse",
      value: QueryMarketResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryMarketResponse.typeUrl)) {
      return;
    }
    Market.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketResponse.typeUrl, QueryMarketResponse);
function createBaseQueryAllMarketsRequest(): QueryAllMarketsRequest {
  return {
    pagination: undefined
  };
}
/**
 * @name QueryAllMarketsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsRequest
 */
export const QueryAllMarketsRequest = {
  typeUrl: "/bze.tradebin.QueryAllMarketsRequest",
  is(o: any): o is QueryAllMarketsRequest {
    return o && o.$typeUrl === QueryAllMarketsRequest.typeUrl;
  },
  isSDK(o: any): o is QueryAllMarketsRequestSDKType {
    return o && o.$typeUrl === QueryAllMarketsRequest.typeUrl;
  },
  isAmino(o: any): o is QueryAllMarketsRequestAmino {
    return o && o.$typeUrl === QueryAllMarketsRequest.typeUrl;
  },
  encode(message: QueryAllMarketsRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.pagination !== undefined) {
      PageRequest.encode(message.pagination, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAllMarketsRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAllMarketsRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.pagination = PageRequest.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAllMarketsRequest>): QueryAllMarketsRequest {
    const message = createBaseQueryAllMarketsRequest();
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageRequest.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryAllMarketsRequestAmino): QueryAllMarketsRequest {
    const message = createBaseQueryAllMarketsRequest();
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageRequest.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryAllMarketsRequest): QueryAllMarketsRequestAmino {
    const obj: any = {};
    obj.pagination = message.pagination ? PageRequest.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAllMarketsRequestAminoMsg): QueryAllMarketsRequest {
    return QueryAllMarketsRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAllMarketsRequestProtoMsg): QueryAllMarketsRequest {
    return QueryAllMarketsRequest.decode(message.value);
  },
  toProto(message: QueryAllMarketsRequest): Uint8Array {
    return QueryAllMarketsRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryAllMarketsRequest): QueryAllMarketsRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAllMarketsRequest",
      value: QueryAllMarketsRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryAllMarketsRequest.typeUrl)) {
      return;
    }
    PageRequest.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryAllMarketsRequest.typeUrl, QueryAllMarketsRequest);
function createBaseQueryAllMarketsResponse(): QueryAllMarketsResponse {
  return {
    market: [],
    pagination: undefined
  };
}
/**
 * @name QueryAllMarketsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllMarketsResponse
 */
export const QueryAllMarketsResponse = {
  typeUrl: "/bze.tradebin.QueryAllMarketsResponse",
  is(o: any): o is QueryAllMarketsResponse {
    return o && (o.$typeUrl === QueryAllMarketsResponse.typeUrl || Array.isArray(o.market) && (!o.market.length || Market.is(o.market[0])));
  },
  isSDK(o: any): o is QueryAllMarketsResponseSDKType {
    return o && (o.$typeUrl === QueryAllMarketsResponse.typeUrl || Array.isArray(o.market) && (!o.market.length || Market.isSDK(o.market[0])));
  },
  isAmino(o: any): o is QueryAllMarketsResponseAmino {
    return o && (o.$typeUrl === QueryAllMarketsResponse.typeUrl || Array.isArray(o.market) && (!o.market.length || Market.isAmino(o.market[0])));
  },
  encode(message: QueryAllMarketsResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.market) {
      Market.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    if (message.pagination !== undefined) {
      PageResponse.encode(message.pagination, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAllMarketsResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAllMarketsResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.market.push(Market.decode(reader, reader.uint32()));
          break;
        case 2:
          message.pagination = PageResponse.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAllMarketsResponse>): QueryAllMarketsResponse {
    const message = createBaseQueryAllMarketsResponse();
    message.market = object.market?.map(e => Market.fromPartial(e)) || [];
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageResponse.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryAllMarketsResponseAmino): QueryAllMarketsResponse {
    const message = createBaseQueryAllMarketsResponse();
    message.market = object.market?.map(e => Market.fromAmino(e)) || [];
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageResponse.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryAllMarketsResponse): QueryAllMarketsResponseAmino {
    const obj: any = {};
    obj.market = message.market?.length ? message.market.map(e => e ? Market.toAmino(e) : undefined) : undefined;
    obj.pagination = message.pagination ? PageResponse.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAllMarketsResponseAminoMsg): QueryAllMarketsResponse {
    return QueryAllMarketsResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAllMarketsResponseProtoMsg): QueryAllMarketsResponse {
    return QueryAllMarketsResponse.decode(message.value);
  },
  toProto(message: QueryAllMarketsResponse): Uint8Array {
    return QueryAllMarketsResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryAllMarketsResponse): QueryAllMarketsResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAllMarketsResponse",
      value: QueryAllMarketsResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryAllMarketsResponse.typeUrl)) {
      return;
    }
    Market.registerTypeUrl();
    PageResponse.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryAllMarketsResponse.typeUrl, QueryAllMarketsResponse);
function createBaseQueryAssetMarketsRequest(): QueryAssetMarketsRequest {
  return {
    asset: ""
  };
}
/**
 * @name QueryAssetMarketsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsRequest
 */
export const QueryAssetMarketsRequest = {
  typeUrl: "/bze.tradebin.QueryAssetMarketsRequest",
  is(o: any): o is QueryAssetMarketsRequest {
    return o && (o.$typeUrl === QueryAssetMarketsRequest.typeUrl || typeof o.asset === "string");
  },
  isSDK(o: any): o is QueryAssetMarketsRequestSDKType {
    return o && (o.$typeUrl === QueryAssetMarketsRequest.typeUrl || typeof o.asset === "string");
  },
  isAmino(o: any): o is QueryAssetMarketsRequestAmino {
    return o && (o.$typeUrl === QueryAssetMarketsRequest.typeUrl || typeof o.asset === "string");
  },
  encode(message: QueryAssetMarketsRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.asset !== "") {
      writer.uint32(10).string(message.asset);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAssetMarketsRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAssetMarketsRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.asset = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAssetMarketsRequest>): QueryAssetMarketsRequest {
    const message = createBaseQueryAssetMarketsRequest();
    message.asset = object.asset ?? "";
    return message;
  },
  fromAmino(object: QueryAssetMarketsRequestAmino): QueryAssetMarketsRequest {
    const message = createBaseQueryAssetMarketsRequest();
    if (object.asset !== undefined && object.asset !== null) {
      message.asset = object.asset;
    }
    return message;
  },
  toAmino(message: QueryAssetMarketsRequest): QueryAssetMarketsRequestAmino {
    const obj: any = {};
    obj.asset = message.asset ? message.asset : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAssetMarketsRequestAminoMsg): QueryAssetMarketsRequest {
    return QueryAssetMarketsRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAssetMarketsRequestProtoMsg): QueryAssetMarketsRequest {
    return QueryAssetMarketsRequest.decode(message.value);
  },
  toProto(message: QueryAssetMarketsRequest): Uint8Array {
    return QueryAssetMarketsRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryAssetMarketsRequest): QueryAssetMarketsRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAssetMarketsRequest",
      value: QueryAssetMarketsRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryAssetMarketsRequest.typeUrl, QueryAssetMarketsRequest);
function createBaseQueryAssetMarketsResponse(): QueryAssetMarketsResponse {
  return {
    base: [],
    quote: []
  };
}
/**
 * @name QueryAssetMarketsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAssetMarketsResponse
 */
export const QueryAssetMarketsResponse = {
  typeUrl: "/bze.tradebin.QueryAssetMarketsResponse",
  is(o: any): o is QueryAssetMarketsResponse {
    return o && (o.$typeUrl === QueryAssetMarketsResponse.typeUrl || Array.isArray(o.base) && (!o.base.length || Market.is(o.base[0])) && Array.isArray(o.quote) && (!o.quote.length || Market.is(o.quote[0])));
  },
  isSDK(o: any): o is QueryAssetMarketsResponseSDKType {
    return o && (o.$typeUrl === QueryAssetMarketsResponse.typeUrl || Array.isArray(o.base) && (!o.base.length || Market.isSDK(o.base[0])) && Array.isArray(o.quote) && (!o.quote.length || Market.isSDK(o.quote[0])));
  },
  isAmino(o: any): o is QueryAssetMarketsResponseAmino {
    return o && (o.$typeUrl === QueryAssetMarketsResponse.typeUrl || Array.isArray(o.base) && (!o.base.length || Market.isAmino(o.base[0])) && Array.isArray(o.quote) && (!o.quote.length || Market.isAmino(o.quote[0])));
  },
  encode(message: QueryAssetMarketsResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.base) {
      Market.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    for (const v of message.quote) {
      Market.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAssetMarketsResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAssetMarketsResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.base.push(Market.decode(reader, reader.uint32()));
          break;
        case 2:
          message.quote.push(Market.decode(reader, reader.uint32()));
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAssetMarketsResponse>): QueryAssetMarketsResponse {
    const message = createBaseQueryAssetMarketsResponse();
    message.base = object.base?.map(e => Market.fromPartial(e)) || [];
    message.quote = object.quote?.map(e => Market.fromPartial(e)) || [];
    return message;
  },
  fromAmino(object: QueryAssetMarketsResponseAmino): QueryAssetMarketsResponse {
    const message = createBaseQueryAssetMarketsResponse();
    message.base = object.base?.map(e => Market.fromAmino(e)) || [];
    message.quote = object.quote?.map(e => Market.fromAmino(e)) || [];
    return message;
  },
  toAmino(message: QueryAssetMarketsResponse): QueryAssetMarketsResponseAmino {
    const obj: any = {};
    obj.base = message.base?.length ? message.base.map(e => e ? Market.toAmino(e) : undefined) : undefined;
    obj.quote = message.quote?.length ? message.quote.map(e => e ? Market.toAmino(e) : undefined) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAssetMarketsResponseAminoMsg): QueryAssetMarketsResponse {
    return QueryAssetMarketsResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAssetMarketsResponseProtoMsg): QueryAssetMarketsResponse {
    return QueryAssetMarketsResponse.decode(message.value);
  },
  toProto(message: QueryAssetMarketsResponse): Uint8Array {
    return QueryAssetMarketsResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryAssetMarketsResponse): QueryAssetMarketsResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAssetMarketsResponse",
      value: QueryAssetMarketsResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryAssetMarketsResponse.typeUrl)) {
      return;
    }
    Market.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryAssetMarketsResponse.typeUrl, QueryAssetMarketsResponse);
function createBaseQueryUserMarketOrdersRequest(): QueryUserMarketOrdersRequest {
  return {
    address: "",
    market: "",
    pagination: undefined
  };
}
/**
 * @name QueryUserMarketOrdersRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersRequest
 */
export const QueryUserMarketOrdersRequest = {
  typeUrl: "/bze.tradebin.QueryUserMarketOrdersRequest",
  is(o: any): o is QueryUserMarketOrdersRequest {
    return o && (o.$typeUrl === QueryUserMarketOrdersRequest.typeUrl || typeof o.address === "string" && typeof o.market === "string");
  },
  isSDK(o: any): o is QueryUserMarketOrdersRequestSDKType {
    return o && (o.$typeUrl === QueryUserMarketOrdersRequest.typeUrl || typeof o.address === "string" && typeof o.market === "string");
  },
  isAmino(o: any): o is QueryUserMarketOrdersRequestAmino {
    return o && (o.$typeUrl === QueryUserMarketOrdersRequest.typeUrl || typeof o.address === "string" && typeof o.market === "string");
  },
  encode(message: QueryUserMarketOrdersRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.address !== "") {
      writer.uint32(10).string(message.address);
    }
    if (message.market !== "") {
      writer.uint32(18).string(message.market);
    }
    if (message.pagination !== undefined) {
      PageRequest.encode(message.pagination, writer.uint32(26).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryUserMarketOrdersRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryUserMarketOrdersRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.address = reader.string();
          break;
        case 2:
          message.market = reader.string();
          break;
        case 3:
          message.pagination = PageRequest.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryUserMarketOrdersRequest>): QueryUserMarketOrdersRequest {
    const message = createBaseQueryUserMarketOrdersRequest();
    message.address = object.address ?? "";
    message.market = object.market ?? "";
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageRequest.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryUserMarketOrdersRequestAmino): QueryUserMarketOrdersRequest {
    const message = createBaseQueryUserMarketOrdersRequest();
    if (object.address !== undefined && object.address !== null) {
      message.address = object.address;
    }
    if (object.market !== undefined && object.market !== null) {
      message.market = object.market;
    }
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageRequest.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryUserMarketOrdersRequest): QueryUserMarketOrdersRequestAmino {
    const obj: any = {};
    obj.address = message.address ? message.address : undefined;
    obj.market = message.market ? message.market : undefined;
    obj.pagination = message.pagination ? PageRequest.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryUserMarketOrdersRequestAminoMsg): QueryUserMarketOrdersRequest {
    return QueryUserMarketOrdersRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryUserMarketOrdersRequestProtoMsg): QueryUserMarketOrdersRequest {
    return QueryUserMarketOrdersRequest.decode(message.value);
  },
  toProto(message: QueryUserMarketOrdersRequest): Uint8Array {
    return QueryUserMarketOrdersRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryUserMarketOrdersRequest): QueryUserMarketOrdersRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryUserMarketOrdersRequest",
      value: QueryUserMarketOrdersRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryUserMarketOrdersRequest.typeUrl)) {
      return;
    }
    PageRequest.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryUserMarketOrdersRequest.typeUrl, QueryUserMarketOrdersRequest);
function createBaseQueryUserMarketOrdersResponse(): QueryUserMarketOrdersResponse {
  return {
    list: [],
    pagination: undefined
  };
}
/**
 * @name QueryUserMarketOrdersResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryUserMarketOrdersResponse
 */
export const QueryUserMarketOrdersResponse = {
  typeUrl: "/bze.tradebin.QueryUserMarketOrdersResponse",
  is(o: any): o is QueryUserMarketOrdersResponse {
    return o && (o.$typeUrl === QueryUserMarketOrdersResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || OrderReference.is(o.list[0])));
  },
  isSDK(o: any): o is QueryUserMarketOrdersResponseSDKType {
    return o && (o.$typeUrl === QueryUserMarketOrdersResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || OrderReference.isSDK(o.list[0])));
  },
  isAmino(o: any): o is QueryUserMarketOrdersResponseAmino {
    return o && (o.$typeUrl === QueryUserMarketOrdersResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || OrderReference.isAmino(o.list[0])));
  },
  encode(message: QueryUserMarketOrdersResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.list) {
      OrderReference.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    if (message.pagination !== undefined) {
      PageResponse.encode(message.pagination, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryUserMarketOrdersResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryUserMarketOrdersResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.list.push(OrderReference.decode(reader, reader.uint32()));
          break;
        case 2:
          message.pagination = PageResponse.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryUserMarketOrdersResponse>): QueryUserMarketOrdersResponse {
    const message = createBaseQueryUserMarketOrdersResponse();
    message.list = object.list?.map(e => OrderReference.fromPartial(e)) || [];
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageResponse.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryUserMarketOrdersResponseAmino): QueryUserMarketOrdersResponse {
    const message = createBaseQueryUserMarketOrdersResponse();
    message.list = object.list?.map(e => OrderReference.fromAmino(e)) || [];
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageResponse.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryUserMarketOrdersResponse): QueryUserMarketOrdersResponseAmino {
    const obj: any = {};
    obj.list = message.list?.length ? message.list.map(e => e ? OrderReference.toAmino(e) : undefined) : undefined;
    obj.pagination = message.pagination ? PageResponse.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryUserMarketOrdersResponseAminoMsg): QueryUserMarketOrdersResponse {
    return QueryUserMarketOrdersResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryUserMarketOrdersResponseProtoMsg): QueryUserMarketOrdersResponse {
    return QueryUserMarketOrdersResponse.decode(message.value);
  },
  toProto(message: QueryUserMarketOrdersResponse): Uint8Array {
    return QueryUserMarketOrdersResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryUserMarketOrdersResponse): QueryUserMarketOrdersResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryUserMarketOrdersResponse",
      value: QueryUserMarketOrdersResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryUserMarketOrdersResponse.typeUrl)) {
      return;
    }
    OrderReference.registerTypeUrl();
    PageResponse.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryUserMarketOrdersResponse.typeUrl, QueryUserMarketOrdersResponse);
function createBaseQueryMarketAggregatedOrdersRequest(): QueryMarketAggregatedOrdersRequest {
  return {
    market: "",
    orderType: "",
    pagination: undefined
  };
}
/**
 * @name QueryMarketAggregatedOrdersRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersRequest
 */
export const QueryMarketAggregatedOrdersRequest = {
  typeUrl: "/bze.tradebin.QueryMarketAggregatedOrdersRequest",
  is(o: any): o is QueryMarketAggregatedOrdersRequest {
    return o && (o.$typeUrl === QueryMarketAggregatedOrdersRequest.typeUrl || typeof o.market === "string" && typeof o.orderType === "string");
  },
  isSDK(o: any): o is QueryMarketAggregatedOrdersRequestSDKType {
    return o && (o.$typeUrl === QueryMarketAggregatedOrdersRequest.typeUrl || typeof o.market === "string" && typeof o.order_type === "string");
  },
  isAmino(o: any): o is QueryMarketAggregatedOrdersRequestAmino {
    return o && (o.$typeUrl === QueryMarketAggregatedOrdersRequest.typeUrl || typeof o.market === "string" && typeof o.order_type === "string");
  },
  encode(message: QueryMarketAggregatedOrdersRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.market !== "") {
      writer.uint32(10).string(message.market);
    }
    if (message.orderType !== "") {
      writer.uint32(18).string(message.orderType);
    }
    if (message.pagination !== undefined) {
      PageRequest.encode(message.pagination, writer.uint32(26).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketAggregatedOrdersRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketAggregatedOrdersRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.market = reader.string();
          break;
        case 2:
          message.orderType = reader.string();
          break;
        case 3:
          message.pagination = PageRequest.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketAggregatedOrdersRequest>): QueryMarketAggregatedOrdersRequest {
    const message = createBaseQueryMarketAggregatedOrdersRequest();
    message.market = object.market ?? "";
    message.orderType = object.orderType ?? "";
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageRequest.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryMarketAggregatedOrdersRequestAmino): QueryMarketAggregatedOrdersRequest {
    const message = createBaseQueryMarketAggregatedOrdersRequest();
    if (object.market !== undefined && object.market !== null) {
      message.market = object.market;
    }
    if (object.order_type !== undefined && object.order_type !== null) {
      message.orderType = object.order_type;
    }
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageRequest.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryMarketAggregatedOrdersRequest): QueryMarketAggregatedOrdersRequestAmino {
    const obj: any = {};
    obj.market = message.market ? message.market : undefined;
    obj.order_type = message.orderType ? message.orderType : undefined;
    obj.pagination = message.pagination ? PageRequest.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryMarketAggregatedOrdersRequestAminoMsg): QueryMarketAggregatedOrdersRequest {
    return QueryMarketAggregatedOrdersRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketAggregatedOrdersRequestProtoMsg): QueryMarketAggregatedOrdersRequest {
    return QueryMarketAggregatedOrdersRequest.decode(message.value);
  },
  toProto(message: QueryMarketAggregatedOrdersRequest): Uint8Array {
    return QueryMarketAggregatedOrdersRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketAggregatedOrdersRequest): QueryMarketAggregatedOrdersRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketAggregatedOrdersRequest",
      value: QueryMarketAggregatedOrdersRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryMarketAggregatedOrdersRequest.typeUrl)) {
      return;
    }
    PageRequest.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketAggregatedOrdersRequest.typeUrl, QueryMarketAggregatedOrdersRequest);
function createBaseQueryMarketAggregatedOrdersResponse(): QueryMarketAggregatedOrdersResponse {
  return {
    list: [],
    pagination: undefined
  };
}
/**
 * @name QueryMarketAggregatedOrdersResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketAggregatedOrdersResponse
 */
export const QueryMarketAggregatedOrdersResponse = {
  typeUrl: "/bze.tradebin.QueryMarketAggregatedOrdersResponse",
  is(o: any): o is QueryMarketAggregatedOrdersResponse {
    return o && (o.$typeUrl === QueryMarketAggregatedOrdersResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || AggregatedOrder.is(o.list[0])));
  },
  isSDK(o: any): o is QueryMarketAggregatedOrdersResponseSDKType {
    return o && (o.$typeUrl === QueryMarketAggregatedOrdersResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || AggregatedOrder.isSDK(o.list[0])));
  },
  isAmino(o: any): o is QueryMarketAggregatedOrdersResponseAmino {
    return o && (o.$typeUrl === QueryMarketAggregatedOrdersResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || AggregatedOrder.isAmino(o.list[0])));
  },
  encode(message: QueryMarketAggregatedOrdersResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.list) {
      AggregatedOrder.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    if (message.pagination !== undefined) {
      PageResponse.encode(message.pagination, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketAggregatedOrdersResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketAggregatedOrdersResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.list.push(AggregatedOrder.decode(reader, reader.uint32()));
          break;
        case 2:
          message.pagination = PageResponse.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketAggregatedOrdersResponse>): QueryMarketAggregatedOrdersResponse {
    const message = createBaseQueryMarketAggregatedOrdersResponse();
    message.list = object.list?.map(e => AggregatedOrder.fromPartial(e)) || [];
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageResponse.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryMarketAggregatedOrdersResponseAmino): QueryMarketAggregatedOrdersResponse {
    const message = createBaseQueryMarketAggregatedOrdersResponse();
    message.list = object.list?.map(e => AggregatedOrder.fromAmino(e)) || [];
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageResponse.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryMarketAggregatedOrdersResponse): QueryMarketAggregatedOrdersResponseAmino {
    const obj: any = {};
    obj.list = message.list?.length ? message.list.map(e => e ? AggregatedOrder.toAmino(e) : undefined) : undefined;
    obj.pagination = message.pagination ? PageResponse.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryMarketAggregatedOrdersResponseAminoMsg): QueryMarketAggregatedOrdersResponse {
    return QueryMarketAggregatedOrdersResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketAggregatedOrdersResponseProtoMsg): QueryMarketAggregatedOrdersResponse {
    return QueryMarketAggregatedOrdersResponse.decode(message.value);
  },
  toProto(message: QueryMarketAggregatedOrdersResponse): Uint8Array {
    return QueryMarketAggregatedOrdersResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketAggregatedOrdersResponse): QueryMarketAggregatedOrdersResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketAggregatedOrdersResponse",
      value: QueryMarketAggregatedOrdersResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryMarketAggregatedOrdersResponse.typeUrl)) {
      return;
    }
    AggregatedOrder.registerTypeUrl();
    PageResponse.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketAggregatedOrdersResponse.typeUrl, QueryMarketAggregatedOrdersResponse);
function createBaseQueryMarketHistoryRequest(): QueryMarketHistoryRequest {
  return {
    market: "",
    pagination: undefined
  };
}
/**
 * @name QueryMarketHistoryRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryRequest
 */
export const QueryMarketHistoryRequest = {
  typeUrl: "/bze.tradebin.QueryMarketHistoryRequest",
  is(o: any): o is QueryMarketHistoryRequest {
    return o && (o.$typeUrl === QueryMarketHistoryRequest.typeUrl || typeof o.market === "string");
  },
  isSDK(o: any): o is QueryMarketHistoryRequestSDKType {
    return o && (o.$typeUrl === QueryMarketHistoryRequest.typeUrl || typeof o.market === "string");
  },
  isAmino(o: any): o is QueryMarketHistoryRequestAmino {
    return o && (o.$typeUrl === QueryMarketHistoryRequest.typeUrl || typeof o.market === "string");
  },
  encode(message: QueryMarketHistoryRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.market !== "") {
      writer.uint32(10).string(message.market);
    }
    if (message.pagination !== undefined) {
      PageRequest.encode(message.pagination, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketHistoryRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketHistoryRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.market = reader.string();
          break;
        case 2:
          message.pagination = PageRequest.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketHistoryRequest>): QueryMarketHistoryRequest {
    const message = createBaseQueryMarketHistoryRequest();
    message.market = object.market ?? "";
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageRequest.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryMarketHistoryRequestAmino): QueryMarketHistoryRequest {
    const message = createBaseQueryMarketHistoryRequest();
    if (object.market !== undefined && object.market !== null) {
      message.market = object.market;
    }
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageRequest.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryMarketHistoryRequest): QueryMarketHistoryRequestAmino {
    const obj: any = {};
    obj.market = message.market ? message.market : undefined;
    obj.pagination = message.pagination ? PageRequest.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryMarketHistoryRequestAminoMsg): QueryMarketHistoryRequest {
    return QueryMarketHistoryRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketHistoryRequestProtoMsg): QueryMarketHistoryRequest {
    return QueryMarketHistoryRequest.decode(message.value);
  },
  toProto(message: QueryMarketHistoryRequest): Uint8Array {
    return QueryMarketHistoryRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketHistoryRequest): QueryMarketHistoryRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketHistoryRequest",
      value: QueryMarketHistoryRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryMarketHistoryRequest.typeUrl)) {
      return;
    }
    PageRequest.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketHistoryRequest.typeUrl, QueryMarketHistoryRequest);
function createBaseQueryMarketHistoryResponse(): QueryMarketHistoryResponse {
  return {
    list: [],
    pagination: undefined
  };
}
/**
 * @name QueryMarketHistoryResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketHistoryResponse
 */
export const QueryMarketHistoryResponse = {
  typeUrl: "/bze.tradebin.QueryMarketHistoryResponse",
  is(o: any): o is QueryMarketHistoryResponse {
    return o && (o.$typeUrl === QueryMarketHistoryResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || HistoryOrder.is(o.list[0])));
  },
  isSDK(o: any): o is QueryMarketHistoryResponseSDKType {
    return o && (o.$typeUrl === QueryMarketHistoryResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || HistoryOrder.isSDK(o.list[0])));
  },
  isAmino(o: any): o is QueryMarketHistoryResponseAmino {
    return o && (o.$typeUrl === QueryMarketHistoryResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || HistoryOrder.isAmino(o.list[0])));
  },
  encode(message: QueryMarketHistoryResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.list) {
      HistoryOrder.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    if (message.pagination !== undefined) {
      PageResponse.encode(message.pagination, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketHistoryResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketHistoryResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.list.push(HistoryOrder.decode(reader, reader.uint32()));
          break;
        case 2:
          message.pagination = PageResponse.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketHistoryResponse>): QueryMarketHistoryResponse {
    const message = createBaseQueryMarketHistoryResponse();
    message.list = object.list?.map(e => HistoryOrder.fromPartial(e)) || [];
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageResponse.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryMarketHistoryResponseAmino): QueryMarketHistoryResponse {
    const message = createBaseQueryMarketHistoryResponse();
    message.list = object.list?.map(e => HistoryOrder.fromAmino(e)) || [];
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageResponse.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryMarketHistoryResponse): QueryMarketHistoryResponseAmino {
    const obj: any = {};
    obj.list = message.list?.length ? message.list.map(e => e ? HistoryOrder.toAmino(e) : undefined) : undefined;
    obj.pagination = message.pagination ? PageResponse.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryMarketHistoryResponseAminoMsg): QueryMarketHistoryResponse {
    return QueryMarketHistoryResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketHistoryResponseProtoMsg): QueryMarketHistoryResponse {
    return QueryMarketHistoryResponse.decode(message.value);
  },
  toProto(message: QueryMarketHistoryResponse): Uint8Array {
    return QueryMarketHistoryResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketHistoryResponse): QueryMarketHistoryResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketHistoryResponse",
      value: QueryMarketHistoryResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryMarketHistoryResponse.typeUrl)) {
      return;
    }
    HistoryOrder.registerTypeUrl();
    PageResponse.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketHistoryResponse.typeUrl, QueryMarketHistoryResponse);
function createBaseQueryMarketOrderRequest(): QueryMarketOrderRequest {
  return {
    market: "",
    orderType: "",
    orderId: ""
  };
}
/**
 * @name QueryMarketOrderRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderRequest
 */
export const QueryMarketOrderRequest = {
  typeUrl: "/bze.tradebin.QueryMarketOrderRequest",
  is(o: any): o is QueryMarketOrderRequest {
    return o && (o.$typeUrl === QueryMarketOrderRequest.typeUrl || typeof o.market === "string" && typeof o.orderType === "string" && typeof o.orderId === "string");
  },
  isSDK(o: any): o is QueryMarketOrderRequestSDKType {
    return o && (o.$typeUrl === QueryMarketOrderRequest.typeUrl || typeof o.market === "string" && typeof o.order_type === "string" && typeof o.order_id === "string");
  },
  isAmino(o: any): o is QueryMarketOrderRequestAmino {
    return o && (o.$typeUrl === QueryMarketOrderRequest.typeUrl || typeof o.market === "string" && typeof o.order_type === "string" && typeof o.order_id === "string");
  },
  encode(message: QueryMarketOrderRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.market !== "") {
      writer.uint32(10).string(message.market);
    }
    if (message.orderType !== "") {
      writer.uint32(18).string(message.orderType);
    }
    if (message.orderId !== "") {
      writer.uint32(26).string(message.orderId);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketOrderRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketOrderRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.market = reader.string();
          break;
        case 2:
          message.orderType = reader.string();
          break;
        case 3:
          message.orderId = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketOrderRequest>): QueryMarketOrderRequest {
    const message = createBaseQueryMarketOrderRequest();
    message.market = object.market ?? "";
    message.orderType = object.orderType ?? "";
    message.orderId = object.orderId ?? "";
    return message;
  },
  fromAmino(object: QueryMarketOrderRequestAmino): QueryMarketOrderRequest {
    const message = createBaseQueryMarketOrderRequest();
    if (object.market !== undefined && object.market !== null) {
      message.market = object.market;
    }
    if (object.order_type !== undefined && object.order_type !== null) {
      message.orderType = object.order_type;
    }
    if (object.order_id !== undefined && object.order_id !== null) {
      message.orderId = object.order_id;
    }
    return message;
  },
  toAmino(message: QueryMarketOrderRequest): QueryMarketOrderRequestAmino {
    const obj: any = {};
    obj.market = message.market ? message.market : undefined;
    obj.order_type = message.orderType ? message.orderType : undefined;
    obj.order_id = message.orderId ? message.orderId : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryMarketOrderRequestAminoMsg): QueryMarketOrderRequest {
    return QueryMarketOrderRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketOrderRequestProtoMsg): QueryMarketOrderRequest {
    return QueryMarketOrderRequest.decode(message.value);
  },
  toProto(message: QueryMarketOrderRequest): Uint8Array {
    return QueryMarketOrderRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketOrderRequest): QueryMarketOrderRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketOrderRequest",
      value: QueryMarketOrderRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketOrderRequest.typeUrl, QueryMarketOrderRequest);
function createBaseQueryMarketOrderResponse(): QueryMarketOrderResponse {
  return {
    order: Order.fromPartial({})
  };
}
/**
 * @name QueryMarketOrderResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryMarketOrderResponse
 */
export const QueryMarketOrderResponse = {
  typeUrl: "/bze.tradebin.QueryMarketOrderResponse",
  is(o: any): o is QueryMarketOrderResponse {
    return o && (o.$typeUrl === QueryMarketOrderResponse.typeUrl || Order.is(o.order));
  },
  isSDK(o: any): o is QueryMarketOrderResponseSDKType {
    return o && (o.$typeUrl === QueryMarketOrderResponse.typeUrl || Order.isSDK(o.order));
  },
  isAmino(o: any): o is QueryMarketOrderResponseAmino {
    return o && (o.$typeUrl === QueryMarketOrderResponse.typeUrl || Order.isAmino(o.order));
  },
  encode(message: QueryMarketOrderResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.order !== undefined) {
      Order.encode(message.order, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryMarketOrderResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryMarketOrderResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.order = Order.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryMarketOrderResponse>): QueryMarketOrderResponse {
    const message = createBaseQueryMarketOrderResponse();
    message.order = object.order !== undefined && object.order !== null ? Order.fromPartial(object.order) : undefined;
    return message;
  },
  fromAmino(object: QueryMarketOrderResponseAmino): QueryMarketOrderResponse {
    const message = createBaseQueryMarketOrderResponse();
    if (object.order !== undefined && object.order !== null) {
      message.order = Order.fromAmino(object.order);
    }
    return message;
  },
  toAmino(message: QueryMarketOrderResponse): QueryMarketOrderResponseAmino {
    const obj: any = {};
    obj.order = Order.toAmino(message.order ?? Order.fromPartial({}));
    return obj;
  },
  fromAminoMsg(object: QueryMarketOrderResponseAminoMsg): QueryMarketOrderResponse {
    return QueryMarketOrderResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryMarketOrderResponseProtoMsg): QueryMarketOrderResponse {
    return QueryMarketOrderResponse.decode(message.value);
  },
  toProto(message: QueryMarketOrderResponse): Uint8Array {
    return QueryMarketOrderResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryMarketOrderResponse): QueryMarketOrderResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryMarketOrderResponse",
      value: QueryMarketOrderResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryMarketOrderResponse.typeUrl)) {
      return;
    }
    Order.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryMarketOrderResponse.typeUrl, QueryMarketOrderResponse);
function createBaseQueryAllUserDustRequest(): QueryAllUserDustRequest {
  return {
    address: ""
  };
}
/**
 * @name QueryAllUserDustRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustRequest
 */
export const QueryAllUserDustRequest = {
  typeUrl: "/bze.tradebin.QueryAllUserDustRequest",
  is(o: any): o is QueryAllUserDustRequest {
    return o && (o.$typeUrl === QueryAllUserDustRequest.typeUrl || typeof o.address === "string");
  },
  isSDK(o: any): o is QueryAllUserDustRequestSDKType {
    return o && (o.$typeUrl === QueryAllUserDustRequest.typeUrl || typeof o.address === "string");
  },
  isAmino(o: any): o is QueryAllUserDustRequestAmino {
    return o && (o.$typeUrl === QueryAllUserDustRequest.typeUrl || typeof o.address === "string");
  },
  encode(message: QueryAllUserDustRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.address !== "") {
      writer.uint32(10).string(message.address);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAllUserDustRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAllUserDustRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.address = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAllUserDustRequest>): QueryAllUserDustRequest {
    const message = createBaseQueryAllUserDustRequest();
    message.address = object.address ?? "";
    return message;
  },
  fromAmino(object: QueryAllUserDustRequestAmino): QueryAllUserDustRequest {
    const message = createBaseQueryAllUserDustRequest();
    if (object.address !== undefined && object.address !== null) {
      message.address = object.address;
    }
    return message;
  },
  toAmino(message: QueryAllUserDustRequest): QueryAllUserDustRequestAmino {
    const obj: any = {};
    obj.address = message.address ? message.address : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAllUserDustRequestAminoMsg): QueryAllUserDustRequest {
    return QueryAllUserDustRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAllUserDustRequestProtoMsg): QueryAllUserDustRequest {
    return QueryAllUserDustRequest.decode(message.value);
  },
  toProto(message: QueryAllUserDustRequest): Uint8Array {
    return QueryAllUserDustRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryAllUserDustRequest): QueryAllUserDustRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAllUserDustRequest",
      value: QueryAllUserDustRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryAllUserDustRequest.typeUrl, QueryAllUserDustRequest);
function createBaseQueryAllUserDustResponse(): QueryAllUserDustResponse {
  return {
    list: []
  };
}
/**
 * @name QueryAllUserDustResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllUserDustResponse
 */
export const QueryAllUserDustResponse = {
  typeUrl: "/bze.tradebin.QueryAllUserDustResponse",
  is(o: any): o is QueryAllUserDustResponse {
    return o && (o.$typeUrl === QueryAllUserDustResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || UserDust.is(o.list[0])));
  },
  isSDK(o: any): o is QueryAllUserDustResponseSDKType {
    return o && (o.$typeUrl === QueryAllUserDustResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || UserDust.isSDK(o.list[0])));
  },
  isAmino(o: any): o is QueryAllUserDustResponseAmino {
    return o && (o.$typeUrl === QueryAllUserDustResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || UserDust.isAmino(o.list[0])));
  },
  encode(message: QueryAllUserDustResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.list) {
      UserDust.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAllUserDustResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAllUserDustResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.list.push(UserDust.decode(reader, reader.uint32()));
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAllUserDustResponse>): QueryAllUserDustResponse {
    const message = createBaseQueryAllUserDustResponse();
    message.list = object.list?.map(e => UserDust.fromPartial(e)) || [];
    return message;
  },
  fromAmino(object: QueryAllUserDustResponseAmino): QueryAllUserDustResponse {
    const message = createBaseQueryAllUserDustResponse();
    message.list = object.list?.map(e => UserDust.fromAmino(e)) || [];
    return message;
  },
  toAmino(message: QueryAllUserDustResponse): QueryAllUserDustResponseAmino {
    const obj: any = {};
    obj.list = message.list?.length ? message.list.map(e => e ? UserDust.toAmino(e) : undefined) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAllUserDustResponseAminoMsg): QueryAllUserDustResponse {
    return QueryAllUserDustResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAllUserDustResponseProtoMsg): QueryAllUserDustResponse {
    return QueryAllUserDustResponse.decode(message.value);
  },
  toProto(message: QueryAllUserDustResponse): Uint8Array {
    return QueryAllUserDustResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryAllUserDustResponse): QueryAllUserDustResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAllUserDustResponse",
      value: QueryAllUserDustResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryAllUserDustResponse.typeUrl)) {
      return;
    }
    UserDust.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryAllUserDustResponse.typeUrl, QueryAllUserDustResponse);
function createBaseQueryAllLiquidityPoolsRequest(): QueryAllLiquidityPoolsRequest {
  return {
    pagination: undefined
  };
}
/**
 * @name QueryAllLiquidityPoolsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsRequest
 */
export const QueryAllLiquidityPoolsRequest = {
  typeUrl: "/bze.tradebin.QueryAllLiquidityPoolsRequest",
  is(o: any): o is QueryAllLiquidityPoolsRequest {
    return o && o.$typeUrl === QueryAllLiquidityPoolsRequest.typeUrl;
  },
  isSDK(o: any): o is QueryAllLiquidityPoolsRequestSDKType {
    return o && o.$typeUrl === QueryAllLiquidityPoolsRequest.typeUrl;
  },
  isAmino(o: any): o is QueryAllLiquidityPoolsRequestAmino {
    return o && o.$typeUrl === QueryAllLiquidityPoolsRequest.typeUrl;
  },
  encode(message: QueryAllLiquidityPoolsRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.pagination !== undefined) {
      PageRequest.encode(message.pagination, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAllLiquidityPoolsRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAllLiquidityPoolsRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.pagination = PageRequest.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAllLiquidityPoolsRequest>): QueryAllLiquidityPoolsRequest {
    const message = createBaseQueryAllLiquidityPoolsRequest();
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageRequest.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryAllLiquidityPoolsRequestAmino): QueryAllLiquidityPoolsRequest {
    const message = createBaseQueryAllLiquidityPoolsRequest();
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageRequest.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryAllLiquidityPoolsRequest): QueryAllLiquidityPoolsRequestAmino {
    const obj: any = {};
    obj.pagination = message.pagination ? PageRequest.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAllLiquidityPoolsRequestAminoMsg): QueryAllLiquidityPoolsRequest {
    return QueryAllLiquidityPoolsRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAllLiquidityPoolsRequestProtoMsg): QueryAllLiquidityPoolsRequest {
    return QueryAllLiquidityPoolsRequest.decode(message.value);
  },
  toProto(message: QueryAllLiquidityPoolsRequest): Uint8Array {
    return QueryAllLiquidityPoolsRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryAllLiquidityPoolsRequest): QueryAllLiquidityPoolsRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAllLiquidityPoolsRequest",
      value: QueryAllLiquidityPoolsRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryAllLiquidityPoolsRequest.typeUrl)) {
      return;
    }
    PageRequest.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryAllLiquidityPoolsRequest.typeUrl, QueryAllLiquidityPoolsRequest);
function createBaseQueryAllLiquidityPoolsResponse(): QueryAllLiquidityPoolsResponse {
  return {
    list: [],
    pagination: undefined
  };
}
/**
 * @name QueryAllLiquidityPoolsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryAllLiquidityPoolsResponse
 */
export const QueryAllLiquidityPoolsResponse = {
  typeUrl: "/bze.tradebin.QueryAllLiquidityPoolsResponse",
  is(o: any): o is QueryAllLiquidityPoolsResponse {
    return o && (o.$typeUrl === QueryAllLiquidityPoolsResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || LiquidityPool.is(o.list[0])));
  },
  isSDK(o: any): o is QueryAllLiquidityPoolsResponseSDKType {
    return o && (o.$typeUrl === QueryAllLiquidityPoolsResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || LiquidityPool.isSDK(o.list[0])));
  },
  isAmino(o: any): o is QueryAllLiquidityPoolsResponseAmino {
    return o && (o.$typeUrl === QueryAllLiquidityPoolsResponse.typeUrl || Array.isArray(o.list) && (!o.list.length || LiquidityPool.isAmino(o.list[0])));
  },
  encode(message: QueryAllLiquidityPoolsResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.list) {
      LiquidityPool.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    if (message.pagination !== undefined) {
      PageResponse.encode(message.pagination, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryAllLiquidityPoolsResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryAllLiquidityPoolsResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.list.push(LiquidityPool.decode(reader, reader.uint32()));
          break;
        case 2:
          message.pagination = PageResponse.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryAllLiquidityPoolsResponse>): QueryAllLiquidityPoolsResponse {
    const message = createBaseQueryAllLiquidityPoolsResponse();
    message.list = object.list?.map(e => LiquidityPool.fromPartial(e)) || [];
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageResponse.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryAllLiquidityPoolsResponseAmino): QueryAllLiquidityPoolsResponse {
    const message = createBaseQueryAllLiquidityPoolsResponse();
    message.list = object.list?.map(e => LiquidityPool.fromAmino(e)) || [];
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageResponse.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryAllLiquidityPoolsResponse): QueryAllLiquidityPoolsResponseAmino {
    const obj: any = {};
    obj.list = message.list?.length ? message.list.map(e => e ? LiquidityPool.toAmino(e) : undefined) : undefined;
    obj.pagination = message.pagination ? PageResponse.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryAllLiquidityPoolsResponseAminoMsg): QueryAllLiquidityPoolsResponse {
    return QueryAllLiquidityPoolsResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryAllLiquidityPoolsResponseProtoMsg): QueryAllLiquidityPoolsResponse {
    return QueryAllLiquidityPoolsResponse.decode(message.value);
  },
  toProto(message: QueryAllLiquidityPoolsResponse): Uint8Array {
    return QueryAllLiquidityPoolsResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryAllLiquidityPoolsResponse): QueryAllLiquidityPoolsResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryAllLiquidityPoolsResponse",
      value: QueryAllLiquidityPoolsResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryAllLiquidityPoolsResponse.typeUrl)) {
      return;
    }
    LiquidityPool.registerTypeUrl();
    PageResponse.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryAllLiquidityPoolsResponse.typeUrl, QueryAllLiquidityPoolsResponse);
function createBaseQueryLiquidityPoolRequest(): QueryLiquidityPoolRequest {
  return {
    poolId: ""
  };
}
/**
 * @name QueryLiquidityPoolRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolRequest
 */
export const QueryLiquidityPoolRequest = {
  typeUrl: "/bze.tradebin.QueryLiquidityPoolRequest",
  is(o: any): o is QueryLiquidityPoolRequest {
    return o && (o.$typeUrl === QueryLiquidityPoolRequest.typeUrl || typeof o.poolId === "string");
  },
  isSDK(o: any): o is QueryLiquidityPoolRequestSDKType {
    return o && (o.$typeUrl === QueryLiquidityPoolRequest.typeUrl || typeof o.pool_id === "string");
  },
  isAmino(o: any): o is QueryLiquidityPoolRequestAmino {
    return o && (o.$typeUrl === QueryLiquidityPoolRequest.typeUrl || typeof o.pool_id === "string");
  },
  encode(message: QueryLiquidityPoolRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.poolId !== "") {
      writer.uint32(10).string(message.poolId);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryLiquidityPoolRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryLiquidityPoolRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.poolId = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryLiquidityPoolRequest>): QueryLiquidityPoolRequest {
    const message = createBaseQueryLiquidityPoolRequest();
    message.poolId = object.poolId ?? "";
    return message;
  },
  fromAmino(object: QueryLiquidityPoolRequestAmino): QueryLiquidityPoolRequest {
    const message = createBaseQueryLiquidityPoolRequest();
    if (object.pool_id !== undefined && object.pool_id !== null) {
      message.poolId = object.pool_id;
    }
    return message;
  },
  toAmino(message: QueryLiquidityPoolRequest): QueryLiquidityPoolRequestAmino {
    const obj: any = {};
    obj.pool_id = message.poolId ? message.poolId : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryLiquidityPoolRequestAminoMsg): QueryLiquidityPoolRequest {
    return QueryLiquidityPoolRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryLiquidityPoolRequestProtoMsg): QueryLiquidityPoolRequest {
    return QueryLiquidityPoolRequest.decode(message.value);
  },
  toProto(message: QueryLiquidityPoolRequest): Uint8Array {
    return QueryLiquidityPoolRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryLiquidityPoolRequest): QueryLiquidityPoolRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryLiquidityPoolRequest",
      value: QueryLiquidityPoolRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryLiquidityPoolRequest.typeUrl, QueryLiquidityPoolRequest);
function createBaseQueryLiquidityPoolResponse(): QueryLiquidityPoolResponse {
  return {
    pool: undefined
  };
}
/**
 * @name QueryLiquidityPoolResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryLiquidityPoolResponse
 */
export const QueryLiquidityPoolResponse = {
  typeUrl: "/bze.tradebin.QueryLiquidityPoolResponse",
  is(o: any): o is QueryLiquidityPoolResponse {
    return o && o.$typeUrl === QueryLiquidityPoolResponse.typeUrl;
  },
  isSDK(o: any): o is QueryLiquidityPoolResponseSDKType {
    return o && o.$typeUrl === QueryLiquidityPoolResponse.typeUrl;
  },
  isAmino(o: any): o is QueryLiquidityPoolResponseAmino {
    return o && o.$typeUrl === QueryLiquidityPoolResponse.typeUrl;
  },
  encode(message: QueryLiquidityPoolResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.pool !== undefined) {
      LiquidityPool.encode(message.pool, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryLiquidityPoolResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryLiquidityPoolResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.pool = LiquidityPool.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryLiquidityPoolResponse>): QueryLiquidityPoolResponse {
    const message = createBaseQueryLiquidityPoolResponse();
    message.pool = object.pool !== undefined && object.pool !== null ? LiquidityPool.fromPartial(object.pool) : undefined;
    return message;
  },
  fromAmino(object: QueryLiquidityPoolResponseAmino): QueryLiquidityPoolResponse {
    const message = createBaseQueryLiquidityPoolResponse();
    if (object.pool !== undefined && object.pool !== null) {
      message.pool = LiquidityPool.fromAmino(object.pool);
    }
    return message;
  },
  toAmino(message: QueryLiquidityPoolResponse): QueryLiquidityPoolResponseAmino {
    const obj: any = {};
    obj.pool = message.pool ? LiquidityPool.toAmino(message.pool) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryLiquidityPoolResponseAminoMsg): QueryLiquidityPoolResponse {
    return QueryLiquidityPoolResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryLiquidityPoolResponseProtoMsg): QueryLiquidityPoolResponse {
    return QueryLiquidityPoolResponse.decode(message.value);
  },
  toProto(message: QueryLiquidityPoolResponse): Uint8Array {
    return QueryLiquidityPoolResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryLiquidityPoolResponse): QueryLiquidityPoolResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryLiquidityPoolResponse",
      value: QueryLiquidityPoolResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryLiquidityPoolResponse.typeUrl)) {
      return;
    }
    LiquidityPool.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryLiquidityPoolResponse.typeUrl, QueryLiquidityPoolResponse);
function createBaseQueryPoolPriceAverageRequest(): QueryPoolPriceAverageRequest {
  return {
    poolId: ""
  };
}
/**
 * @name QueryPoolPriceAverageRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageRequest
 */
export const QueryPoolPriceAverageRequest = {
  typeUrl: "/bze.tradebin.QueryPoolPriceAverageRequest",
  is(o: any): o is QueryPoolPriceAverageRequest {
    return o && (o.$typeUrl === QueryPoolPriceAverageRequest.typeUrl || typeof o.poolId === "string");
  },
  isSDK(o: any): o is QueryPoolPriceAverageRequestSDKType {
    return o && (o.$typeUrl === QueryPoolPriceAverageRequest.typeUrl || typeof o.pool_id === "string");
  },
  isAmino(o: any): o is QueryPoolPriceAverageRequestAmino {
    return o && (o.$typeUrl === QueryPoolPriceAverageRequest.typeUrl || typeof o.pool_id === "string");
  },
  encode(message: QueryPoolPriceAverageRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.poolId !== "") {
      writer.uint32(10).string(message.poolId);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryPoolPriceAverageRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryPoolPriceAverageRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.poolId = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryPoolPriceAverageRequest>): QueryPoolPriceAverageRequest {
    const message = createBaseQueryPoolPriceAverageRequest();
    message.poolId = object.poolId ?? "";
    return message;
  },
  fromAmino(object: QueryPoolPriceAverageRequestAmino): QueryPoolPriceAverageRequest {
    const message = createBaseQueryPoolPriceAverageRequest();
    if (object.pool_id !== undefined && object.pool_id !== null) {
      message.poolId = object.pool_id;
    }
    return message;
  },
  toAmino(message: QueryPoolPriceAverageRequest): QueryPoolPriceAverageRequestAmino {
    const obj: any = {};
    obj.pool_id = message.poolId ? message.poolId : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryPoolPriceAverageRequestAminoMsg): QueryPoolPriceAverageRequest {
    return QueryPoolPriceAverageRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryPoolPriceAverageRequestProtoMsg): QueryPoolPriceAverageRequest {
    return QueryPoolPriceAverageRequest.decode(message.value);
  },
  toProto(message: QueryPoolPriceAverageRequest): Uint8Array {
    return QueryPoolPriceAverageRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryPoolPriceAverageRequest): QueryPoolPriceAverageRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryPoolPriceAverageRequest",
      value: QueryPoolPriceAverageRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryPoolPriceAverageRequest.typeUrl, QueryPoolPriceAverageRequest);
function createBaseQueryPoolPriceAverageResponse(): QueryPoolPriceAverageResponse {
  return {
    avgPrice: "",
    lastHeight: BigInt(0)
  };
}
/**
 * @name QueryPoolPriceAverageResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryPoolPriceAverageResponse
 */
export const QueryPoolPriceAverageResponse = {
  typeUrl: "/bze.tradebin.QueryPoolPriceAverageResponse",
  is(o: any): o is QueryPoolPriceAverageResponse {
    return o && (o.$typeUrl === QueryPoolPriceAverageResponse.typeUrl || typeof o.avgPrice === "string" && typeof o.lastHeight === "bigint");
  },
  isSDK(o: any): o is QueryPoolPriceAverageResponseSDKType {
    return o && (o.$typeUrl === QueryPoolPriceAverageResponse.typeUrl || typeof o.avg_price === "string" && typeof o.last_height === "bigint");
  },
  isAmino(o: any): o is QueryPoolPriceAverageResponseAmino {
    return o && (o.$typeUrl === QueryPoolPriceAverageResponse.typeUrl || typeof o.avg_price === "string" && typeof o.last_height === "bigint");
  },
  encode(message: QueryPoolPriceAverageResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.avgPrice !== "") {
      writer.uint32(10).string(Decimal.fromUserInput(message.avgPrice, 18).atomics);
    }
    if (message.lastHeight !== BigInt(0)) {
      writer.uint32(16).int64(message.lastHeight);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryPoolPriceAverageResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryPoolPriceAverageResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.avgPrice = Decimal.fromAtomics(reader.string(), 18).toString();
          break;
        case 2:
          message.lastHeight = reader.int64();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryPoolPriceAverageResponse>): QueryPoolPriceAverageResponse {
    const message = createBaseQueryPoolPriceAverageResponse();
    message.avgPrice = object.avgPrice ?? "";
    message.lastHeight = object.lastHeight !== undefined && object.lastHeight !== null ? BigInt(object.lastHeight.toString()) : BigInt(0);
    return message;
  },
  fromAmino(object: QueryPoolPriceAverageResponseAmino): QueryPoolPriceAverageResponse {
    const message = createBaseQueryPoolPriceAverageResponse();
    if (object.avg_price !== undefined && object.avg_price !== null) {
      message.avgPrice = Decimal.fromAtomics(object.avg_price, 18).toString();
    }
    if (object.last_height !== undefined && object.last_height !== null) {
      message.lastHeight = BigInt(object.last_height);
    }
    return message;
  },
  toAmino(message: QueryPoolPriceAverageResponse): QueryPoolPriceAverageResponseAmino {
    const obj: any = {};
    obj.avg_price = Decimal.fromUserInput(message.avgPrice || "0", 18).atomics;
    obj.last_height = message.lastHeight ? message.lastHeight.toString() : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryPoolPriceAverageResponseAminoMsg): QueryPoolPriceAverageResponse {
    return QueryPoolPriceAverageResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryPoolPriceAverageResponseProtoMsg): QueryPoolPriceAverageResponse {
    return QueryPoolPriceAverageResponse.decode(message.value);
  },
  toProto(message: QueryPoolPriceAverageResponse): Uint8Array {
    return QueryPoolPriceAverageResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryPoolPriceAverageResponse): QueryPoolPriceAverageResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryPoolPriceAverageResponse",
      value: QueryPoolPriceAverageResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryPoolPriceAverageResponse.typeUrl, QueryPoolPriceAverageResponse);
function createBaseQueryHaltedDenomsRequest(): QueryHaltedDenomsRequest {
  return {
    pagination: undefined
  };
}
/**
 * @name QueryHaltedDenomsRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsRequest
 */
export const QueryHaltedDenomsRequest = {
  typeUrl: "/bze.tradebin.QueryHaltedDenomsRequest",
  is(o: any): o is QueryHaltedDenomsRequest {
    return o && o.$typeUrl === QueryHaltedDenomsRequest.typeUrl;
  },
  isSDK(o: any): o is QueryHaltedDenomsRequestSDKType {
    return o && o.$typeUrl === QueryHaltedDenomsRequest.typeUrl;
  },
  isAmino(o: any): o is QueryHaltedDenomsRequestAmino {
    return o && o.$typeUrl === QueryHaltedDenomsRequest.typeUrl;
  },
  encode(message: QueryHaltedDenomsRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.pagination !== undefined) {
      PageRequest.encode(message.pagination, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryHaltedDenomsRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryHaltedDenomsRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.pagination = PageRequest.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryHaltedDenomsRequest>): QueryHaltedDenomsRequest {
    const message = createBaseQueryHaltedDenomsRequest();
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageRequest.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryHaltedDenomsRequestAmino): QueryHaltedDenomsRequest {
    const message = createBaseQueryHaltedDenomsRequest();
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageRequest.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryHaltedDenomsRequest): QueryHaltedDenomsRequestAmino {
    const obj: any = {};
    obj.pagination = message.pagination ? PageRequest.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryHaltedDenomsRequestAminoMsg): QueryHaltedDenomsRequest {
    return QueryHaltedDenomsRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryHaltedDenomsRequestProtoMsg): QueryHaltedDenomsRequest {
    return QueryHaltedDenomsRequest.decode(message.value);
  },
  toProto(message: QueryHaltedDenomsRequest): Uint8Array {
    return QueryHaltedDenomsRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryHaltedDenomsRequest): QueryHaltedDenomsRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryHaltedDenomsRequest",
      value: QueryHaltedDenomsRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryHaltedDenomsRequest.typeUrl)) {
      return;
    }
    PageRequest.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryHaltedDenomsRequest.typeUrl, QueryHaltedDenomsRequest);
function createBaseQueryHaltedDenomsResponse(): QueryHaltedDenomsResponse {
  return {
    denoms: [],
    pagination: undefined
  };
}
/**
 * @name QueryHaltedDenomsResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryHaltedDenomsResponse
 */
export const QueryHaltedDenomsResponse = {
  typeUrl: "/bze.tradebin.QueryHaltedDenomsResponse",
  is(o: any): o is QueryHaltedDenomsResponse {
    return o && (o.$typeUrl === QueryHaltedDenomsResponse.typeUrl || Array.isArray(o.denoms) && (!o.denoms.length || typeof o.denoms[0] === "string"));
  },
  isSDK(o: any): o is QueryHaltedDenomsResponseSDKType {
    return o && (o.$typeUrl === QueryHaltedDenomsResponse.typeUrl || Array.isArray(o.denoms) && (!o.denoms.length || typeof o.denoms[0] === "string"));
  },
  isAmino(o: any): o is QueryHaltedDenomsResponseAmino {
    return o && (o.$typeUrl === QueryHaltedDenomsResponse.typeUrl || Array.isArray(o.denoms) && (!o.denoms.length || typeof o.denoms[0] === "string"));
  },
  encode(message: QueryHaltedDenomsResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    for (const v of message.denoms) {
      writer.uint32(10).string(v!);
    }
    if (message.pagination !== undefined) {
      PageResponse.encode(message.pagination, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryHaltedDenomsResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryHaltedDenomsResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.denoms.push(reader.string());
          break;
        case 2:
          message.pagination = PageResponse.decode(reader, reader.uint32());
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryHaltedDenomsResponse>): QueryHaltedDenomsResponse {
    const message = createBaseQueryHaltedDenomsResponse();
    message.denoms = object.denoms?.map(e => e) || [];
    message.pagination = object.pagination !== undefined && object.pagination !== null ? PageResponse.fromPartial(object.pagination) : undefined;
    return message;
  },
  fromAmino(object: QueryHaltedDenomsResponseAmino): QueryHaltedDenomsResponse {
    const message = createBaseQueryHaltedDenomsResponse();
    message.denoms = object.denoms?.map(e => e) || [];
    if (object.pagination !== undefined && object.pagination !== null) {
      message.pagination = PageResponse.fromAmino(object.pagination);
    }
    return message;
  },
  toAmino(message: QueryHaltedDenomsResponse): QueryHaltedDenomsResponseAmino {
    const obj: any = {};
    obj.denoms = message.denoms?.length ? message.denoms.map(e => e) : undefined;
    obj.pagination = message.pagination ? PageResponse.toAmino(message.pagination) : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryHaltedDenomsResponseAminoMsg): QueryHaltedDenomsResponse {
    return QueryHaltedDenomsResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryHaltedDenomsResponseProtoMsg): QueryHaltedDenomsResponse {
    return QueryHaltedDenomsResponse.decode(message.value);
  },
  toProto(message: QueryHaltedDenomsResponse): Uint8Array {
    return QueryHaltedDenomsResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryHaltedDenomsResponse): QueryHaltedDenomsResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryHaltedDenomsResponse",
      value: QueryHaltedDenomsResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {
    if (!GlobalDecoderRegistry.registerExistingTypeUrl(QueryHaltedDenomsResponse.typeUrl)) {
      return;
    }
    PageResponse.registerTypeUrl();
  }
};
GlobalDecoderRegistry.registerAminoCodec(QueryHaltedDenomsResponse.typeUrl, QueryHaltedDenomsResponse);
function createBaseQueryDenomHaltedRequest(): QueryDenomHaltedRequest {
  return {
    denom: ""
  };
}
/**
 * @name QueryDenomHaltedRequest
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedRequest
 */
export const QueryDenomHaltedRequest = {
  typeUrl: "/bze.tradebin.QueryDenomHaltedRequest",
  is(o: any): o is QueryDenomHaltedRequest {
    return o && (o.$typeUrl === QueryDenomHaltedRequest.typeUrl || typeof o.denom === "string");
  },
  isSDK(o: any): o is QueryDenomHaltedRequestSDKType {
    return o && (o.$typeUrl === QueryDenomHaltedRequest.typeUrl || typeof o.denom === "string");
  },
  isAmino(o: any): o is QueryDenomHaltedRequestAmino {
    return o && (o.$typeUrl === QueryDenomHaltedRequest.typeUrl || typeof o.denom === "string");
  },
  encode(message: QueryDenomHaltedRequest, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.denom !== "") {
      writer.uint32(10).string(message.denom);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryDenomHaltedRequest {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryDenomHaltedRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.denom = reader.string();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryDenomHaltedRequest>): QueryDenomHaltedRequest {
    const message = createBaseQueryDenomHaltedRequest();
    message.denom = object.denom ?? "";
    return message;
  },
  fromAmino(object: QueryDenomHaltedRequestAmino): QueryDenomHaltedRequest {
    const message = createBaseQueryDenomHaltedRequest();
    if (object.denom !== undefined && object.denom !== null) {
      message.denom = object.denom;
    }
    return message;
  },
  toAmino(message: QueryDenomHaltedRequest): QueryDenomHaltedRequestAmino {
    const obj: any = {};
    obj.denom = message.denom ? message.denom : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryDenomHaltedRequestAminoMsg): QueryDenomHaltedRequest {
    return QueryDenomHaltedRequest.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryDenomHaltedRequestProtoMsg): QueryDenomHaltedRequest {
    return QueryDenomHaltedRequest.decode(message.value);
  },
  toProto(message: QueryDenomHaltedRequest): Uint8Array {
    return QueryDenomHaltedRequest.encode(message).finish();
  },
  toProtoMsg(message: QueryDenomHaltedRequest): QueryDenomHaltedRequestProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryDenomHaltedRequest",
      value: QueryDenomHaltedRequest.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryDenomHaltedRequest.typeUrl, QueryDenomHaltedRequest);
function createBaseQueryDenomHaltedResponse(): QueryDenomHaltedResponse {
  return {
    halted: false
  };
}
/**
 * @name QueryDenomHaltedResponse
 * @package bze.tradebin
 * @see proto type: bze.tradebin.QueryDenomHaltedResponse
 */
export const QueryDenomHaltedResponse = {
  typeUrl: "/bze.tradebin.QueryDenomHaltedResponse",
  is(o: any): o is QueryDenomHaltedResponse {
    return o && (o.$typeUrl === QueryDenomHaltedResponse.typeUrl || typeof o.halted === "boolean");
  },
  isSDK(o: any): o is QueryDenomHaltedResponseSDKType {
    return o && (o.$typeUrl === QueryDenomHaltedResponse.typeUrl || typeof o.halted === "boolean");
  },
  isAmino(o: any): o is QueryDenomHaltedResponseAmino {
    return o && (o.$typeUrl === QueryDenomHaltedResponse.typeUrl || typeof o.halted === "boolean");
  },
  encode(message: QueryDenomHaltedResponse, writer: BinaryWriter = BinaryWriter.create()): BinaryWriter {
    if (message.halted === true) {
      writer.uint32(8).bool(message.halted);
    }
    return writer;
  },
  decode(input: BinaryReader | Uint8Array, length?: number): QueryDenomHaltedResponse {
    const reader = input instanceof BinaryReader ? input : new BinaryReader(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseQueryDenomHaltedResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          message.halted = reader.bool();
          break;
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  },
  fromPartial(object: Partial<QueryDenomHaltedResponse>): QueryDenomHaltedResponse {
    const message = createBaseQueryDenomHaltedResponse();
    message.halted = object.halted ?? false;
    return message;
  },
  fromAmino(object: QueryDenomHaltedResponseAmino): QueryDenomHaltedResponse {
    const message = createBaseQueryDenomHaltedResponse();
    if (object.halted !== undefined && object.halted !== null) {
      message.halted = object.halted;
    }
    return message;
  },
  toAmino(message: QueryDenomHaltedResponse): QueryDenomHaltedResponseAmino {
    const obj: any = {};
    obj.halted = message.halted ? true : undefined;
    return obj;
  },
  fromAminoMsg(object: QueryDenomHaltedResponseAminoMsg): QueryDenomHaltedResponse {
    return QueryDenomHaltedResponse.fromAmino(object.value);
  },
  fromProtoMsg(message: QueryDenomHaltedResponseProtoMsg): QueryDenomHaltedResponse {
    return QueryDenomHaltedResponse.decode(message.value);
  },
  toProto(message: QueryDenomHaltedResponse): Uint8Array {
    return QueryDenomHaltedResponse.encode(message).finish();
  },
  toProtoMsg(message: QueryDenomHaltedResponse): QueryDenomHaltedResponseProtoMsg {
    return {
      typeUrl: "/bze.tradebin.QueryDenomHaltedResponse",
      value: QueryDenomHaltedResponse.encode(message).finish()
    };
  },
  registerTypeUrl() {}
};
GlobalDecoderRegistry.registerAminoCodec(QueryDenomHaltedResponse.typeUrl, QueryDenomHaltedResponse);