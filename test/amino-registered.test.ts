// The conformance suites after registerTypeUrl() of every message, which the interchainjs tx
// helpers (buildTx) call for the messages they sign: it adds the interface implementations
// (authorizations, allowances, proposal content) to the main decoder registry.
import { cases, codecOf } from './conformance';
import { conformanceSuites } from './conformance';

for (const typeUrl of new Set(cases.map((c) => c.type_url))) codecOf(typeUrl).registerTypeUrl?.();

conformanceSuites('after registerTypeUrl()');
