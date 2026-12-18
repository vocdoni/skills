---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.9.0: a new "Merging" rule makes the agent squash-merge PRs unless the repository forbids it, so each PR lands as one commit titled by the PR (written as a conventional commit, passed as the subject), a PR promoting one long-lived branch into another takes a merge commit, commits on the branch stay out of the history, and a change that needs several commits in the history is split into a stack; subagents leave merging to the delegating session; a stack merges with `gh stack merge --squash`; other sections are tightened so the injected rules stay under the hook's 10,000-character cap.
