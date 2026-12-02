#!/usr/bin/env bash
# Print "<blob hash>\t<path>" for every untracked, non-ignored regular file, sorted.
# Two listings taken before and after an iteration differ exactly where an untracked file was
# added, edited or removed. Paths are raw (core.quotePath=false, NUL-separated), so non-ASCII and
# backslash names compare as-is; directories (nested repos) and symlinks are skipped.
# Usage: untracked-list.sh  (from inside the repo)
set -euo pipefail
git -c core.quotePath=false ls-files -z --others --exclude-standard |
  while IFS= read -r -d '' f; do
    if [[ -f $f && ! -L $f ]]; then
      printf '%s\t%s\n' "$(git hash-object -- "$f")" "$f"
    fi
  done | LC_ALL=C sort
