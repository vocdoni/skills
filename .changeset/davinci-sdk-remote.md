---
"@vocdoni/skills": minor
---

`davinci-sdk` now comes from the davinci-sdk repository and covers `@vocdoni/davinci-sdk` 6.x: OP Mainnet, key modes, the grace window, the uploader, vote receipts and `waitForResults`. The old skill described 0.4.0, whose hosts and APIs are gone. It is a remote plugin like `vocdoni-integrator-sdk`: the npm package no longer bundles it, and `npx @vocdoni/skills@latest install --plugin davinci-sdk --force` clones it on demand and replaces the old copy (`--offline` uses the cached clone). In Claude Code, run `claude plugin marketplace update vocdoni` and `claude plugin update davinci-sdk@vocdoni`; the plugin has no version, so later updates follow the davinci-sdk repository's commits.

`install --force` and `uninstall` now also replace or remove a dangling symlink, such as a `--symlink` install of a skill whose source directory is gone.
