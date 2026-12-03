---
"@vocdoni/skills": minor
---

Updates `vocdoni-sdk` (0.3.0) to `@vocdoni/sdk` 0.10.0 and the chain as it runs today. Removes the anonymous (ZK) voting and Census3 references and recipes and adds `references/removed-features.md`, which maps each dropped SDK feature (anonymous voting, SIKs, Census3, `RemoteSigner` against the SaaS, pre-0.9 pagination) to its replacement and links to `vocdoni-sequencer`'s route list. Documents `cspSign` resolving to `{ signature, weight }`, weighted CSP votes, CSP elections now using `OFF_CHAIN_CA_V2`, and the vote `memo`. Recommends `EnvOptions.DEV` while the STG faucet is down, and fixes the dead SaaS and docs URLs.
