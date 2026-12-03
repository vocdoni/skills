---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.7.0: every PR is linked to the issue it closes through `addCloseIssueReferences` as well as `Closes #N`, so it shows under the issue whatever its base, and one PR closes one issue. An epic is wired on the host instead of in its body: one sub-issue per piece attached directly to the epic, an `epic-<slug>` label on the epic, its sub-issues and their PRs in every repository, and "blocked by" only for real dependencies.
