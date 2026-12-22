---
"@vocdoni/skills": minor
---

`vocdoni-sdk` is now a remote plugin sourced from `vocdoni/vocdoni-sdk`, where the skill lives next to the code it documents; the copy under `plugins/` is removed and the marketplace entry carries no `version`. The ballot protocol skill moves out of it into a new local plugin, `vocdoni-ballot-protocol` 0.1.0, which `vocdoni-sdk` declares as a dependency. The skill now says how `maxValue = 0` results (budget, quadratic) are stored: one column per option holding the summed amounts, not a histogram.
