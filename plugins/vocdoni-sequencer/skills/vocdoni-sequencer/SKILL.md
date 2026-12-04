---
name: vocdoni-sequencer
description: Use this skill when calling, running or debugging the Vochain node behind the Vocdoni SaaS API - vocdoni-sequencer, its voconed binary and the ghcr.io/vocdoni/vocdoni-sequencer image - which replaced the archived vocdoni-node (go.vocdoni.io/dvote) and its vocone. Triggers on voconed, vocdoni-sequencer, vochain-sequencer, vocone, the Vochain /v2 API, vocdoni-node, go.vocdoni.io/dvote apiclient calls from saas-backend, VOCONED_* environment variables, `voconed migrate`, Postgres errors at node startup, HTTP 410 "endpoint removed" (code 4067), "anonymous process not supported", "census origin ... not supported for new process", "invalid vote:" rejections at submission, minValue/minTotalCost/costExponent election errors, funded accounts and faucet packages, and running a local Vochain for integration tests. Covers what changed for /v2 consumers and how to run it. It is NOT about Davinci: davinci-node, the Davinci "sequencer" and @vocdoni/davinci-sdk are a different protocol.
---

# vocdoni-sequencer (voconed)

**Rule: before acting on "the sequencer", check which one is meant.** `vocdoni/vocdoni-sequencer`
is the minimal single-node Vochain: the `voconed` binary serving the `/v2` API that the archived
`vocdoni/vocdoni-node` served. It has nothing to do with Davinci.

| Name in the task | What it is | Go here |
| --- | --- | --- |
| voconed, vocone, Vochain, `/v2` API, saas-backend's chain | `vocdoni/vocdoni-sequencer` (formerly `vochain-sequencer`; GitHub redirects the old name) | this skill |
| vocdoni-node, `go.vocdoni.io/dvote` node | archived predecessor; its API contract lives on in voconed | this skill |
| davinci-node, Davinci "sequencer", zk ballots, `@vocdoni/davinci-sdk` | Davinci protocol node, whose own repo calls it "the sequencer" | [[davinci-sdk]] |

Why it matters: the names collide. An agent told to "use the vocdoni sequencer" once ended up on
davinci-node. If the task mentions `voconed`, `/v2`, saas-backend or `@vocdoni/sdk`, it is this
repo.

Who talks to it: saas-backend through `go.vocdoni.io/dvote`'s `apiclient`, the legacy
[[vocdoni-sdk]] over `/v2`, and explorers. The [[vocdoni-integrator-sdk]] does not: it talks to
saas-backend's API only, although its integration stack runs voconed behind saas-backend.

Contributing to the sequencer itself (CI commands, gofumpt, downstream `/integration` pinning) is
covered by the repo's own `AGENTS.md`; read that instead.

## What changed for a /v2 consumer

The API keeps vocdoni-node's contract: same routes, fields and error JSON
(`{"error":"...","code":N}`). The differences:

**1. Removed routes answer 410, not 404.** 35 vocdoni-node routes stay registered and return HTTP
410, code 4067, with the reason in the message:

```json
{"error":"endpoint removed: GET /elections/page/{page}: use GET /elections?page={page}","code":4067}
```

Most are `/page/{page}` and `/count` paths replaced by `?page=` query parameters and
`pagination.totalItems` or a count field. The full table is in
[references/removed-routes.md](references/removed-routes.md). Fix the caller; do not retry.

**2. No anonymous (ZK) voting.** `GET /chain/info/circuit` and `/siks/*` return 410. A new
election with `envelopeType.anonymous` is rejected with `anonymous process not supported`.

**3. Only four census origins.** New elections accept `OFF_CHAIN_TREE`,
`OFF_CHAIN_TREE_WEIGHTED`, `OFF_CHAIN_CA` and `OFF_CHAIN_CA_V2` (CSP). Any other origin, token
censuses included, fails with `census origin <X> not supported for new process`; a vote on one
fails with `census origin not compatible`. Census3 is down (its host answers 404 everywhere), so
`VocdoniCensus3Client` and token censuses are dead code.

**4. No IPFS.** The IPFS census routes are gone; censuses move with the admin-only
`GET /censuses/export` and `POST /censuses/import`. Election and account metadata keep the
vocdoni-node routes and CIDs, but the node stores the documents in Postgres instead of IPFS.

**5. No faucet, and most of the wallet API is gone.** `GET /open/claim/{to}`,
`GET /wallet/bootstrap`, `POST /wallet/election` and `GET /wallet/transfer/{dstAddress}/{amount}`
return 410. `POST /wallet/add/{privateKey}` still works (200 with `{token, address}` and
deprecation headers), because `@vocdoni/sdk` calls it before creating a census; census creation is
not broken. Tokens come from accounts funded at genesis, which sign faucet packages
(`vochain.GenerateFaucetPackage`) for the accounts they fund. saas-backend does this for every
organization it creates.

**6. Plaintext ballots are validated at submission.** In an election without encrypted votes, a
ballot the tally would skip is now rejected when sent, and the error message carries
`invalid vote: <rule>` (or `cannot decode vote package: ...`). vocdoni-node accepted it and
silently dropped it at the tally. Encrypted (`secretUntilTheEnd`) ballots cannot be decoded at
submission and are still only checked at the tally. A client that relied on bad ballots
"succeeding" now gets an error; fix the ballot, not the check.

