---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.7.0: one PR closes one issue, and an epic is wired on the host instead of in its body: one sub-issue per piece attached directly to the epic, every PR closing its own sub-issue (linked through `addCloseIssueReferences` when it is stacked or targets another branch), an `epic-<slug>` label on the epic, its sub-issues and their PRs in every repository, and "blocked by" only for real dependencies.
