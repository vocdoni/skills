---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.10.0: after pushing fixes for a review, the agent re-requests a review from each reviewer whose review it addressed, unless the user asks it to hold off or the reviewer is a bot that reruns on every push. `commands.md` gains the commands: `gh pr edit N --add-reviewer`, and on GitLab the `/request_review` quick action posted as a note.
