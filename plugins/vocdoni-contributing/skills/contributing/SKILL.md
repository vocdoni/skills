---
name: contributing
description: Use whenever starting work on a change in a repository, merging a pull request, or writing or posting a pull request or merge request description, an issue, a code review, a review comment or a commit message, or answering review comments on a pull request, on GitHub, GitLab or any other git host, through gh, glab or the web, including as one step of a larger task, and when an issue needs several pull requests or spans repositories. Sets how to tie the work to an issue (find one, or open one before the PR), how to pick a PR's merge method, how to stack an issue's PRs with gh stack, how to wire an epic (one sub-issue per repository, PRs linked to their issue through the API, epic labels on issues and PRs, blocked-by for real dependencies), how to introduce yourself and say whether the user asked for or reviewed the post, length limits and structure for PRs, issues and reviews, how to post a review with one inline comment per finding, and how to reply to and resolve the review threads you address.
---

# Contributing

These rules cover the issue that tracks your work and everything you write on the git host for the user: pull or merge request descriptions, issues, reviews, review comments and commits.

## Introduce yourself

Start every PR description, issue, review and comment you post with one line saying which model you are and how `{owner}` stands behind the post. `{owner}` is the login of the host CLI's user (`gh api user -q .login`, `glab api user | jq -r .username`), else `git config user.name`.

- The user asked for this post in their own words in this conversation, or approved its text: "This is {model} speaking on behalf of {owner}."
- Anything else: "This is {model}, working from {owner}'s account. {owner} has not asked for or reviewed this message."

Judge each post separately. When the user asks for a PR, only the PR is asked for: the tracking issue you open for it and your later replies to reviewers are not, so they take the second line. So does anything you post while the user is away (a loop, a scheduled or headless run). Showing the user the text before you post it makes it the first line. If you can't tell which applies, use the second line.

<important>Don't sign off at the end.</important>

Don't add a `Co-authored-by` trailer for yourself to commits. The person running you answers for the change.

## Track the work in an issue

Every change that ends in a PR links to an issue, so the work can be found later and isn't done twice. When you start, look for one that already covers it: the issue the user named, one linked from the branch (a host development link, or a name like `58-fix-x`) or from its open PR, else a search of the repository's issues, closed ones included (`gh issue list --state all --search "<keywords>"`). Reopen a fitting issue that was completed if the problem is back; if it was closed as not planned, tell the user before going on. If none fits, open one following the rules below just before you open the PR. When the work will not end in a PR, ask the user before opening an issue.

Link the issue from the PR description with `Closes #N` and, on GitHub, also through the API, which links it whatever the PR's base (the keyword alone links only PRs against the default branch). Either way the issue closes only when a linked PR merges into the default branch; a PR merged elsewhere leaves it open, so close it by hand. The API call is in [commands.md](commands.md#link-an-issue-to-a-pr).

