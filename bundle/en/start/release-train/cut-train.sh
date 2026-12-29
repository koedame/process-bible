#!/bin/sh
set -eu
[ $# -eq 1 ] || { echo "usage: cut-train.sh YYYY-MM-DD" >&2; exit 2; }
case "$1" in
  [0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]) ;;
  *) echo "give the departure date as YYYY-MM-DD" >&2; exit 2 ;;
esac
branch="release/$1"

git fetch origin
if git rev-parse --verify --quiet "refs/remotes/origin/$branch" >/dev/null; then
  echo "$branch already exists on origin" >&2
  exit 1
fi
git branch --no-track "$branch" origin/main
git push origin "$branch"
echo "cut $branch at $(git rev-parse --short "$branch")"
