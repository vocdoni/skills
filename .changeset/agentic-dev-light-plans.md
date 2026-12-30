---
"@vocdoni/skills": minor
---

`agentic-dev` 0.7.0: plans no longer implement the work. A plan gives files, signatures and tests, with full code only for wire formats, cryptography and migrations, and the per-task patches are gone. Tasks are fewer and bigger and run only cheap checks; the full build and suite run once, before the gate audit. The pre-flight audit runs only for cryptography, auth, payments, voting or ballot logic, migrations or irreversible steps. Bounded work uses one short spec-and-plan document and one implementer per repo.
