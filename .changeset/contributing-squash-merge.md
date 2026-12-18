---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.9.0: a new "Merging" rule makes the agent read a PR's commits before merging and pick the method, saying which and why: squash by default, with the PR title as a conventional-commit subject; rebase-merge, after folding fix-ups into the commits they fix, when the commits are steps worth keeping; a merge commit for a PR between long-lived branches. Subagents leave merging to the delegating session. The commands the rules name move to `commands.md`, which the hooks point to instead of injecting, so the injected body has room again.
