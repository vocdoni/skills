# Model roles

## Contents
- The four model roles
- Resolving the roles with the router
- The Models line
- The Effort line
- Resolving by hand
- Keeping this file current

The rest of the skill names **model roles**, never models, so it outlives any one model release.
The `model-router` agent maps each role to a concrete dispatch target once, at the start of a
delivery (phase 1), and again when a role has to be re-routed. Write the result on the ledger's
`Models:` line and dispatch from that line until the delivery ends. A fixed mapping keeps audits
and reviews comparable, and it survives context compaction.

## The four model roles

| Model role | What the model must be good at | Skill roles that use it | Default | Default target | Effort |
|---|---|---|---|---|---|
| **auditor model** | The strongest reasoning available: holding a spec, a plan and a whole-branch diff in mind at once, finding what the author missed, arguing soundness, concurrency and security. Speed and cost matter least. | Auditor and consultant | Fable 5.2 | `general-purpose@fable` | high |
| **strong model** | Deep coding and reasoning at a moderate cost: long plans written against real code, subtle fixes, concurrency, cryptography, security paths. | Plan drafter, Hard fixer, implementers of security-sensitive tasks | Opus 5.5 | `general-purpose@opus` | high |
| **standard model** | Reliable multi-file implementation and code reading at a low cost, following a precise brief. | Implementer, Code mapper | Sonnet 5.5 | `general-purpose@sonnet` | medium |
| **fast model** | Quick, cheap execution of fully specified edits: transcribing given code, renames, vendoring, single-file changes. | Mechanical implementer | Haiku 5.5 | `general-purpose@haiku` | low |

Capability order: auditor ≥ strong > standard > fast. The escalation ladder in
[dispatch.md](dispatch.md) climbs this order, and every resolution must keep it. The auditor
always ends on the most capable model available.

The controller is the session's own model and is not resolved here. Which model family may fill
which role is in [model-catalog.md](model-catalog.md).

## Resolving the roles with the router

