# `references/removed-features.md` — SDK features the chain or the SaaS dropped

Companion to the [[vocdoni-sdk]] skill. Use this when old `@vocdoni/sdk` code calls something the chain or the SaaS dropped.

The chain is now [[vocdoni-sequencer]]. A removed route answers HTTP 410 with API code 4067 and the message `endpoint removed: <METHOD> <path>: <reason>`. The full route list lives in [[vocdoni-sequencer]]'s `references/removed-routes.md`; do not copy it here.

## What breaks and what to use instead

| SDK API | What happens now | Do instead |
| --- | --- | --- |
| `electionType: { anonymous: true }` with `createElection` | The census publish to `POST /censuses/zkweighted` returns 410. A pre-published anonymous census is rejected with `anonymous process not supported`. | Drop the flag. For voter privacy use a `CspCensus` with blind signatures (`references/csp.md`; this is what the Vocdoni SaaS calls anonymous voting), add `secretUntilTheEnd` to hide ballots until the end, or use [[davinci-sdk]] for ZK voting. |
| `AnonymousVote`, `client.fetchCircuits()` / `setCircuits()`, `anonymousService.fetchAccountSIK()` / `hasRegisteredSIK()` / `fetchZKProof()`, `CensusType.ANONYMOUS` | They call `/chain/info/circuit` or `/siks/*`, which answer 410. `submitVote` on an anonymous election fails the same way. | Delete the code paths. Use the CSP flow in `references/csp.md`. |
| `createAccount({ sik, password })`, `AccountData.sik`, `Election.from({ temporarySecretIdentity })` | No-ops. The chain ignores `tx.SIK`, the account JSON has no `sik` field, and `tempSIKs` is never read. `createAccount()` still spends one extra wallet signature and a Poseidon hash on the SIK. | Pass `createAccount({ sik: false })` to skip the signature. Remove the other options. |
| `VocdoniCensus3Client`, `TokenCensus`, `StrategyCensus` | Census3 is shut down. Token census origins are rejected: `census origin <X> not supported for new process` on creation, `census origin not compatible` on votes. | Snapshot the holders yourself (indexer, explorer or RPC) and build a `WeightedCensus` with the balances as `bigint` weights. |
| `RemoteSigner` against the Vocdoni SaaS | `/auth/login` and `/auth/refresh` still work, but saas-backend removed `/transactions` and `/transactions/message` in October 2026, so signing fails. | Sign with a local `Wallet`. Or move to [[vocdoni-integrator-sdk]], which talks to the SaaS API. `RemoteSigner` works only against a self-hosted service that implements the five routes it calls (`/auth/login`, `/auth/refresh`, `/auth/addresses`, `/transactions`, `/transactions/message`). |
| `@vocdoni/sdk` 0.8.3 and older on paginated or count calls (`/accounts/page/…`, `/elections/{id}/votes/count`, …) | 410 with code 4067. | Upgrade to `@vocdoni/sdk` 0.10.0. |
| `EnvOptions.STG` with `createAccount()` and no `faucetPackage` | The STG faucet (`api-stg.faucet.vocdoni.net`) fails the TLS handshake (checked 2026-12-03). | Use `EnvOptions.DEV`, or pass a `faucetPackage` signed by a funded account. |
| CSP elections created with `@vocdoni/sdk` 0.10.0 against `vocdoni/blind-csp` | 0.10.0 publishes CSP censuses as `OFF_CHAIN_CA_V2`, which is verified with a different salt. Votes fail signature verification, because `blind-csp` still signs with the legacy salt. | Update the CSP to the V2 salt (see `references/csp.md`), or pin `@vocdoni/sdk` below 0.10.0. Legacy `OFF_CHAIN_CA` still works with a deprecation warning, and the chain plans to reject it. |
