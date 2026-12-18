# Contributing: commands

The commands the [contributing rules](SKILL.md) name. Replace the uppercase placeholders and `N`.

## Merge a PR

Pick the method as [Merging](SKILL.md#merging) says, then:

```sh
gh pr merge N --squash --subject "<PR title> (#N)"   # without --subject, a single-commit PR lands under its commit's title
gh pr merge N --rebase
gh pr merge N --merge                                # a PR between long-lived branches
glab mr merge N --squash                             # GitLab squashes under the MR title by default
glab mr merge N --rebase
```

Before a rebase-merge, fold each fix-up into the commit it fixes, without an editor, then push:

```sh
git commit --fixup=<sha>                             # or reword an existing fix-up as "fixup! <subject>"
GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash origin/BASE
git push --force-with-lease
```

`gh stack merge` takes `--squash`, `--rebase` or `--merge` but no subject: in a repository whose squash title setting is GitHub's default, a single-commit PR in the stack lands under its commit's title, so keep that commit's subject conventional too.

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
gh stack merge --squash                   # once the whole stack is approved
```

Without the extension, after squash-merging the bottom PR, move the next branch off the commits that were squashed:

```sh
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
