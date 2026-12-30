# Vocdoni Skills

Curated [Agent Skills][skills-docs] from [Vocdoni][vocdoni], packaged as a **Claude Code plugin marketplace** and also installable via `npx` for any client that reads a skills directory (Cursor, Cline, Zed, …) or via the **Claude API**.

```sh
# Claude Code — add the marketplace, then install what you want
claude plugin marketplace add vocdoni/skills

# Building on Vocdoni? These are for you:
claude plugin install vocdoni-integrator-sdk@vocdoni
claude plugin install davinci-sdk@vocdoni
claude plugin install vocdoni-ballot-protocol@vocdoni   # how the Vochain encodes ballots and results
claude plugin install vocdoni-sdk@vocdoni          # legacy: only to maintain existing @vocdoni/sdk code

# Internal tooling we use at Vocdoni:
claude plugin install vocdoni-go@vocdoni
claude plugin install vocdoni-sequencer@vocdoni
claude plugin install vocdoni-internal-oauth@vocdoni
claude plugin install vocdoni-ui-style@vocdoni
claude plugin install vocdoni-i18n@vocdoni
claude plugin install agentic-dev@vocdoni
claude plugin install vocdoni-comments@vocdoni
claude plugin install vocdoni-contributing@vocdoni
claude plugin install pi-subagent@vocdoni   # MCP server + agents — needs Pi (see its README)

# Or grab everything in one shot (skill plugins only; pi-subagent is Claude Code-only)
npx @vocdoni/skills install

# Later, to upgrade (see "Upgrade" below)
claude plugin marketplace update vocdoni
claude plugin update agentic-dev@vocdoni   # repeat per installed plugin
```

---

## Skills for integrators

SDK references for anyone building voting on Vocdoni — clients, partners, and third-party developers.

### 🧩 `vocdoni-integrator-sdk` — Vocdoni Integrator SDK

| Skill            | What it covers                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| `vocdoni-integrator-sdk` | The [Integrator SDK][integrator-sdk] packages — `@vocdoni/api-client`, `@vocdoni/api-voting`, `@vocdoni/react-providers`, `@vocdoni/react-components`, `@vocdoni/ballot`: CSP auth flow, vote relay, ballot building, and React integration, with runnable recipes. It talks to the Vocdoni SaaS API (saas-backend), never to the chain directly. |

This is a **remote plugin**: the skill lives in the [vocdoni-integrator-sdk repo][integrator-sdk] and is cloned (or pulled) on demand by the npx CLI — pass `--offline` to skip fetching and use the cached clone.

### 🔐 `davinci-sdk` — Vocdoni Davinci (zk voting) SDK

| Skill         | What it covers                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| `davinci-sdk` | The [`@vocdoni/davinci-sdk`][davinci-sdk] 6.x facade on OP Mainnet: setup and `init()`, creating processes, key modes and the grace window, censuses and the uploader, voting and vote statuses, receipts, results, ballot modes and multi-node failover, with type-checked recipes. |

This is a **remote plugin**: the skill lives in the [davinci-sdk repo][davinci-sdk] and is cloned (or pulled) on demand by the npx CLI — pass `--offline` to skip fetching and use the cached clone.

### 🧮 `vocdoni-ballot-protocol` — ballots and results on the Vochain

| Skill                      | What it covers                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `vocdoni-ballot-protocol`  | The ballot and results data model the chain enforces: ballot encoding, results matrix, parameter semantics, which rules are checked at submission and which at tally. Applies to `@vocdoni/sdk` vote types and to the Integrator SDK's `ballotProtocol` alike. |

The protocol has no repository of its own and both Vochain SDKs build on it, so its skill lives here, in its own plugin.

### 🗳️ `vocdoni-sdk` — legacy Vochain SDK

