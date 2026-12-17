---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.8.0: a new "A blocked merge" rule makes the agent read the base branch rules whole and query approvals, checks and unresolved review threads again before changing the branch of a BLOCKED PR, since `gh pr merge` does not say why; the stacking paragraphs and the issue search are trimmed so the injected rules stay under the hook's 10,000-character cap.