Each PR, or stack of PRs, closes the issue it tracks, plus any others it resolves along the way. A follow-up gets its own issue with no parent, even while the original is still open: a sub-issue is a piece its parent needs to be done, not something its work turned up. Work across repositories becomes an epic (see [Epics: wire the issues](#epics-wire-the-issues)). Questions, reviews and other work that changes nothing need no issue. If the repository has issues disabled, or you cannot search or create them, say so and carry on without one.

## Pull requests

Keep descriptions under ~15 lines of markdown, code blocks included: what changed and why, any non-obvious decisions, how it was tested, and **one** usage example if the change has a user-facing surface. Skip anything the diff or README already says.

## Merging

When you merge, read the PR's commits first and pick the method, among those the repository allows (its merge settings and base branch rules; a merge queue applies its own), then say which and why in one line, and when the user is around, let them decide:

- **Squash**, the default, when the commits are one change plus its fix-ups. The PR lands as one commit, so title the PR as a conventional commit and pass that title as the subject.
- **Rebase-merge** when the commits are separate steps worth keeping in the history, each a self-contained conventional commit. Fold the fix-ups into the commits they fix first: a fix-up never lands on the base branch. Folding pushes a rewritten branch, so where the base rules dismiss approvals on push, ask the user or squash instead.
- **Merge commit** for a PR between long-lived branches (`main` into `stage`), which squash or rebase would leave diverged.

Commit on the branch as often as helps the review. A change too big to review as one PR becomes a stack (below). The commands are in [commands.md](commands.md#merge-a-pr).

## A blocked merge

A BLOCKED PR doesn't say why. Before changing the branch, read the base branch rules whole (`gh api repos/O/R/rules/branches/BASE`; classic protection may need admin) and query approvals, checks and unresolved review threads again: an approval can bring new threads. A push dismisses approvals only if the rules say so.

## Several PRs: stack them

When an issue takes several PRs in one repository, stack them: the first PR targets the base branch (`main`, `develop`) and each later one targets the branch of the PR before it. Don't open them all against the base branch: they repeat each other's changes and every merge forces a rebase of the rest. Keep each PR to one reviewable step and link each to the stack's issue. The issue closes with the first PR that reaches the default branch, so merge the stack in one go (`gh stack merge` on its top PR), naming one method for the whole stack when [Merging](#merging) picks the same one for every PR. When it picks different ones, merge bottom up with `gh pr merge` instead, each PR by its own method, and link only the top PR.

On GitHub, manage the stack with the `gh stack` extension rather than chaining bases by hand; the commands are in [commands.md](commands.md#stack-prs). `gh stack merge` merges every PR up to the one you pick in one all-or-nothing operation. To turn branches already open against the base branch into a stack, `gh stack init --base <base> <branch>...` adopts them bottom to top; then `gh stack rebase` and `gh stack submit`. Without the extension, or on GitLab, set each PR's base to the previous branch (`gh pr create --base <prev>`, `glab mr create --target-branch <prev>`) and merge from the bottom up, rebasing the rest after each merge (after a squash or a folded rebase-merge, with `--onto`, as in commands.md).

## Epics: wire the issues

An epic tracks one change across several PRs, often in several repositories. The host counts only what is wired, never what its body links:

- **One sub-issue per repository (its PR or stack), opened there and attached directly to the epic.** The epic's progress counts only direct children, so don't nest sub-epics. A follow-up joins the epic, directly, only when the epic isn't done without it.
- **Each PR closes its repository's sub-issue,** linked as [above](#track-the-work-in-an-issue).
- **Label the epic, its sub-issues and their PRs `epic-<slug>`,** so a PR list filters by epic. Labels are per repository: create the same name and color in each one the epic touches, and give each epic its own color.
- **Docs and QA are part of the epic:** an API change gets a `vocdoni/vocdoni-docs` docs sub-issue and PR; a UI change, QA cases in its PR.
- **Mark "blocked by" only for a real dependency:** a piece that cannot be finished until another is merged or released (pinning a new proto version, adopting an SDK major). Release order is not a blocker; say it in the epic body.
- **A project board doesn't inherit sub-issues:** add the epic, and a sub-issue only when the board needs its own card.

The REST calls are in [commands.md](commands.md#wire-an-epic).

On GitLab, attach child issues to the epic and use linked items marked "blocks" / "is blocked by".

## Issues

Keep issues under ~15 lines of markdown too, code blocks included. Open with the problem in a sentence or two. For a bug, add what happens, what should happen and the shortest way to reproduce it. For a feature, add why it's needed and what "done" looks like. Then add pointers to the relevant code, PRs or issues, and a proposed approach if there's one. Quote only the log lines that matter, label guesses as guesses, and skip anything the title already says.

## Reviews

Each finding takes about three sentences: what's wrong, what it breaks, and the fix. Don't walk through every step of the reasoning or restate what the diff shows. Mark nits with "Nit:" and keep them shorter still. The review's summary body follows the same rule.

Post a review you were asked to publish as a review, not as a plain comment, and mark it "Approve" or "Request changes" by its outcome (on GitLab: approve, or leave the blocking threads unresolved). Put each finding in its own inline comment, so each is a thread; the body keeps the outcome and findings outside the diff. Post with the reviews API: `gh pr review` can't. Write a bare `@name` only for a real login you mean to notify.

When you answer review comments on your own PR, close each thread you handled: reply in it with the fix (the commit, or one line on what changed) or with why you are not making the change, then resolve it. Leave threads you didn't handle open, and never resolve threads on a PR you are reviewing. These replies and a review's inline comments skip the introduction line. On GitHub, resolving takes the GraphQL API and on GitLab the discussions API; both are in [commands.md](commands.md#answer-and-resolve-review-threads).

After pushing review fixes, re-request review from each reviewer you addressed ([commands.md](commands.md#re-request-a-review)), unless the user asks you to hold off or the reviewer is a bot that reruns on every push.
