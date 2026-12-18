---
"@vocdoni/skills": minor
---

`vocdoni-contributing` 0.9.0: after pushing fixes for a review, the agent re-requests a review from each reviewer it addressed (`gh pr edit N --add-reviewer <login>`, or GitLab's `/request_review` quick action posted as a note), unless the user asks it to hold off or the reviewer is a bot that reruns on every push.
