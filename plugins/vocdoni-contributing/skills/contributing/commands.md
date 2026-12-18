# Contributing: commands

The commands the [contributing rules](SKILL.md) name. Replace the uppercase placeholders and `N`.

## Merge a PR

Pick the method as [Merging](SKILL.md#merging) says, then:

```sh
gh pr merge N --squash --subject "$(gh pr view N --json title -q .title) (#N)"   # without --subject, a single-commit PR lands under its commit's title
gh pr merge N --rebase
gh pr merge N --merge                                # a PR between long-lived branches
glab mr merge N --squash                             # GitLab squashes under the MR title by default
glab mr merge N --rebase
```

Check what the repository allows first: `gh repo view --json squashMergeAllowed,rebaseMergeAllowed,mergeCommitAllowed`, and `gh api repos/O/R/rules/branches/BASE` for linear history, merge queues and whether a push dismisses approvals.

Before a rebase-merge, fold each fix-up into the commit it fixes, whatever its subject. First list the commits, and stop if someone else pushed to the PR branch:

```sh
git fetch origin
git merge-base --is-ancestor origin/BRANCH HEAD || echo "STOP: origin/BRANCH has commits you lack; pull them first"
git log --reverse --format='pick %h %s' origin/BASE..HEAD   # oldest first
```

Then write the rebase todo yourself, each fix-up as `fixup` right after the commit it fixes, and hand it to git in place of an editor. `--keep-base` leaves the base where it is, so the tree must come out identical:

```sh
git merge-base --is-ancestor origin/BRANCH HEAD &&   # stops here if someone else pushed to the PR branch
lease=$(git rev-parse origin/BRANCH) && old=$(git rev-parse HEAD) && todo=$(mktemp) &&
cat >| "$todo" <<'EOF' &&
pick 1a2b3c4 feat(api): add the endpoint
fixup 9f8e7d6 fix: address review
pick 5d6e7f8 feat(ui): call the endpoint
EOF
GIT_SEQUENCE_EDITOR="cp '$todo'" git rebase -i --keep-base origin/BASE &&
git diff --quiet "$old" HEAD &&          # same tree: nothing lost or added
git log --oneline origin/BASE..HEAD &&   # only the steps left
git push --force-with-lease=BRANCH:"$lease"
rm -f "$todo"
```

If the rebase stops on a conflict, `git rebase --abort` and squash instead. If the tree differs, `git reset --hard "$old"` and fix the todo.

In a stack, run `gh stack rebase` and `gh stack submit` after folding a lower PR.

`gh stack merge` takes one of `--squash`, `--rebase` or `--merge` for the whole stack, and without one reuses the last method you used, so always name it. It takes no subject: in a repository whose squash title setting is GitHub's default, a single-commit PR in the stack lands under its commit's title, so keep that commit's subject conventional too.

## Link an issue to a PR

```sh
# node IDs: gh issue view N --json id -q .id ; gh pr view P --json id -q .id
gh api graphql -F issue=I_xxx -F pr=PR_xxx -f query='
  mutation($issue:ID!,$pr:ID!){addCloseIssueReferences(input:{issueId:$issue,pullRequestIds:[$pr]}){issue{number}}}'
```

## Stack PRs

```sh
gh stack init --base develop 58-1-api     # first branch, on the base branch
gh stack add 58-2-ui                      # each next branch, on top of the last
gh stack submit                           # push all, open or retarget the PRs, link them as a stack
gh stack rebase                           # after fixing a lower PR, cascade the change up
gh stack merge --METHOD                   # once the whole stack is approved: --squash, --rebase or --merge, as Merging picks
```

Without the extension, after the bottom PR is squash-merged or rebase-merged with folded fix-ups, move the next branch off the commits it no longer matches:

```sh
git fetch origin
git rebase --onto origin/BASE <old tip of the merged branch> <next branch>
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
