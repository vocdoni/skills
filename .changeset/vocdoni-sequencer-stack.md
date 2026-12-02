---
"@vocdoni/skills": minor
---

Updates the skills to the current Vocdoni stack. Adds the `vocdoni-sequencer` plugin (0.1.0): the single-node Vochain (`voconed`) behind saas-backend that replaced the archived `vocdoni-node`, what changed for `/v2` API consumers, how to run it locally, and how it differs from the Davinci sequencer. Marks `vocdoni-sdk` (0.2.0) as legacy: `@vocdoni/sdk` is kept to maintain existing code, its anonymous (ZK) voting and Census3 parts are flagged as no longer working, and new integrations are pointed at `vocdoni-integrator-sdk`. Corrects `vocdoni-ballot-protocol` against the sequencer: `costExponent` is a plain exponent, `minValue` and `minTotalCost` are new, and plaintext ballots are rejected at submission. `davinci-sdk` (0.1.1) now says its sequencer is not the Vochain one.