**7. Ballot minimums exist on chain.** `ProcessVoteOptions` gained `minValue` and `minTotalCost`
(0 means no minimum), shown in `tallyMode` by `GET /elections/{id}`. Election creation rejects:

```
minValue 2 greater than maxValue 1
minTotalCost 20 greater than maxTotalCost 10
costExponent 10000 greater than 8          # only when minTotalCost > 0
```

`costExponent` is the plain integer power in `sum(v^costExponent)`. The cap of 8 applies only
with `minTotalCost > 0`, so old SDKs' inert default of 10000 still works on elections without a
minimum. A plaintext ballot below a minimum is rejected at submission (`invalid vote: min value
underflow 0`, `invalid vote: min total cost underflow: 1`); an encrypted one is accepted and then
skipped at the tally: only the tally's Info log counts it as skipped (the reason is debug-only),
and no error reaches the voter or the API.
See [[vocdoni-ballot-protocol]] for the full ballot model.

**8. Vote resends are decided by the vote record.** Resending the signed vote that currently
counts returns 200 and the vote ID; resending one a later vote superseded is rejected with
`superseded by a later vote`. The ID excludes the signature, so re-encoding it changes nothing.

## Running it locally

voconed keeps all state (chain, block store, mempool, indexer) in Postgres. There is no data
directory. Three things are required: `VOCONED_PG_DSN`, a schema migrated by `voconed migrate`,
and `VOCONED_KEYMANAGER` (required on the default `candidate` role).

```yaml
services:
  postgres:
    image: postgres:17-alpine
    environment: { POSTGRES_PASSWORD: vocone, POSTGRES_DB: voconed }
    healthcheck: { test: ["CMD", "pg_isready", "-U", "postgres"], interval: 2s, retries: 30 }

  voconed-migrate:          # one-shot and idempotent
    image: ghcr.io/vocdoni/vocdoni-sequencer:main
    command: ["migrate"]
    environment:
      VOCONED_PG_DSN: postgres://postgres:vocone@postgres:5432/voconed?sslmode=disable
    depends_on: { postgres: { condition: service_healthy } }

  voconed:
    image: ghcr.io/vocdoni/vocdoni-sequencer:main
    environment:
      VOCONED_PG_DSN: postgres://postgres:vocone@postgres:5432/voconed?sslmode=disable
      VOCONED_KEYMANAGER: "<64 hex chars, any test key>"
      VOCONED_LISTENHOST: 0.0.0.0     # default 127.0.0.1 is unreachable from other containers
      VOCONED_CHAIN_ID: dev
      VOCONED_CHAIN_BLOCKPERIOD: 1
      VOCONED_CHAIN_FUNDEDACCOUNTS: "0x<address of your backend key>:100000000"
      VOCONED_CHAIN_TXCOSTS: 2
      VOCONED_CHAIN_SETTXCOSTS: "true"
    depends_on: { voconed-migrate: { condition: service_completed_successfully } }
    healthcheck: { test: ["CMD", "curl", "-sf", "http://localhost:9090/v2/chain/info"], interval: 3s, retries: 120 }
```

Point the client at `http://voconed:9090/v2` (saas-backend: `VOCDONI_VOCDONIAPI`).

Environment variable names are `VOCONED_` plus the flag name upper-cased, dots as underscores:
`--pg.dsn` is `VOCONED_PG_DSN`, `--chain.fundedAccounts` is `VOCONED_CHAIN_FUNDEDACCOUNTS`.
`voconed --help` lists every flag. Defaults: `--listenPort 9090`, `--urlPath /v2`,
`--chain.id vocone`.

Pitfalls:

- **Old flat names are ignored.** `VOCONED_DSN`, `VOCONED_PORT`, `VOCONED_LISTEN`,
  `VOCONED_BLOCKPERIOD`, `VOCONED_FUNDEDACCOUNTS`, `VOCONED_CHAINID` and similar no longer match a
  flag. The node logs `unknown setting VOCONED_DSN ignored` and then fails for lack of a DSN. Some
  compose files still carry them; rename to the dotted form.
- **Schema out of date:** the node refuses to start with `... run voconed migrate`. Run the
  migrate service again after pulling a new image.
- **Funded accounts apply only when the chain is created.** Changing them on an existing chain is
  ignored with a warning. Reset by dropping the Postgres database or volume, not a run directory.
- **`:main` moves on every push to the sequencer's `main`.** Pin `:<sha8>` or `:vX.Y.Z` when a
  test needs a fixed node; `:stage` and `:lts` follow those branches.
- voconed serves plain HTTP. In any shared deployment keep it on loopback behind a TLS proxy and
  never publish port 9090 to the Internet.

## Environments

The repo's API docs (`api/docs/descriptions/api.md`) list the public `/v2` endpoints:

| Environment | URL |
| --- | --- |
| Production | `https://api.vocdoni.io/v2` |
| Staging | `https://api-stg.vocdoni.net/v2` |
| Development | `https://api-dev.vocdoni.net/v2` |

DEV, STG and LTS (production) all run voconed. `GET /v2/chain/info` returns the live chain ID;
read it rather than hardcoding one, since chains are bumped.

## Related skills

- [[vocdoni-ballot-protocol]]: the ballot and results model this node enforces at submission and tally.
- [[vocdoni-sdk]]: the legacy TypeScript client of this `/v2` API.
- [[vocdoni-integrator-sdk]]: talks to saas-backend, never to the chain directly.
- [[davinci-sdk]]: the Davinci protocol and its own, unrelated, "sequencer".
