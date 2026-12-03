#!/usr/bin/env bash
# Print "<path>\t<state>" for every untracked, non-ignored path, sorted by path. <state> is:
#   a regular file   the blob hash of its raw bytes
#   a symlink        "link:<target>"
#   a nested repo    "repo:<HEAD>:<hash of its status and its diff against HEAD>" (files
#                    untracked inside it count by name only, not by content)
#   anything else    "other"
# Two listings taken before and after an iteration differ where an untracked path was added,
# edited, retargeted or removed, within the limit above. Paths are raw (core.quotePath=false).
# Exits non-zero, with no usable listing, when a file cannot be hashed or git ls-files warns
# (e.g. an unreadable directory, whose contents would otherwise read as removed).
# Usage: untracked-list.sh >| <file>   (from inside the repo; check the exit status)
set -euo pipefail
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
git -c core.quotePath=false ls-files -z --others --exclude-standard >"$tmp/list" 2>"$tmp/err"
if [[ -s $tmp/err ]]; then cat "$tmp/err" >&2; exit 1; fi
while IFS= read -r -d '' f; do
  f=${f%/}
  if [[ -L $f ]]; then
    state="link:$(readlink -- "$f")"
  elif [[ -d $f ]]; then
    head=$(git -C "$f" rev-parse -q --verify HEAD || echo none)
    work=$({ git -C "$f" status --porcelain=v1 -z --untracked-files=all
             git -C "$f" diff --no-ext-diff --binary HEAD 2>/dev/null || true; } | git hash-object --stdin) || exit 1
    state="repo:$head:$work"
  elif [[ -f $f ]]; then
    # --no-filters hashes the raw bytes: clean and EOL filters would hide a CRLF->LF rewrite.
    state=$(git hash-object --no-filters -- "$f") || exit 1
  else
    state=other
  fi
  printf '%s\t%s\n' "$f" "$state"
done <"$tmp/list" | LC_ALL=C sort
