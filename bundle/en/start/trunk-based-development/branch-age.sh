#!/bin/sh
# Days since the oldest commit on each remote branch that the trunk does not have.
set -eu
trunk="${1:-origin/main}"
git fetch -q --prune origin
now=$(date +%s)
git for-each-ref --format='%(refname:short)' refs/remotes/origin |
while read -r branch; do
  oldest=$(git log --format=%ct "$trunk..$branch" | sort -n | head -n 1)
  [ -n "$oldest" ] || continue
  echo "$(( (now - oldest) / 86400 )) $branch"
done | sort -rn
