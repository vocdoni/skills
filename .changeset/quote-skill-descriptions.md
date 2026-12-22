---
"@vocdoni/skills": patch
---

Quote the descriptions of `subagent-driven-development`, `vocdoni-ballot-protocol` and `vocdoni-sdk`, which were invalid YAML, so `npx skills add` no longer skips them. The CLI reads `''` in a single-quoted description as one apostrophe.