Dispatch the `model-router` agent that ships with the agentic-dev plugin, as `subagent_type:
agentic-dev:model-router` with no `model` ([dispatch.md](dispatch.md#dispatching-to-a-target)).
It runs `scripts/model-inventory.sh` to see which gateway models, aliases and agent files exist
right now, reads [model-catalog.md](model-catalog.md), and returns a `Models:` line with a reason
and a fallback for every role.

```
Resolve the model roles for <delivery topic>. You do not dispatch subagents and edit no file.
Roles needed: auditor, strong, standard, fast   (on a re-route: <role>, failed because <reason>)
Class: <bounded | architectural>   Critical code: <no | yes: cryptography or core algorithm, which>
Controller model: <the session's model ID>
Owner and repo rules: <quoted from the owner, CLAUDE.md or CONTRIBUTING, or "none">
Dispatchable agent types: <every name in the Agent tool's list of agent types>
Catalog: <skill-dir>/references/model-catalog.md
Inventory: bash <skill-dir>/scripts/model-inventory.sh
Current Models line: <on a re-route only>
```

Run it in phase 1, again whenever [dispatch.md](dispatch.md#re-routing-a-role) re-routes a role,
and when the owner asks or a newer model shows up. Then:

- Copy its `Models:` line into the ledger header, replacing the whole line. Until the ledger
  exists, keep it in the status you send the owner.
- Send the owner its table in the next status, with any `Stale:` or `Unknown:` note. A stale alias
  and an unknown model are the owner's to fix. Agent files and environment changes take effect
  in the next session.
- If the only auditor is the controller's own model, the audits still run but are less
  independent. Tell the owner once and note it in the ledger.

## The Models line

The ledger's `Models:` line is the single source for every dispatch. Its grammar, stated once
here:

```
Models: <role>=<target>[ (<note>)]  <role>=<target>[ (<note>)]  ...
```

- `<role>` is `auditor`, `strong`, `standard` or `fast`. Roles are separated by two spaces, and
  the whole line stays on one physical line.
- `<target>` is either `general-purpose@<alias>`, where `<alias>` is `fable`, `opus`, `sonnet` or
  `haiku`, or the name of an agent the session can dispatch, such as `glm-worker` or
  `agentic-dev:model-router`.
- `<note>` holds the concrete model ID when known, then `; fallback <target>`. The router always
  writes a fallback.

```
Models: auditor=astra-auditor (claude-gpt-6.2-astra; fallback general-purpose@fable)  strong=general-purpose@opus (claude-opus-5-5[1m]; fallback general-purpose@fable)  standard=general-purpose@sonnet (claude-sonnet-5-5[1m]; fallback glm-worker)  fast=general-purpose@haiku (claude-haiku-5-5[1m]; fallback qwen-worker)
```

How each kind of target is dispatched is in [dispatch.md](dispatch.md#dispatching-to-a-target).
A change mid-delivery, a re-route or the owner's request, gets a `Model:` log line as
[dispatch.md](dispatch.md#re-routing-a-role) shows, and the line is updated.

If the harness cannot choose a model per subagent, every subagent runs on the session's model.
Write `Models: all=<session model> (no per-agent model selection)` and apply the auditor note
above.

## The Effort line

Effort is how hard a subagent thinks, set with the Agent tool's `effort`. Left out, a subagent
thinks as hard as its agent file says, or else as the session does, so on a high session a
rename costs as much thinking as a gate audit, on every task and every fix round. The ledger
records it per model role, next to `Models:`:

```
Effort: auditor=high  strong=high  standard=medium  fast=low
```

- Same grammar as the `Models:` line: `<role>=<level>`, two spaces apart, on one physical line.
  `<level>` is `low`, `medium`, `high`, `xhigh`, `max`, or `inherit`: dispatch with no `effort`,
  so the subagent thinks as hard as the session.
- Start from the Effort column of the table. An owner or repo rule that sets an effort wins, as
  it does for models. Otherwise the defaults save on implementers, never on audits: if the
  session runs above `high`, raise the auditor and strong roles to its level, and if you cannot
  tell the session's level, write `inherit` for both. A session below a role's default does not
  lower it; only an owner or repo rule does. Never write `max` unless the owner, the repo or the
  session's own level asks for it.
- Write the line yourself when you copy the router's `Models:` line; the router does not set it.
  A re-route keeps the role's effort.
- Every dispatch passes the role's level as `effort`, unless the level is `inherit` or the
  target is an agent whose file sets its own: the last column of the inventory's Agents section
  ([dispatch.md](dispatch.md#dispatching-to-a-target)). A skill built on this one
  states only the roles whose effort it changes.
- A change mid-delivery, at the owner's request or yours, gets a log line such as
  `Effort change: standard medium -> high (owner asked)`, and the header line is updated.
- If the harness cannot set effort per subagent, write `Effort: all=<session effort> (no
  per-agent effort)`.

## Resolving by hand

Use this only when the router agent is not available: an npx install (which copies the skill but
not the plugin's agents), a harness without plugin agents, or a router dispatch that failed. Tell
the owner the roles were resolved without the router.

1. **The owner or the repo names a model.** That wins over everything below.
2. **Start from the Default target** in the table above.
3. **Check the aliases.** Run `scripts/model-inventory.sh`. If its Aliases section flags an alias
   as stale, tell the owner. The Agent tool's `model` accepts only the four aliases, so you
   cannot pin a newer ID yourself.
4. **The default is not available** (a model error, or the account has no access). Pick a
   substitute the catalog places in the role's tier, newest version first. If none fits, take
   the next role up (auditor for strong, strong for standard, standard for fast). Never use a
   model weaker than the role below it, and never an ID the catalog does not classify.
5. **Give every role a fallback** by the same rules, and write the line in the grammar above.

Never pick an older version than the default to save money. If cost is the concern, use a
cheaper role for the task instead.

## Keeping this file current

The Default column is a snapshot of the best models when this file was last edited. The router
and the alias check pick up newer versions without an edit. When a new family replaces a
default, or the capability order of the defaults changes, update the table. Model families,
tiers and observations belong in [model-catalog.md](model-catalog.md), not here.