**Legacy.** [`@vocdoni/sdk`][sdk] is the client of the Vochain `/v2` API, which `vocdoni-sequencer` now serves in place of the archived `vocdoni-node`. Install it only to maintain existing `@vocdoni/sdk` code; new integrations use `vocdoni-integrator-sdk` above.

| Skill                      | What it covers                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `vocdoni-sdk`              | [`@vocdoni/sdk`][sdk] 0.10.0 reference — client, accounts, census, election variants, CSP (including weighted CSP votes) and vote memos — plus runnable recipes, and what to use instead of the anonymous voting, Census3 and remote-signer features the chain and the SaaS no longer support. |

This is a **remote plugin**: the skill lives in the [vocdoni-sdk repo][sdk], next to the code it documents, and is cloned (or pulled) on demand by the npx CLI — pass `--offline` to skip fetching and use the cached clone. It declares `vocdoni-ballot-protocol` as a dependency, so Claude Code installs both together. An npx install does not follow dependencies.

Building the voting UI itself? [`vocdoni-ui-style`](#-vocdoni-ui-style--vocdoni-look-and-feel) (listed under the team skills) carries the product look of the Vocdoni app, including the white-label accent for an organization's own color.

---

## Skills for the Vocdoni team

Tooling we use internally for our own development workflow. Nothing stops you from installing these, but they target how *we* work rather than the Vocdoni platform.

### 🐹 `vocdoni-go` — Go engineering

| Skill                | What it covers                                                            |
| -------------------- | ------------------------------------------------------------------------- |
| `go-best-practices`  | Rob Pike's *Go Proverbs* — idiomatic & architectural defaults.            |
| `go-code-quality`    | Production checklist: domain types, error contracts, context, goroutines. |
| `go-modern`          | Version-aware modern Go syntax. Reads `go.mod` to pick the right target.  |
| `vocdoni-backend-review` | Invoked with `/vocdoni-go:vocdoni-backend-review [base-ref]`: six independent reviewers (usage, design, implementation, style, testing, docs) review the branch, a planner and an implementer fix what they find, and the loop repeats until all six are clean. Needs `agentic-dev`, `vocdoni-comments` and `vocdoni-contributing`. |

### ⛓️ `vocdoni-sequencer` — the Vochain today

| Skill               | What it covers |
| ------------------- | -------------- |
| `vocdoni-sequencer` | `vocdoni-sequencer` (`voconed`), the single-node Vochain behind saas-backend that replaced `vocdoni-node`: what changed for consumers of the `/v2` API (removed routes, no anonymous voting or Census3, ballots validated at submission), running it locally with Postgres, and why it has nothing to do with the Davinci sequencer. |

This is a **remote plugin** in a **private** repo: the skill lives in [vocdoni/vocdoni-sequencer][sequencer], so installing it needs read access to that repo and a stored git credential, either an HTTPS one (`gh auth login && gh auth setup-git`) or a GitHub SSH key.

- **Claude Code:** `claude plugin install` from a shell tries SSH and falls back to HTTPS. `/plugin` inside a session does not fall back, so without an SSH key start Claude Code with `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1`.
- **npx CLI:** clones (or pulls) it on demand, over HTTPS first and then SSH, and never prompts: without access it warns and skips the plugin. Pass `--offline` to skip fetching and use the cached clone.

### 🔑 `vocdoni-internal-oauth` — staff sign-in for internal tools

| Skill                    | What it covers |
| ------------------------ | -------------- |
| `vocdoni-internal-oauth` | Add Google sign-in for `@vocdoni.org` accounts to an existing internal web tool through the central OpenID Connect provider at `oauth.vocdoni.org`: register the tool as a client in [vocdoni/oauth][oauth], wire the Go kit (`vocauth`) or the Node/TypeScript kit (`@vocdoni/oauth`, Express and Fetch-API frameworks), use any OIDC library or oauth2-proxy for other stacks, develop locally against the dev provider, migrate away from a shared password, rotate cookie keys and troubleshoot. |

This is a **remote plugin**: the skill lives in the [oauth repo][oauth], next to the code it documents, and is cloned (or pulled) on demand by the npx CLI — pass `--offline` to skip fetching and use the cached clone.

### 🎨 `vocdoni-ui-style` — Vocdoni look and feel

| Skill              | What it covers |
| ------------------ | -------------- |
| `vocdoni-ui-style` | Build UIs that look and behave like Vocdoni's products, in its two visual modes: **editorial** (vocdoni.io: cream surfaces, warm ink, Fraunces serif headings, green accent, yellow eyebrow dot) for marketing, landing and docs pages, and **product** (vocdoni-app: white, Inter at light weights, monochrome or white-label accent) for dashboards, voting pages and admin tools. Ships tokens for Tailwind v4 + shadcn/ui, Chakra UI v3 and plain CSS, React components, logo files, reference screenshots, runnable HTML examples (landing, voting flow, dashboard, sign-in, vote builder, transactional email), worked React recipes, step-by-step UX flows for voting, vote building and onboarding, specs for docs sites and result PDFs, copy rules, and a brand style checker (`scripts/check-style.mjs`). |

### 🌐 `vocdoni-i18n` — translation context per language

| Skill          | What it covers |
| -------------- | -------------- |
| `vocdoni-i18n` | What a translation of Vocdoni copy says and how it reads, in any project (the Vocdoni app, SDK components, websites, emails, docs). One reference per language, read on demand, for Catalan, German, Greek, Spanish, Basque, French, Hindi, Italian, Portuguese and Brazilian Portuguese: target variant and form of address, the glossary of voting terms (census, voter, anonymous vs private vote vs ballot secrecy, wallet), grammar and spelling notes, plural categories, number formats and quotation marks. The rules every language shares sit in the skill itself: what is never translated (placeholders, tags, product names), how place and brand names are handled, how a project's own glossary takes precedence, and what to do for a language with no reference yet. How a project extracts keys, where its locale files live and which checks it runs stay with that project. |

### 🧭 `agentic-dev` — subagent-driven development with independent audits

| Skill                  | What it covers |
| ---------------------- | -------------- |
| `subagent-driven-development` | How the main session runs any multi-step change that will be merged: size the work (spike / bounded / architectural), write and audit a spec, write a light plan (pre-flight audited only when the work is risky), dispatch one subagent per task with a strict prompt contract, review every diff, build and test the final branch, run a whole-branch gate audit, then merge and release only on the owner's OK. An auditor model, the strongest one available, is the independent auditor and consultant; a ledger in `.delivery/` survives context compaction. The skill names model roles rather than models: `references/models.md` maps them to today's defaults, moves to newer versions as they ship, and picks a model with similar strengths when a default is unavailable. Ships audit and dispatch prompts, spec and plan templates, and `init-workspace.sh` / `task-brief.sh`. |

The plugin also installs a **SessionStart hook** so the model loads the skill on its own for feature, refactor, protocol, migration, multi-repo, deploy and benchmark work, and resumes any unfinished `.delivery/` ledger in the current repo. The hook is Claude Code-only; an npx install gets the skill, which still triggers from its description.

A **`model-router` agent** resolves the skill's four model roles from what can be dispatched right now (gateway models, alias targets and agent files, listed by `scripts/model-inventory.sh`), classifies each model with `references/model-catalog.md`, and gives every role a fallback. The router is a Claude Code plugin agent; an npx install gets the skill, the scripts and the catalog but not the agent, and resolves the roles by hand.

### 💬 `vocdoni-comments` — code comments

| Skill      | What it covers |
| ---------- | -------------- |
| `comments` | How to write code comments (doc, inline, JSDoc): 1-3 lines per block that say the why or a constraint the code can't show, without restating code, narrating history or repeating documented flows, and with claims that match the code. `trim.md` shortens existing comments, either the blocks a branch added (`/comments trim`) or every long block in a project or folder (`/comments trim project [path]`; a plugin install namespaces them as `/vocdoni-comments:comments trim`), keeping anything only the comment said and reporting where each dropped piece lives. |

The plugin also installs **SessionStart and SubagentStart hooks** that inject the `comments` body into every Claude Code session and into each subagent it starts, except read-only ones (`Explore`, `Plan`, `claude-code-guide`, `statusline-setup`) and forks, which already carry the session's copy. Subagents do not receive a session's SessionStart context, so without the second hook a delegated worker never sees the rules. The rules hold when comments are written as one step of a coding task and the skill's description never matches. The hook reads `skills/comments/SKILL.md` directly, so the skill is the only place to edit. `trim.md` still loads with the skill. The hook is Claude Code-only; an npx install gets the skill, which still triggers from its description.

### 📝 `vocdoni-contributing` — what the agent posts on the git host

| Skill          | What it covers |
| -------------- | -------------- |
| `contributing` | The rules for everything the agent writes on GitHub or GitLab: an opening line naming the model and the user it acts for, no `Co-authored-by` trailer, every PR linked to an issue (found, or opened before the PR) through the API as well as `Closes #N`, a PR or stack closing the issue it tracks (and any others it resolves), follow-ups with their own issue and no parent, an issue's PRs stacked on each other with `gh stack` and merged in one go, an epic wired as one sub-issue per repository, with a docs sub-issue when it changes the API and QA cases when it changes a UI, `epic-<slug>` labels on its issues and PRs and blocked-by links only for real dependencies, every merge requirement (base branch rules, approvals, checks, unresolved review threads) checked before acting on a BLOCKED PR, a merge method picked from each PR's commits (squash under a conventional-commit title by default, rebase-merge with fix-ups folded when the commits are steps worth keeping, a merge commit between long-lived branches), length limits and structure for PR/MR descriptions and issues, findings of about three sentences in reviews (nits marked "Nit:"), review threads it addresses answered and resolved, review re-requested from each reviewer once the fixes are pushed, and reviews posted as reviews marked "Approve" or "Request changes", with each finding as an inline comment on its line rather than gathered in one comment. |

The plugin also installs **SessionStart and SubagentStart hooks** that inject the same `contributing` body into every Claude Code session and into each subagent it starts, except read-only ones (`Explore`, `Plan`, `claude-code-guide`, `statusline-setup`) and forks, which already carry the session's copy. A subagent is told to leave the tracking issue, the PR, their wiring and merging to the session that delegated to it. Subagents do not receive a session's SessionStart context, so without the second hook a delegated worker never sees the rules. The rules hold even when a PR is one step of a larger task and the skill's description never matches. The hook reads `skills/contributing/SKILL.md` directly, so the skill is the only place to edit. The commands the rules name (GraphQL calls, `gh stack`, merge commands) live in `skills/contributing/commands.md`, which the hook does not inject; it gives its installed path, to read when one is needed. The hook is Claude Code-only; an npx install gets the skill, which still triggers from its description.

The plugin declares `vocdoni-comments` as a dependency: installing `vocdoni-contributing` in Claude Code also installs and enables `vocdoni-comments` at the same scope, and `vocdoni-comments` cannot be disabled while `vocdoni-contributing` is enabled. Updating from a version before 0.5.0 installs it too (Claude Code 2.1.319 or later), but does not re-enable a `vocdoni-comments` you had disabled: `vocdoni-contributing` then fails to load until you run `claude plugin enable vocdoni-comments@vocdoni`, or `claude plugin install vocdoni-comments@vocdoni` if the update could not fetch it. An npx install does not follow dependencies.

### 🤖 `pi-subagent` — delegate to Pi subagents

Delegate work to **named [Pi][pi] subagents** — reusable personas, each with its own model and tools (including MCP tools) — and to bounded one-off coding tasks. Unlike the skill plugins above, this one bundles a local **MCP server** that launches Pi (`pi --mode rpc`), isolates code edits in a detached **git worktree**, and hands back a summary plus a diff to review. Changes are never applied automatically.

From Claude: *"use pi-agent **web-scout** to research Vocdoni"* → a sourced summary produced by Pi.

| Provides | What it is |
| -------------------------------------------------- | ------------------------------------------------------------------------ |
| `pi_run_agent`, `pi_list_agents`                   | Run / list named `.md` subagents (persona + model + tools, incl. MCP).   |
| `pi_run_task`, `pi_get_status`, `pi_get_result`, … | Bounded coding tasks with worktree isolation and reviewable diffs.       |

Requires [Pi][pi] (and, for MCP-backed agents, the [`pi-mcp-adapter`](https://github.com/nicobailon/pi-mcp-adapter)). **See the [`pi-subagent` README](./plugins/claude-pi-subagent/plugins/pi-subagent/README.md)** for setup, creating and configuring subagents, real examples, and the full tool reference.

More plugins (`vocdoni-typescript`, `vocdoni-solidity`, …) will land under `plugins/` over time.

---

## Install

### Claude Code

```sh
# Add this repo as a marketplace
claude plugin marketplace add vocdoni/skills

# Install all current plugins
claude plugin install vocdoni-integrator-sdk@vocdoni
claude plugin install davinci-sdk@vocdoni
claude plugin install vocdoni-ballot-protocol@vocdoni
claude plugin install vocdoni-sdk@vocdoni   # legacy
claude plugin install vocdoni-go@vocdoni
claude plugin install vocdoni-sequencer@vocdoni
claude plugin install vocdoni-internal-oauth@vocdoni
claude plugin install vocdoni-ui-style@vocdoni
claude plugin install vocdoni-i18n@vocdoni
claude plugin install agentic-dev@vocdoni
claude plugin install vocdoni-comments@vocdoni
claude plugin install vocdoni-contributing@vocdoni
claude plugin install pi-subagent@vocdoni   # see plugins/claude-pi-subagent/plugins/pi-subagent/README.md
```

Iterating locally? Point the marketplace at a checkout instead:

```sh
claude plugin marketplace add /path/to/skills
```

To have a repo's contributors use the plugins, commit this as the repo's `.claude/settings.json`. Once a contributor trusts the folder, Claude Code registers the marketplace and marks these plugins as enabled, but it does not download them:

```json
{
  "extraKnownMarketplaces": {
    "vocdoni": { "source": { "source": "github", "repo": "vocdoni/skills" } }
  },
  "enabledPlugins": {
    "vocdoni-comments@vocdoni": true,
    "vocdoni-contributing@vocdoni": true
  }
}
```

Each contributor still installs them once per clone:

```sh
claude plugin install vocdoni-comments@vocdoni --scope project
claude plugin install vocdoni-contributing@vocdoni --scope project
```

Use `--scope user` instead to cover every project on the machine. Until a plugin is installed it does not load at session start, so neither its skill nor its hook is there: `/reload-plugins` loads it for the current session only, and the `/plugin` **Errors** tab can list it as enabled but not installed.

### npx (any client that reads a skills directory)

Installs into `~/.claude/skills/` by default (where Claude Code looks at user scope).

```sh
# All plugins at once
npx @vocdoni/skills install

# A whole plugin (short form: 'go' → 'vocdoni-go', 'sdk' → 'vocdoni-sdk')
npx @vocdoni/skills install --plugin go
npx @vocdoni/skills install --plugin sdk                # remote plugin, cloned on demand; does not bring vocdoni-ballot-protocol
npx @vocdoni/skills install --plugin ballot-protocol    # 'ballot-protocol' → 'vocdoni-ballot-protocol'
npx @vocdoni/skills install --plugin integrator-sdk   # remote plugin, cloned on demand
npx @vocdoni/skills install --plugin davinci-sdk      # remote plugin, cloned on demand; full name (no vocdoni- prefix)
npx @vocdoni/skills install --plugin agentic-dev        # skill only; the SessionStart hook is Claude Code plugin-only
npx @vocdoni/skills install --plugin ui-style           # 'ui-style' → 'vocdoni-ui-style'
npx @vocdoni/skills install --plugin i18n               # 'i18n' → 'vocdoni-i18n'
npx @vocdoni/skills install --plugin comments           # 'comments' → 'vocdoni-comments'; skill only, the hooks are Claude Code plugin-only
npx @vocdoni/skills install --plugin contributing       # 'contributing' → 'vocdoni-contributing'; skill only, the hooks are Claude Code plugin-only

# A single skill, looked up across plugins
npx @vocdoni/skills install go-modern

# Project-local, as a symlink for live updates while authoring
npx @vocdoni/skills install --plugin go --dest ./.claude/skills --symlink
```

Other commands: `list`, `uninstall`, plus `--force`, `--dry-run`. Full help:

```sh
npx @vocdoni/skills --help
```

### Manual / Claude API

Skills are plain directories at `plugins/<plugin>/skills/<skill>/`.

- **Manual**: copy or symlink into `~/.claude/skills/` (user) or `<project>/.claude/skills/` (project), or whatever your client reads.
- **Claude API**: upload `SKILL.md` and its supporting files via the [Skills API][skills-api].

---

## Upgrade

### Claude Code

Third-party marketplaces such as this one do not auto-update by default, so installed plugins stay at the version you installed until you upgrade them:

```sh
# Refresh the marketplace listing
claude plugin marketplace update vocdoni

# Update each plugin you installed
claude plugin update vocdoni-sdk@vocdoni
claude plugin update vocdoni-ballot-protocol@vocdoni
claude plugin update davinci-sdk@vocdoni
claude plugin update vocdoni-integrator-sdk@vocdoni
claude plugin update vocdoni-go@vocdoni
claude plugin update vocdoni-sequencer@vocdoni
claude plugin update vocdoni-internal-oauth@vocdoni
claude plugin update vocdoni-ui-style@vocdoni
claude plugin update vocdoni-i18n@vocdoni
claude plugin update agentic-dev@vocdoni
claude plugin update vocdoni-comments@vocdoni
claude plugin update vocdoni-contributing@vocdoni
claude plugin update pi-subagent@vocdoni
```

Updates apply to new sessions; in a running session, run `/reload-plugins`. Run `claude plugin list` to see which plugins and versions you have.

From inside a session you can do the same with `/plugin`: on the **Marketplaces** tab, select `vocdoni` and choose **Update marketplace** to update every plugin you installed from it, or **Enable auto-update** to have Claude Code update them in the background at the start of each session.

A plugin only updates when its `version` changes, so an unreleased change on `main` does not reach installed users until the plugin is released (see [Releasing](./CONTRIBUTING.md#releasing)). `davinci-sdk`, `vocdoni-sdk` and `vocdoni-sequencer` declare no version, so Claude Code follows the commits of [vocdoni/davinci-sdk][davinci-sdk], [vocdoni/vocdoni-sdk][sdk] and [vocdoni/vocdoni-sequencer][sequencer] instead.

The ballot protocol skill moved out of `vocdoni-sdk` into the `vocdoni-ballot-protocol` plugin, which `vocdoni-sdk` declares as a dependency: `claude plugin update vocdoni-sdk@vocdoni` installs it too (Claude Code 2.1.319 or later). If it is missing after the update, run `claude plugin install vocdoni-ballot-protocol@vocdoni`. The skill is now `/vocdoni-ballot-protocol:vocdoni-ballot-protocol`.

#### A skill or hook is not loading

- `claude plugin list` must show the plugin, enabled, at the version in this repo: adding the marketplace installs nothing, and each plugin is installed on its own.
- A plugin enabled only by a repo's `.claude/settings.json` is not downloaded; install it as shown under [Install](#claude-code).
- Type `/` in a session and look for `/vocdoni-comments:comments` and `/vocdoni-contributing:contributing`. The `/plugin` **Errors** tab says why a plugin failed to load.

### npx

Re-run the install against the latest package. `--force` overwrites the skill directories that are already there:

```sh
npx @vocdoni/skills@latest install --force                        # everything
npx @vocdoni/skills@latest install --plugin agentic-dev --force   # one plugin
```

Pin `@latest`, or npx may reuse an older cached copy of the CLI. Remote plugins such as `vocdoni-integrator-sdk`, `davinci-sdk` and `vocdoni-sequencer` are re-fetched on every run unless you pass `--offline`.

Installed with `--symlink` from a checkout? `git pull` in that checkout is enough; the links already point at the updated files. Remote plugins are the exception: their links point into the CLI's cache (`~/.cache/vocdoni-skills/<name>/`), which `git pull` never touches, so re-run `install` (without `--offline`) to refresh it. And a `davinci-sdk` link into `plugins/davinci-sdk/` breaks once that directory is gone, so reinstall it from the checkout with `node bin/install.js install --plugin davinci-sdk --symlink --force`.

### Manual

Copy the skill directories again over the old ones, or `git pull` if you symlinked them.

---

## Layout

```
.
├── .claude-plugin/marketplace.json     # Marketplace manifest
├── plugins/
│   ├── vocdoni-go/
│   │   ├── .claude-plugin/plugin.json
│   │   └── skills/<skill>/SKILL.md
│   ├── vocdoni-ballot-protocol/        # the Vochain's ballot and results model
│   │   └── …
│   ├── vocdoni-ui-style/              # skill + tokens, components, logos, examples
│   │   └── …
│   ├── vocdoni-i18n/                   # skill + one translation reference per language
│   │   └── …
│   ├── agentic-dev/                    # skill + SessionStart hook (hooks/)
│   │   └── …
│   ├── vocdoni-comments/               # skill + session/subagent hooks (hooks/)
│   │   └── …
│   ├── vocdoni-contributing/           # skill + session/subagent hooks (hooks/)
│   │   └── …
│   └── claude-pi-subagent/             # nested marketplace (pi-agent-tools)
│       └── plugins/pi-subagent/        # MCP server plugin + agents — see its README
├── bin/install.js                      # npx CLI (zero deps, Node ≥ 18)
├── test/                               # node:test suites for the CLI and the plugin hooks
├── package.json                        # Published as @vocdoni/skills
├── README.md
├── CONTRIBUTING.md                     # Authoring guide
└── LICENSE                             # AGPL-3.0-or-later
```

`vocdoni-integrator-sdk`, `davinci-sdk`, `vocdoni-sdk`, `vocdoni-sequencer` and `vocdoni-internal-oauth` have no directory here — all five are remote plugins whose `source` in `marketplace.json` points at [vocdoni/vocdoni-integrator-sdk][integrator-sdk], [vocdoni/davinci-sdk][davinci-sdk], [vocdoni/vocdoni-sdk][sdk], [vocdoni/vocdoni-sequencer][sequencer] and [vocdoni/oauth][oauth].

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the skill format, naming rules, and the steps to add a new skill or plugin.

## License

[AGPL-3.0-or-later](./LICENSE).

[skills-docs]: https://docs.claude.com/en/docs/claude-code/skills
[skills-api]: https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview
[sdk]: https://github.com/vocdoni/vocdoni-sdk
[davinci-sdk]: https://github.com/vocdoni/davinci-sdk
[integrator-sdk]: https://github.com/vocdoni/vocdoni-integrator-sdk
[sequencer]: https://github.com/vocdoni/vocdoni-sequencer
[oauth]: https://github.com/vocdoni/oauth
[vocdoni]: https://vocdoni.io
[pi]: https://www.npmjs.com/package/@earendil-works/pi-coding-agent
