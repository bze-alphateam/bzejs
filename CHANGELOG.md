# Changelog

## v4.1.0

Amino JSON signing (`SIGN_MODE_LEGACY_AMINO_JSON`, used by Ledger and by amino-only wallets) now produces exactly the sign doc the chain verifies, for every message type of **BZE v8.3.0**. The protobuf files did not change. A minor release because some generated names and types change (see Behaviour changes).

### Behaviour changes

- **795 `aminoType` strings changed.** Every type without an `amino.name` now uses its type URL, as the chain names any packed message (a plain `google.protobuf.Any` field can carry any type). Among the messages: `MsgResetCircuitBreaker`, gov v1 `MsgCancelProposal`, the IBC core / transfer / interchain-accounts / wasm-client messages, the circuit and protocolpool messages, feegrant `MsgPruneAllowances`, bank `Input`, `TransferAuthorization`, `CommunityPoolSpendProposal`, ... (for example `cosmos-sdk/MsgResetCircuitBreaker` is now `/cosmos.circuit.v1.MsgResetCircuitBreaker`). `MsgWithdrawValidatorCommission` is now `cosmos-sdk/MsgWithdrawValCommission`. The other ~740 are non-message types (IBC light-client states and headers, params, store and query types, ...): `cosmos-sdk/ClientState`, shared by the tendermint and solomachine light clients, is now `/ibc.lightclients.tendermint.v1.ClientState` etc. Code that compares or maps these strings must use the new values.
- **Four `Params` types changed (TypeScript break).** `bze.tokenfactory.MsgUpdateParams.params`, `ibc.applications.transfer.v1.MsgUpdateParams.params`, `ibc.core.connection.v1.MsgUpdateParams.params` and `QueryConnectionParamsResponse.params` now have their own module's `Params` type; before, telescope gave them the `Params` of another imported package, so these messages could not be encoded or decoded correctly.
- **Every generated type registers at import.** Importing a module adds its types to a new amino codec table (`GlobalDecoderRegistry.getAminoCodec(typeUrl)`, `registerAminoCodec`); the main decoder registry is unchanged (`Any` at load, more after `registerTypeUrl()`), so `decode()` still leaves nested messages packed.
- **A packed message whose type is not loaded now throws** in `toAmino` / `toAminoMsg` (`No amino codec for the packed message <typeUrl>`) instead of being written as raw bytes, which the chain would reject. A type is loaded when its module is imported: amino-converting a message that carries a packed type from a module the app never imported now throws, e.g. `MsgCreateClient` imported through its subpath without importing the tendermint light client (`ibc/lightclients/tendermint/v1/tendermint`). Importing the package root loads every type.
- **Four amino field names changed (TypeScript break).** Fields with an `amino.field_name` use it in the amino type, `toAmino`, `fromAmino` and `isAmino`, as the chain does: `BaseAccountAmino.pub_key` is now `public_key`, `LegacyAminoPubKeyAmino.public_keys` is now `pubkeys`, gov v1beta1 `VoteAmino.proposal_id` is now `id`, `DelegatorStartingInfoAmino.height` is now `creation_height`.
- **Single `google.protobuf.Any` fields** (IBC `MsgCreateClient.client_state` / `consensus_state`, `MsgUpdateClient.client_message`, `BaseAccount.pub_key`, solomachine public keys, ...) are written as packed amino messages (`{ type, value }`: the amino name, or the type URL without one, and the packed type's amino JSON) instead of the raw type URL and bytes, and `fromAmino` reads that form back.
- **Public keys use the chain's amino form (TypeScript break).** Types with `amino.message_encoding` are written by its rule: secp256k1 / ed25519 `PubKey` and `PrivKey` (`key_field`) as the base64 of the key, so a packed key is `{"type":"tendermint/PubKeySecp256k1","value":"<base64>"}` (their `PubKeyAmino` / `PrivKeyAmino` are now type aliases, `type PubKeyAmino = string | null`, no longer interfaces with a `key` field; an empty key is written as `null`, as the chain does, and `fromAmino` of `null` or `""` gives an empty key); the multisig `LegacyAminoPubKey` (`threshold_string`) as `{ pubkeys: [...], threshold: "<n>" }` (`threshold` is now a string, `pubkeys` always present).
- **`fromAmino` of nested values:** nested messages come back packed (`{ typeUrl, value }`), interface implementations (authorizations, allowances, proposal content) decoded with their `$typeUrl`, whether or not `registerTypeUrl()` was called. Both shapes encode directly and through `fromPartial`.

### Fixes

- **Decimals:** `LegacyDec` fields with the `cosmos.Dec` scalar (rates, fees, quorums, price drifts, `DecCoin.amount`, staking commission rates) are written with 18 decimals (`"0.010000000000000000"`) instead of their raw integer form; an unset one is `"0.000000000000000000"`. `LegacyDec` fields without the scalar keep the raw integer form, and `fromAmino` now reads it back into the decimal string.
- **Omitted and zero values** follow the chain: an empty list is left out (or written as `null` / `[]` when the field has `amino.dont_omitempty` / `legacy_coins`), a non-nullable sub-message is always written (`{}` when empty), a non-nullable `Int` is `"0"` when unset, and zero scalars are left out unless the field has `amino.dont_omitempty`.
- **`MsgTransfer.timeout_height`** is always written, as `{}` when unset; the zero revision fields of an IBC `Height` are left out.
- **Nested messages** (`MsgExec.msgs`, the DAO's `MsgAdminExecute` / `MsgSubmitProposal`, gov v1 `MsgSubmitProposal.messages`) are converted through their own codecs when passed packed (`{ typeUrl, value }`, the form `decode()` returns); before, they were written as raw bytes or failed.

### Known gap

- `StakeAuthorization.allow_list` / `deny_list` (a oneof) keep telescope's flat amino form; the chain wraps a oneof member as `{"Validators":{"type":"cosmos-sdk/StakeAuthorization/AllowList","value":{...}}}`. No chain fixture covers it yet, so amino-signing a `MsgGrant` with a `StakeAuthorization` is not supported.
- `ModuleAccount` (`amino.message_encoding = "module_account"`) keeps telescope's amino form; an account is never part of a transaction.

### Changes

- New helper `legacyDecToAmino` in `@bze/bzejs/helpers`.
- New amino conformance test (`npm test`, own CI workflow) that checks every message type against sign docs generated by the chain, with and without `registerTypeUrl()`: the amino JSON, the sign doc, the sign doc an offline amino signer receives from the interchainjs amino signer, the round trip to the chain's protobuf bytes, and that every bze message has a case. `npm run fixtures:amino -- <chain-ref>` refreshes the fixtures from the chain repo.

## v4.0.1

Protobuf files updated for the `bze.dao` top-up record changes in **BZE v8.3.0**. Only the DAO module changed, and nothing was removed or renamed.

### DAO module (`bze.dao`)

When a staker adds to their stake while a proposal is in voting, the chain now records the amount staked before the top-up, so that proposal counts only the earlier amount.

- New message `MsgCleanupTopUpRecords` (response `MsgCleanupTopUpRecordsResponse`): deletes, in batches, the records of one source and address that no proposal in voting reads anymore. Anyone can send it.
- New query `TopUpRecords` (`QueryTopUpRecordsRequest` / `QueryTopUpRecordsResponse`, LCD `/bze/dao/top_up_records`): lists the records of a source, optionally for one address.
- New store type `TopUpRecord`
- New genesis field `GenesisState.top_up_records`
- New event `EventTopUpRecordsCleaned`

## v4.0.0

Protobuf files compatible with **BZE v8.3.0**. This is a breaking change release: modules the chain removed are gone, some tradebin fields were renamed, and the cosmos-sdk and ibc-go protos now follow the versions the chain runs (cosmos-sdk v0.53.8, ibc-go v10.7.0).

### Breaking Changes

- **Removed `cosmos.group`** (`cosmos/group/v1` and its module config). The chain no longer runs `x/group` or `x/nft` and rejects their messages.
- **TradeBin: order queue removed.** `QueueMessage` and the genesis field `queue_message_list` are gone. `OrderCreateMessageEvent` and `OrderCancelMessageEvent` are removed.
- **TradeBin: renamed v2 params.** `orderBookExtraGasWindow` → `priceLevelOwnersWindow`, `orderBookQueueExtraGas` → `priceLevelExtraGas`, `orderBookPerBlockMessages` → `maxFillsPerOrder`; `orderBookQueueMessageScanExtraGas` (field 12) is removed.
- **TradeBin: order events.** `message_id` is replaced by `order_id` on the order events.
- **IBC transfer:** `MsgTransfer.use_aliasing` is gone (not part of ibc-go v10.7.0).
- **Rate limiting:** ibc-go's `ibc.applications.rate_limiting.v1` package is replaced by `ratelimit.v1`, the ibc-apps rate-limiting module the chain runs. ibc-go's `packet_forward_middleware` protos are removed too.
- cosmos-sdk protos are pinned to v0.53.8 (they previously followed `release/v0.50.x`), and ibc-go protos to v10.7.0. cosmos-sdk v0.53.8 ships no `cosmos.orm` protos, so the generated `cosmos/orm` module config and query types are removed.

### New Features

#### DAO module (`bze.dao`)
- New module: messages `MsgCreateDao`, `MsgAdminExecute`, `MsgNominateAdmin`, `MsgAcceptAdminNomination`, `MsgWithdrawAdminNomination`, `MsgSubmitProposal`, `MsgVote`, `MsgCancelProposal`, `MsgSettleProposal`, `MsgCleanupProposal`, `MsgUpdateDaoConfig`, `MsgUpdateMetadata`, `MsgUpdateElectorate`, `MsgUpdateMembers`, `MsgUpdateParams`
- Queries: `Params`, `Dao`, `DaoByAddress`, `DaoController`, `Proposal`, `Ballot`, `VotingPower`, `JoinRecord`, `Daos`, `DaosByAdmin`, `Proposals`, `Ballots`

#### Guardian module (`bze.guardian.v1`)
- New module: messages `MsgTightenRateLimit`, `MsgBlockDenom`, `MsgUnblockDenom`, `MsgDisableMessages`, `MsgHaltTradingDenoms`, `MsgHaltChain`, `MsgPauseAutomation`, `MsgResumeAutomation`, `MsgCloseChannel`, `MsgReopenChannel`, `MsgUpdateParams`
- Queries: `Params`, `BlockedDenoms`, `AutomationPaused`, `ClosedChannels`

#### Rate limiting (`ratelimit.v1`)
- Governance messages `MsgAddRateLimit`, `MsgUpdateRateLimit`, `MsgRemoveRateLimit`, `MsgResetRateLimit`
- Queries (LCD under `/Stride-Labs/ibc-rate-limiting/ratelimit/`): `AllRateLimits`, `RateLimit`, `RateLimitsByChainId`, `RateLimitsByChannelOrClientId`, `AllBlacklistedDenoms`, `AllWhitelistedAddresses`

#### TokenFactory module
- New file `bze/tokenfactory/denom_config.proto` (`DenomConfig`: `community_pool`, `transfer_fee`, `gas_surcharge`); query `DenomConfig`; `GenesisDenom.denom_config`
- `DenomAuthority.mintable`
- New messages: `MsgSetDenomConfig`, `MsgDisableMinting`, `MsgSetDenomAdmin` (governance)
- New events: `DenomConfigChangeEvent`, `DenomMintingDisabledEvent`

#### TradeBin module
- New governance message `MsgUpdatePools` (`PoolUpdate`); new event `PoolFeesUpdatedEvent`
- New query `PoolPriceAverage` and store type `PoolPriceAverage`
- New events `OrderAmendedEvent`, `OrderMessageRefundedEvent`
- `AggregatedOrder.owners`
- New v2 params `poolPriceHalfLifeBlocks`, `feeMaxPriceDrift`, `moduleMaxPriceDrift`

#### Burner module
- New params `ibc_move_max_reserve_ratio`, `ibc_move_cooldown_blocks`; store type `IbcMoveLock` and genesis field `ibc_move_locks`

#### Rewards module
- New event `TradingRewardStartEvent`; `TradingRewardDistributionEvent.unpaid_burnt`

#### TxFeeCollector module
- New events `CommunityPoolFeePaidEvent`, `GasSurchargePaidEvent`

### Dependencies

- `axios` 1.14.0 → 1.21.1. `@cosmology/lcd` still pins its own axios, so apps should override axios themselves (see the README).

## v3.2.0

Protobuf files compatible with **BZE v8.2.0**. Additive release: no existing type or field changed meaning, so v3.1.0 consumers upgrade without code changes.

### New Features

#### Rewards module: Denom Rewards
- New messages: `MsgCreateDenomReward`, `MsgCreateDenomRewardSchedule`, `MsgUpdateDenomRewardSchedule`, `MsgDistributeDenomRewards`, `MsgJoinDenomReward`, `MsgClaimDenomRewards`, `MsgExitDenomReward`
- New message: `MsgDeleteStakingReward` (delete a finished, emptied staking reward)
- New queries: `DenomReward`, `DenomRewardAll`, `DenomRewardPrizes`, `DenomRewardSchedules`, `DenomRewardParticipant`, `DenomRewardParticipations`. Over REST the denom is passed as the `denom` query parameter
- New store types: `DenomReward`, `DenomRewardPrize`, `DenomRewardParticipant`, `DenomRewardParticipantIndex`, `DenomRewardSchedule` (+ genesis lists, fields 17-21)
- New params: `createDenomRewardFee`, `createDenomRewardPrizeFee`, `addDenomRewardScheduleFee`, `maxPrizeDenomsPerDr`, `extraGasForDenomExit`, `denomRewardLock`, `denomRewardMinStake`
- New events: `DenomRewardCreateEvent`, `DenomRewardJoinEvent`, `DenomRewardExitEvent`, `DenomRewardClaimEvent`, `DenomRewardPrizeCreateEvent`, `DenomRewardScheduleCreateEvent`, `DenomRewardScheduleUpdateEvent`, `DenomRewardScheduleFinishEvent`, `DenomRewardDistributionEvent`

#### TokenFactory module: denom branding
- New file `bze/tokenfactory/denom_branding.proto` (`DenomBranding`, `DenomBrandingRecord`, `BrandingColors`)
- New message: `MsgSetDenomBranding`; new queries: `DenomBranding`, `AllDenomBranding`; new event: `DenomBrandingChangeEvent`; genesis field `denom_brandings`

#### TradeBin module: halted denoms
- New governance messages: `MsgHaltDenoms`, `MsgUnhaltDenoms`; new queries: `HaltedDenoms`, `DenomHalted`; new events: `DenomHaltedEvent`, `DenomUnhaltedEvent`; genesis field `halted_denoms`
- Order events (`OrderCreateMessageEvent`, `OrderCancelMessageEvent`, `OrderExecutedEvent`, `OrderCanceledEvent`, `OrderSavedEvent`) carry a new `message_id` field

#### TxFeeCollector module
- New param `BlockedIbcInbound` (list of `BlockedIbcTransfer{channel_id, base_denom}`)
- New file `bze/txfeecollector/events.proto` with `BlockedIbcInboundEvent`

## v3.0.0

Protobuf files compatible with **BZE v8.1.0**. This is a breaking change release.

### Breaking Changes

#### TradeBin: Params migrated to v2 package (`bze.tradebin.v2`)
- `genesis.proto`, `query.proto`, and `tx.proto` now import `bze/tradebin/v2/params.proto` instead of `bze/tradebin/params.proto`
- The `Params` type in genesis, query response, and tx messages changed from `Params` to `bze.tradebin.v2.Params`
- **v2 Params** migrates fee fields (`createMarketFee`, `marketMakerFee`, `marketTakerFee`) from `string` to `cosmos.base.v1beta1.Coin` type
- New file: `bze/tradebin/v2/params.proto` (package `bze.tradebin.v2`, go_package `bze/x/tradebin/v2types`)

#### TxFeeCollector: Params now has fields
- `Params` was previously empty; now contains:
  - `ValidatorMinGasFee` (`cosmos.base.v1beta1.DecCoin`) - minimum gas fee for validators
  - `MaxBalanceIterations` (`uint64`) - max balance iterations

### New Features

#### Burner module
- New messages: `PeriodicBurnQueue` and `RaffleCleanupQueue` in `burned_coins.proto`
- Genesis state extended with `periodic_burn_queue` (field 7) and `raffle_cleanup_queue` (field 8)
- New RPC: `MoveIbcLockedCoins` with `MsgMoveIbcLockedCoins` / `MsgMoveIbcLockedCoinsResponse` in `tx.proto`

#### Rewards module
- New messages in `store.proto`: `UnlockParticipantsQueue`, `StakingRewardsDistributionQueue`, `TradingRewardExpirationQueue`
- Genesis state extended with `unlock_participants_queue` (field 14), `staking_rewards_distribution_queue` (field 15), `trading_reward_expiration_queue` (field 16)
- New param: `extraGasForExitStake` (`uint64`) in `params.proto`

#### TradeBin module
- New params (fields 7-12 in `params.proto`): `orderBookExtraGasWindow`, `orderBookQueueExtraGas`, `fillOrdersExtraGas`, `minNativeLiquidityForModuleSwap`, `orderBookPerBlockMessages`, `orderBookQueueMessageScanExtraGas`
- Genesis state extended with `liquidity_pools` (field 9)
