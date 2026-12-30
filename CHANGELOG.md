# @vocdoni/skills

## 0.11.0

### Minor Changes

- [#130](https://github.com/vocdoni/skills/pull/130) [`cf147a2`](https://github.com/vocdoni/skills/commit/cf147a2458771360c6c4767983d371ca7a254773) Thanks [@altergui](https://github.com/altergui)! - `vocdoni-contributing` 0.11.0: docs and QA cases are part of an epic. An epic that changes what an API consumer can observe gets a developer docs sub-issue in `vocdoni/vocdoni-docs` with its own PR, and one that changes a UI adds manual QA cases in the UI's PR.

- [#134](https://github.com/vocdoni/skills/pull/134) [`214490f`](https://github.com/vocdoni/skills/commit/214490f2ca723c0eecdfacf0dea063d3d9220bc2) Thanks [@elboletaire](https://github.com/elboletaire)! - Add the `vocdoni-i18n` plugin: the translation context for Vocdoni copy (tone, form of address, glossary, what is never translated, plurals, number and quote style) for ca, de, el, es, eu, fr, hi, it, pt and pt-br, moved out of vocdoni-app so any project can use it.

## 0.10.0

### Minor Changes

- [#127](https://github.com/vocdoni/skills/pull/127) [`fc3289b`](https://github.com/vocdoni/skills/commit/fc3289b398b76cfc452049b5f07aea94736bef11) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-sdk` is now a remote plugin sourced from `vocdoni/vocdoni-sdk`, where the skill lives next to the code it documents; the copy under `plugins/` is removed and the marketplace entry carries no `version`. The ballot protocol skill moves out of it into a new local plugin, `vocdoni-ballot-protocol` 0.1.0, which `vocdoni-sdk` declares as a dependency. The skill now says how `maxValue = 0` results (budget, quadratic) are stored: one column per option holding the summed amounts, not a histogram.

### Patch Changes

- [#124](https://github.com/vocdoni/skills/pull/124) [`0c0ff04`](https://github.com/vocdoni/skills/commit/0c0ff0475e7a91a80b71bc8efd8389540e9c6463) Thanks [@elboletaire](https://github.com/elboletaire)! - Quote the descriptions of `subagent-driven-development` and `vocdoni-ballot-protocol`, which were invalid YAML, so `npx skills add` no longer skips them. The CLI reads `''` in a single-quoted description as one apostrophe.

## 0.9.0

### Minor Changes

- [#111](https://github.com/vocdoni/skills/pull/111) [`059b170`](https://github.com/vocdoni/skills/commit/059b170d92d7bde1d88acf1a28bfdc0492f603ba) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-contributing` 0.9.0: a new "Merging" rule makes the agent read a PR's commits before merging and pick the method, saying which and why: squash by default, with the PR title as a conventional-commit subject; rebase-merge, after folding fix-ups into the commits they fix, when the commits are steps worth keeping; a merge commit for a PR between long-lived branches. Subagents leave merging to the delegating session. The commands the rules name move to `commands.md`, which the hooks point to instead of injecting, so the injected body has room again.

- [#113](https://github.com/vocdoni/skills/pull/113) [`672e1df`](https://github.com/vocdoni/skills/commit/672e1df71839d94c04c5ff16a68cd5f1e375c29f) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-contributing` 0.10.0: after pushing fixes for a review, the agent re-requests a review from each reviewer whose review it addressed, unless the user asks it to hold off or the reviewer is a bot that reruns on every push. `commands.md` gains the commands: `gh pr edit N --add-reviewer`, and on GitLab the `/request_review` quick action posted as a note.

- [#119](https://github.com/vocdoni/skills/pull/119) [`b351cc7`](https://github.com/vocdoni/skills/commit/b351cc7c21bbe6ccca66791e7dd77f0c368b72c8) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-internal-oauth` is now a remote plugin sourced from `vocdoni/oauth`, where the skill lives next to the code it documents; the copy under `plugins/` is removed. The marketplace entry carries no `version` and is AGPL-3.0-only, matching that repo.

- [#120](https://github.com/vocdoni/skills/pull/120) [`70cea97`](https://github.com/vocdoni/skills/commit/70cea97c6c186dc6d7e442f7dee6a5d8712879a9) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-sequencer` is now a remote plugin: the skill moved to the private [vocdoni/vocdoni-sequencer](https://github.com/vocdoni/vocdoni-sequencer) repo, next to the code it documents, and the npx CLI fetches it from there. Installing it needs read access to that repo. Its license is now LGPL-3.0-only and it declares no version, so Claude Code follows that repo's commits.
  
  `vocdoni-sdk` 0.3.1 ships the list of removed `/v2` routes and their replacements as `references/removed-routes.md`, so integrators keep it without access to the sequencer repo. The npx CLI no longer stops on a git credential, askpass or ssh prompt when it cannot read a remote plugin: it warns, says how to get access, and skips it. A `github` source that HTTPS cannot read is retried over SSH, so a GitHub SSH key is enough.

## 0.8.0

### Minor Changes

- [#108](https://github.com/vocdoni/skills/pull/108) [`f9b1b29`](https://github.com/vocdoni/skills/commit/f9b1b29033d2f1ad140d1cf4c6d0cc75efc3d487) Thanks [@altergui](https://github.com/altergui)! - `vocdoni-contributing` 0.8.0: a new "A blocked merge" rule makes the agent read the base branch rules whole and query approvals, checks and unresolved review threads again before changing the branch of a BLOCKED PR, since `gh pr merge` does not say why; the stacking paragraphs and the issue search are trimmed so the injected rules stay under the hook's 10,000-character cap.

- [#106](https://github.com/vocdoni/skills/pull/106) [`cfb30a8`](https://github.com/vocdoni/skills/commit/cfb30a8cde056fb256d7d6cdfab8005e21b8d637) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-contributing` 0.8.0: a review puts each finding inline, as its own comment on the line it is about, instead of gathering them in the summary body or a single comment. The skill notes that `gh pr review` cannot add inline comments and points to the reviews API.

## 0.7.0

### Minor Changes

- [#97](https://github.com/vocdoni/skills/pull/97) [`dfc0e8f`](https://github.com/vocdoni/skills/commit/dfc0e8f80340376d4b63b781267d29d6833374b0) Thanks [@elboletaire](https://github.com/elboletaire)! - The agentic-dev subagent-driven-development skill now sets a thinking effort per model role, recorded on the ledger's `Effort:` line, and passes it with the model on every dispatch.

- [#102](https://github.com/vocdoni/skills/pull/102) [`c84dc69`](https://github.com/vocdoni/skills/commit/c84dc69ca21bf691261e8989d6d5137c0f92930c) Thanks [@altergui](https://github.com/altergui)! - `vocdoni-contributing` 0.7.0: every PR is linked to the issue it closes through `addCloseIssueReferences` as well as `Closes #N`, so it shows under the issue whatever its base, and every PR or stack closes the issue it tracks (a follow-up gets its own, with no parent, even while the original is still open). An epic is wired on the host instead of in its body: one sub-issue per repository attached directly to the epic, an `epic-<slug>` label on the epic, its sub-issues and their PRs in every repository, and "blocked by" only for real dependencies.

- [#100](https://github.com/vocdoni/skills/pull/100) [`ef0f5a1`](https://github.com/vocdoni/skills/commit/ef0f5a1d17217f1a91821c45e938c39d8ba284ff) Thanks [@elboletaire](https://github.com/elboletaire)! - `davinci-sdk` now comes from the davinci-sdk repository and covers `@vocdoni/davinci-sdk` 6.x: OP Mainnet, key modes, the grace window, the uploader, vote receipts and `waitForResults`. The old skill described 0.4.0, whose hosts and APIs are gone. It is a remote plugin like `vocdoni-integrator-sdk`: the npm package no longer bundles it, and `npx @vocdoni/skills@latest install --plugin davinci-sdk --force` clones it on demand and replaces the old copy (`--offline` uses the cached clone). In Claude Code, run `claude plugin marketplace update vocdoni` and `claude plugin update davinci-sdk@vocdoni`; the plugin has no version, so later updates follow the davinci-sdk repository's commits.
  
  `install --force` and `uninstall` now also replace or remove a dangling symlink, such as a `--symlink` install of a skill whose source directory is gone.

- [#78](https://github.com/vocdoni/skills/pull/78) [`6834d12`](https://github.com/vocdoni/skills/commit/6834d12838cac91d350090ae22b95bd50e73a927) Thanks [@lucasmenendez](https://github.com/lucasmenendez)! - Adds the `vocdoni-backend-review` skill to `vocdoni-go` (0.2.0): an explicitly invoked, iterative review of a Vocdoni Go backend branch. Six independent subagent reviewers (usage, design, implementation, style, testing, documentation) review the full diff against a fixed base, a planner and an implementer fix the findings, and the loop repeats until all six report clean, within an iteration budget and with a ledger in `.delivery/`.

- [#98](https://github.com/vocdoni/skills/pull/98) [`3dc0fa4`](https://github.com/vocdoni/skills/commit/3dc0fa461b07696fc0080774d2b6feb9596d4282) Thanks [@elboletaire](https://github.com/elboletaire)! - Updates `vocdoni-sdk` (0.3.0) to `@vocdoni/sdk` 0.10.0 and the chain as it runs today. Removes the anonymous (ZK) voting and Census3 references and recipes and adds `references/removed-features.md`, which maps each dropped SDK feature (anonymous voting, SIKs, Census3, `RemoteSigner` against the SaaS, pre-0.9 pagination) to its replacement and links to `vocdoni-sequencer`'s route list. Documents `cspSign` resolving to `{ signature, weight }`, weighted CSP votes, CSP elections now using `OFF_CHAIN_CA_V2`, and the vote `memo`. Recommends `EnvOptions.DEV` for testing, and fixes the dead SaaS and docs URLs.

- [#95](https://github.com/vocdoni/skills/pull/95) [`ad65a42`](https://github.com/vocdoni/skills/commit/ad65a42bc4cb170df31e46b862650977b45ebf45) Thanks [@lucasmenendez](https://github.com/lucasmenendez)! - Updates the skills to the current Vocdoni stack. Adds the `vocdoni-sequencer` plugin (0.1.0): the single-node Vochain (`voconed`) behind saas-backend that replaced the archived `vocdoni-node`, what changed for `/v2` API consumers, how to run it locally, and how it differs from the Davinci sequencer. Marks `vocdoni-sdk` (0.2.0) as legacy: `@vocdoni/sdk` is kept to maintain existing code, its anonymous (ZK) voting and Census3 parts are flagged as no longer working, and new integrations are pointed at `vocdoni-integrator-sdk`. Corrects `vocdoni-ballot-protocol` against the sequencer: `costExponent` is a plain exponent, `minValue` and `minTotalCost` are new, and plaintext ballots are rejected at submission.

### Patch Changes

- [#99](https://github.com/vocdoni/skills/pull/99) [`1a8efbb`](https://github.com/vocdoni/skills/commit/1a8efbb6e2ec0cfabf22c1b25997228c1de950b1) Thanks [@elboletaire](https://github.com/elboletaire)! - The `vocdoni-integrator-sdk` marketplace entry now declares `LGPL-3.0-or-later`, the license of the repo the skill lives in, and its blurb lists `@vocdoni/ballot` alongside the other packages.

## 0.6.0

### Minor Changes

- [#86](https://github.com/vocdoni/skills/pull/86) [`3597b04`](https://github.com/vocdoni/skills/commit/3597b041b5b5c3b90a44b0de2e54c9d744c0b748) Thanks [@p4u](https://github.com/p4u)! - agentic-dev 0.4.0 adds a `model-router` agent that resolves the four model roles (auditor, strong, standard, fast) from the models and agents available when a delivery starts, with a reason and a fallback for each, and re-routes a role when its model fails, times out or returns empty reports. `scripts/model-inventory.sh` lists gateway models, what each alias resolves to and the installed agent files, and `references/model-catalog.md` records which model families may fill which role. An npx install gets the skill, the script and the catalog; the agent is Claude Code plugin-only.

- [#81](https://github.com/vocdoni/skills/pull/81) [`a9115f9`](https://github.com/vocdoni/skills/commit/a9115f9819ed80ef2b84055ce5170fd69ebe6e2f) Thanks [@altergui](https://github.com/altergui)! - The agentic-dev subagent-driven-development skill now compares a design, and the code it builds on, against well-known implementations before proposing it.

- [#60](https://github.com/vocdoni/skills/pull/60) [`751b1cb`](https://github.com/vocdoni/skills/commit/751b1cb08d637566a7d6c184277cf1ba151781ef) Thanks [@elboletaire](https://github.com/elboletaire)! - Removes the `vocdoni-stripe` plugin and its `stripe-subscription` skill. saas-backend has retired subscription plans in favour of pay-per-process wallet billing, and with only a couple of developers touching Stripe, a shared skill is not worth maintaining. If you installed skills with `npx @vocdoni/skills`, remove the old copy with `npx @vocdoni/skills uninstall stripe-subscription`; installing never removes a skill. Claude Code users can run `claude plugin uninstall vocdoni-stripe@vocdoni`.

### Patch Changes

- [#76](https://github.com/vocdoni/skills/pull/76) [`3c95065`](https://github.com/vocdoni/skills/commit/3c95065ad5f2cb7b4fe8baa6e7e3de6e8708286d) Thanks [@elboletaire](https://github.com/elboletaire)! - vocdoni-comments 0.2.0 adds a SessionStart hook that injects the comment-writing rules into every Claude Code session, so they apply when comments are written as one step of a coding task. The README now says that plugins enabled through a repo's `.claude/settings.json` still have to be installed by each contributor. vocdoni-contributing 0.5.0 declares vocdoni-comments as a dependency, so Claude Code installs both together. Both plugins also register the hook for SubagentStart, so the rules reach subagents, which never receive a session's SessionStart context.

- [#83](https://github.com/vocdoni/skills/pull/83) [`b3e0221`](https://github.com/vocdoni/skills/commit/b3e022183c74ae1fad4b36a088591017768578a8) Thanks [@elboletaire](https://github.com/elboletaire)! - vocdoni-contributing 0.6.0 makes the agent's opening line say whether the user asked for or reviewed the post. Posts the agent makes on its own (the tracking issue it opens before a PR, review-thread replies, anything from an unattended run) now state that the user has not asked for or reviewed them.

## 0.5.3

### Patch Changes

- [#69](https://github.com/vocdoni/skills/pull/69) [`fb3c5a7`](https://github.com/vocdoni/skills/commit/fb3c5a7a8bac06eda893b8d87c75d8d57210ec04) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-contributing` 0.4.0: when the agent answers review comments on its own PR, it replies in each thread and resolves it through the API (GitHub GraphQL `resolveReviewThread`, GitLab discussions), whether it made the fix or explained why it won't.

- [#72](https://github.com/vocdoni/skills/pull/72) [`62f928e`](https://github.com/vocdoni/skills/commit/62f928ee5a67d43dd1e065bca6aff7ec50f01054) Thanks [@elboletaire](https://github.com/elboletaire)! - `bin/install.js` now exports its helpers for tests and only runs the CLI when executed directly, reads CRLF SKILL.md frontmatter, and no longer scans a plugin's subdirectories for skills when its root has no SKILL.md. New `node:test` suite (`npm test`) and PR CI cover the installer and the pi-subagent server.

- [#72](https://github.com/vocdoni/skills/pull/72) [`62f928e`](https://github.com/vocdoni/skills/commit/62f928ee5a67d43dd1e065bca6aff7ec50f01054) Thanks [@elboletaire](https://github.com/elboletaire)! - Bump transitive `hono` and `@hono/node-server` in pi-subagent's lockfile to patched versions.

## 0.5.2

### Patch Changes

- [#62](https://github.com/vocdoni/skills/pull/62) [`5fea614`](https://github.com/vocdoni/skills/commit/5fea614c1e92f84a987a1154481554b9a3bb6882) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-contributing` 0.3.0: the `contributing` skill now covers epics that take several PRs. The agent stacks them, each PR targeting the one before it, and manages the stack with `gh stack`, so a fully reviewed stack is merged in one operation instead of squashing each PR and rebasing the rest.

## 0.5.1

### Patch Changes

- [#56](https://github.com/vocdoni/skills/pull/56) [`42183a7`](https://github.com/vocdoni/skills/commit/42183a7833098cb03cbca3a51a309b1c770f4689) Thanks [@p4u](https://github.com/p4u)! - `agentic-dev`: the auditor model's default is now Fable 5.2 (was 5.1) in the model table, the resolution example and the sample ledger `Models:` line. The Agent tool value stays `fable`.

- [#59](https://github.com/vocdoni/skills/pull/59) [`3c42351`](https://github.com/vocdoni/skills/commit/3c42351fbbbcf3a8ae4a16d2a7dd7284b8d2588a) Thanks [@elboletaire](https://github.com/elboletaire)! - `vocdoni-contributing` 0.2.0: the `contributing` skill now ties every change to an issue. The agent looks for an existing issue first, opens one if none fits, and links the PR to it with `Closes #N` or `Refs #N`.

## 0.5.0

### Minor Changes

- [#53](https://github.com/vocdoni/skills/pull/53) [`10316e7`](https://github.com/vocdoni/skills/commit/10316e7117c27f9c8520b6d0f68907b25898c324) Thanks [@p4u](https://github.com/p4u)! - New `manifests/vocdoni-internal.toml`, the Vocdoni team's claudio plugin manifest (format 1): claudio v0.7.0 fetches it from claude.vocdoni.net and installs the 17 plugins it lists (every plugin of this marketplace plus firecrawl, context7, remember, cloudflare, railway, playwright and folio), configures the vocdoni-kb, jina and hackmd MCP servers, defines the worker, fast-worker, reviewer, planner-verifier, web-scout, academic-scout and ui-tester subagents, and injects the team instructions (light path versus agentic-dev delivery path, how to use the subagents).

### Patch Changes

- [#54](https://github.com/vocdoni/skills/pull/54) [`abad17e`](https://github.com/vocdoni/skills/commit/abad17e0cb6e87f557db37282791e907150010be) Thanks [@p4u](https://github.com/p4u)! - `agentic-dev`: the SessionStart hook and the skill description now ask for the subagent-driven-development skill only for long work (many steps, several modules or repos, more than one session) or work touching a critical component (auth, secrets, payments, voting or ballot logic, cryptography, migrations, wire formats, deployments), plus the explicit triggers (spec, plan, audit, ledger, a `.delivery/` folder). Everything else, including multi-file changes in one module, takes the light path. This matches the Vocdoni team policy in the `vocdoni-internal` claudio manifest.

## 0.4.0

### Minor Changes

- [#49](https://github.com/vocdoni/skills/pull/49) [`d309023`](https://github.com/vocdoni/skills/commit/d309023e026d3eb52a726b096ebbb7791908dbbd) Thanks [@elboletaire](https://github.com/elboletaire)! - New plugin `vocdoni-contributing` (`npx @vocdoni/skills install --plugin contributing`): its `contributing` skill sets the rules for what the agent posts on GitHub or GitLab (PR and MR descriptions, issues, reviews and commits), and its SessionStart hook injects the same rules into every Claude Code session by reading the skill's SKILL.md.

## 0.3.0

### Minor Changes

- [#46](https://github.com/vocdoni/skills/pull/46) [`bb4537e`](https://github.com/vocdoni/skills/commit/bb4537e070f4833baa5e00a4408737aa3fd5717e) Thanks [@elboletaire](https://github.com/elboletaire)! - New plugin `vocdoni-comments` (`npx @vocdoni/skills install --plugin comments`): its `comments` skill keeps code comments to 1-3 lines that carry the why, and trims existing ones, on a branch or across a whole project, without losing anything only the comment said.

### Patch Changes

- [#48](https://github.com/vocdoni/skills/pull/48) [`15777ee`](https://github.com/vocdoni/skills/commit/15777ee0899ec1d2137be2a7d9fe02b3f1465a60) Thanks [@elboletaire](https://github.com/elboletaire)! - pi-subagent 0.2.2 bundles zod 4 (fixing a memory-exhaustion advisory that has no zod 3 patch) and fast-uri 3.1.9 in its server. Tool inputs now cap `tools` at the seven built-in tools and `files` at 1000 entries. Under zod 4, validation error messages are reworded, integer inputs above 2^53-1 are rejected, and the advertised tool schemas no longer claim `additionalProperties: false`, which was never enforced since unknown keys are still stripped. Dev and transitive dependencies vitest, body-parser, ip-address, qs and @hono/node-server (1.x to 2.x) are also updated; none of them is part of the bundled server.

## 0.2.0

### Minor Changes

- [#36](https://github.com/vocdoni/skills/pull/36) [`cc670d3`](https://github.com/vocdoni/skills/commit/cc670d3447a9d73e112c66b1ac20a88b81a3d8c3) Thanks [@altergui](https://github.com/altergui)! - The agentic-dev subagent-driven-development skill now keeps the plan drafter's validated code as per-task patches. The drafter commits once per task in a scratch git checkout of the base commit and exports each commit as `.delivery/<topic>/patches/task-<N>.patch`. Implementers apply patches with `git am -3` before adapting, so the drafter's validated code reaches production without re-transcription.

- [#40](https://github.com/vocdoni/skills/pull/40) [`f4c35d4`](https://github.com/vocdoni/skills/commit/f4c35d4ba763e7a11e847064edbcdc150448e9cb) Thanks [@p4u](https://github.com/p4u)! - New plugin `vocdoni-ui-style` (`npx @vocdoni/skills install --plugin ui-style`): builds UIs with Vocdoni's look and feel in its two visual modes, editorial (vocdoni.io) and product (vocdoni-app, with white-label support). It ships design tokens for Tailwind v4 + shadcn/ui, Chakra UI v3 and plain CSS, React components, logos, reference screenshots, runnable HTML examples, worked React recipes, step-by-step UX flows for voting and vote building, copy rules, and a brand style checker.

### Patch Changes

- [#39](https://github.com/vocdoni/skills/pull/39) [`1443132`](https://github.com/vocdoni/skills/commit/1443132c7ac9dfb2209d3fc9e7183fda3edbfb1e) Thanks [@p4u](https://github.com/p4u)! - pi-subagent 0.2.1 bundles MCP SDK 1.32 in its server: task lookups and task message queues are scoped to the session that owns them, and tool inputs get an element-count limit. Dependencies hono (security fixes) and vite are also updated; neither is part of the bundled server.

## 0.1.1

### Patch Changes

- [#32](https://github.com/vocdoni/skills/pull/32) [`929f4df`](https://github.com/vocdoni/skills/commit/929f4df64b3ff57aac711e68f842313484f2c2b4) Thanks [@elboletaire](https://github.com/elboletaire)! - Release automation now runs on Changesets: PRs that change what ships add a changeset, and a version PR publishes to npm with a changelog. No shipped files change in this release.
