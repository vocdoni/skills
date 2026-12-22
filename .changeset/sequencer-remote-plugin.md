---
"@vocdoni/skills": minor
---

`vocdoni-sequencer` is now a remote plugin: the skill moved to the private [vocdoni/vocdoni-sequencer](https://github.com/vocdoni/vocdoni-sequencer) repo, next to the code it documents, and the npx CLI fetches it from there. Installing it needs read access to that repo. Its license is now LGPL-3.0-only and it declares no version, so Claude Code follows that repo's commits.

`vocdoni-sdk` 0.3.1 ships the list of removed `/v2` routes and their replacements as `references/removed-routes.md`, so integrators keep it without access to the sequencer repo. The npx CLI no longer stops on a git credential, askpass or ssh prompt when it cannot read a remote plugin: it warns, says how to get access, and skips it. A `github` source that HTTPS cannot read is retried over SSH, so a GitHub SSH key is enough.
