#!/usr/bin/env bash
# Print "<path>\t<state>" for every untracked, non-ignored path, sorted by path. <state> is the
# blob hash of the raw bytes for a regular file, "link:<target>" for a symlink, "dir" for a
# directory git does not descend into (a nested repo), "other" for anything else. Two listings
# taken before and after an iteration differ exactly where an untracked path was added, edited,
# retargeted or removed. Paths are raw (core.quotePath=false, NUL-separated). Exits non-zero
# without a complete listing if a file cannot be hashed.
# Usage: untracked-list.sh > <file>   (from inside the repo; check the exit status)
set -euo pipefail
git -c core.quotePath=false ls-files -z --others --exclude-standard |
  while IFS= read -r -d '' f; do
    f=${f%/}
    if [[ -L $f ]]; then
      state="link:$(readlink -- "$f")"
    elif [[ -d $f ]]; then
      state=dir
    elif [[ -f $f ]]; then
      # --no-filters hashes the raw bytes: clean and EOL filters would hide a CRLF->LF rewrite.
      state=$(git hash-object --no-filters -- "$f") || exit 1
    else
      state=other
    fi
    printf '%s\t%s\n' "$f" "$state"
  done | LC_ALL=C sort
