# Contributing: commands

The commands the [contributing rules](SKILL.md) name. Replace the uppercase placeholders and `N`.

## Merge a PR

Pick the method as [Merging](SKILL.md#merging) says, then:

```sh
gh pr merge N --squash --subject "$(gh pr view N --json title -q .title) (#N)"   # without --subject, a single-commit PR lands under its commit's title
gh pr merge N --rebase
gh pr merge N --merge                                # a PR between long-lived branches
glab mr merge N --squash                             # GitLab squashes under the MR title by default
glab mr merge N --rebase                             # rebases, then merges by the project's merge method: linear only when it is fast-forward
```

Check what the repository allows first: `gh repo view --json squashMergeAllowed,rebaseMergeAllowed,mergeCommitAllowed`, and `gh api repos/O/R/rules/branches/BASE` for linear history, merge queues and whether a push dismisses approvals.

Before a rebase-merge, fold each fix-up into the commit it fixes, whatever its subject. First list the commits, and stop if someone else pushed to the PR branch:

```sh
git fetch origin
git merge-base --is-ancestor origin/BRANCH HEAD || echo "STOP: origin/BRANCH has commits you lack; pull them first"
git log --reverse --format='pick %h %s' origin/BASE..HEAD   # oldest first
```

Then write the rebase todo yourself, each fix-up as `fixup` right after the commit it fixes, and hand it to git in place of an editor. If the range holds a merge commit, squash instead. `--keep-base` leaves the base where it is, so the tree must come out identical:

```sh
lease=$(git rev-parse origin/BRANCH); old=$(git rev-parse HEAD); todo=$(mktemp)
cat >| "$todo" <<'EOF'
pick 1a2b3c4 feat(api): add the endpoint
fixup 9f8e7d6 fix: address review
pick 5d6e7f8 feat(ui): call the endpoint
EOF
if ! git merge-base --is-ancestor origin/BRANCH HEAD; then
  echo "STOP: someone else pushed to BRANCH; pull their commits and start again"
elif ! GIT_SEQUENCE_EDITOR="cp '$todo'" git rebase -i --keep-base origin/BASE; then
  echo "STOP: the rebase stopped; run git rebase --abort, then fix the todo or squash instead"
elif ! git diff --quiet "$old" HEAD; then
  echo "STOP: the tree changed; run git reset --hard $old and fix the todo"
else
  git log --oneline origin/BASE..HEAD &&   # only the steps left
  git push --force-with-lease=BRANCH:"$lease" origin HEAD:BRANCH
fi
rm -f "$todo"
```

In a stack, run `gh stack rebase` and `gh stack submit` after folding a lower PR.

`gh stack merge` takes one of `--squash`, `--rebase` or `--merge` for the whole stack, and without one reuses the last method you used, so always name it. It takes no subject: in a repository whose squash title setting is GitHub's default, a single-commit PR in the stack lands under its commit's title, so keep that commit's subject conventional too.

## Link an issue to a PR

```sh
# node IDs: gh issue view N --json id -q .id ; gh pr view P --json id -q .id
gh api graphql -F issue=I_xxx -F pr=PR_xxx -f query='
  mutation($issue:ID!,$pr:ID!){addCloseIssueReferences(input:{issueId:$issue,pullRequestIds:[$pr]}){issue{number}}}'
```

## Link follow-ups

Each line stands alone in a PR body, outside HTML comments. In the PR that makes the change:

```
Docs: vocdoni/vocdoni-docs#12
Follow-up: vocdoni/vocdoni-integrator-sdk#34
```

Once that PR is open and has a number, edit the follow-up to name it. In a PR, as the change it must not ship without; in an issue, a plain mention is enough:

```
Requires: vocdoni/saas-backend#56
```

- `Docs:` is for the developer docs, which go in `vocdoni/vocdoni-docs`, not in `vocdoni/vocdoni.io`. It takes a PR, open or merged, never an issue: open the docs PR, or write `Docs: none, <reason>`.
- **A merged docs PR is not published.** It is once the page on vocdoni.io shows the change; until then report it as unpublished. The site does not read `vocdoni-docs` until vocdoni/vocdoni.io#346 closes: while it is open, say that too.
- `Requires:` is checked by vocdoni-infra, for the repositories its manifests pin: a promotion that brings the follow-up without the change fails. A docs PR for a saas-backend change can merge once approved, without waiting for production.
- Docs of an SDK change merge after the SDK's release PR publishes it to npm. Say so in the docs PR.
- `Follow-up:` takes an issue or a PR, and nothing checks it but you.

To check them when you report or merge PR `N`:

```sh
gh pr view N --json body -q .body | perl -0pe 's/<!--.*?(?:-->|\z)//gs' | grep -iE '^[[:space:]]*([-*+][[:space:]]+)?`?(Docs|Follow-up):'
gh issue view M -R OWNER/REPO --json state,title,url   # each one named; takes PR numbers too
```

No output means no line, not that there is nothing to follow up: if integrators can see the change, tell the user its `Docs:` line is missing.

## Stack PRs

```sh
gh stack init --base develop 58-1-api     # first branch, on the base branch
gh stack add 58-2-ui                      # each next branch, on top of the last
gh stack submit                           # push all, open or retarget the PRs, link them as a stack
gh stack rebase                           # after fixing a lower PR, cascade the change up
gh stack merge --METHOD                   # once the whole stack is approved: --squash, --rebase or --merge, as Merging picks
```

To turn branches already open against the base branch into a stack, `gh stack init --base <base> <branch>...` adopts them bottom to top; then `gh stack rebase` and `gh stack submit`.

When [Merging](SKILL.md#merging) picks the same method for every PR, run `gh stack merge` on the top PR with that method: it merges every PR up to that one, all or nothing. When it picks different ones, merge bottom up with `gh pr merge`, each PR by its own method, and link only the top PR to the issue.

Without the extension, or on GitLab, set each PR's base to the previous branch (`gh pr create --base <prev>`, `glab mr create --target-branch <prev>`) and merge from the bottom up, rebasing the rest after each merge. After the bottom PR is squash-merged or rebase-merged with folded fix-ups, move the next branch off the commits it no longer matches. Note the bottom branch's tip before folding or merging it: that unfolded tip is what the next branch was built on.

```sh
git fetch origin
git rebase --onto origin/BASE <bottom branch's tip before the fold or merge> <next branch>
```

## Wire an epic

```sh
# replace OWNER/*REPO; the REST calls take an issue's numeric id, not its number
issue_id() { gh api "repos/$1/issues/$2" --jq .id; }
gh api -X POST repos/OWNER/EPIC_REPO/issues/E/sub_issues -F sub_issue_id="$(issue_id OWNER/SUB_REPO N)"
gh api -X POST repos/OWNER/REPO/issues/N/dependencies/blocked_by -F issue_id="$(issue_id OWNER/BLOCKER_REPO B)"
```

## Answer and resolve review threads

```sh
# unresolved threads on PR N, with their IDs
gh api graphql -F owner='{owner}' -F repo='{repo}' -F pr=N -f query='
  query($owner:String!,$repo:String!,$pr:Int!){repository(owner:$owner,name:$repo){pullRequest(number:$pr){
    reviewThreads(first:100){nodes{id isResolved path line comments(first:1){nodes{body}}}}}}}' \
  --jq '.data.repository.pullRequest.reviewThreads.nodes[] | select(.isResolved | not)'
# reply in a thread, then resolve it
gh api graphql -F id=PRRT_xxx -f body='Fixed in abc1234.' -f query='
  mutation($id:ID!,$body:String!){addPullRequestReviewThreadReply(input:{pullRequestReviewThreadId:$id,body:$body}){comment{id}}}'
gh api graphql -F id=PRRT_xxx -f query='
  mutation($id:ID!){resolveReviewThread(input:{threadId:$id}){thread{isResolved}}}'
```

On GitLab, reply with `glab api -X POST "projects/:id/merge_requests/N/discussions/<discussion_id>/notes" -f body='...'`, then resolve with `glab api -X PUT "projects/:id/merge_requests/N/discussions/<discussion_id>?resolved=true"`.

## Re-request a review

```sh
gh pr edit N --add-reviewer LOGIN   # also re-requests from a reviewer who has already reviewed
```

On GitLab, post the `/request_review` quick action as a note, which resets the reviewer's state and notifies them: `glab api -X POST "projects/:id/merge_requests/N/notes" -f body='/request_review @LOGIN'`. Not `glab mr update N --reviewer LOGIN`, which replaces the reviewer list, nor `glab mr note create`, which before glab 1.139 exits with an error on a note that holds only quick actions.
