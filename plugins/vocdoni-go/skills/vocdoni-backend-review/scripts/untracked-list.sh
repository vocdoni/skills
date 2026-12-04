#!/usr/bin/env bash
# Print "<path>\t<state>" for every untracked, non-ignored path, sorted by path. <state> is:
#   a regular file   the blob hash of its raw bytes
#   a symlink        "link:<target>"
#   a nested repo    "repo" (by name only: nothing runs inside it, so changes within are invisible)
#   anything else    "other"
# Two listings taken before and after an iteration differ where an untracked path was added,
# had its content edited, was retargeted or removed (mode changes and nested repos excepted).
# Paths are raw (core.quotePath=false).
# Exits non-zero and prints nothing when git ls-files fails or warns (e.g. an unreadable
# directory, whose contents would otherwise read as removed) or a file cannot be hashed.
# A filename containing a newline breaks the one-line-per-path format; changes are still detected.
# Usage: untracked-list.sh >| <file>   (from anywhere in the repo; check the exit status)
set -euo pipefail
top=$(git rev-parse --show-toplevel)
cd "$top"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
git -c core.quotePath=false ls-files -z --others --exclude-standard >"$tmp/list" 2>"$tmp/err" ||
  { cat "$tmp/err" >&2; exit 1; }
if [[ -s $tmp/err ]]; then cat "$tmp/err" >&2; exit 1; fi
while IFS= read -r -d '' f; do
  f=${f%/}
  if [[ -L $f ]]; then
    state="link:$(readlink -- "$f")"
  elif [[ -d $f ]]; then
    state=repo
  elif [[ -f $f ]]; then
    # --no-filters hashes the raw bytes: clean and EOL filters would hide a CRLF->LF rewrite.
    state=$(git hash-object --no-filters -- "$f") || exit 1
  else
    state=other
  fi
  printf '%s\t%s\n' "$f" "$state"
done <"$tmp/list" | LC_ALL=C sort >"$tmp/out"
cat "$tmp/out"
