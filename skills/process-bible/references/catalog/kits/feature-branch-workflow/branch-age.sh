#!/bin/sh
set -eu
main=main
git fetch --prune --quiet origin
git rev-parse --verify --quiet "origin/$main" >/dev/null || { echo "branch-age: origin/$main not found; set main= at the top of this script" >&2; exit 1; }
git for-each-ref --format='%(refname)' --no-merged "origin/$main" refs/remotes/origin |
while read -r ref; do
  first=$(git log --reverse --format=%as "origin/$main..$ref" | head -n 1)
  echo "$first ${ref#refs/remotes/origin/}"
done | sort
