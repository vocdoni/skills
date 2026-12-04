---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.7.0: every PR is linked to the issue it closes through `addCloseIssueReferences` as well as `Closes #N`, so it shows under the issue whatever its base, and every PR or stack closes the issue it tracks (a follow-up gets its own, with no parent, even while the original is still open). An epic is wired on the host instead of in its body: one sub-issue per repository attached directly to the epic, an `epic-<slug>` label on the epic, its sub-issues and their PRs in every repository, and "blocked by" only for real dependencies.
