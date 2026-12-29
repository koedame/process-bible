#!/bin/sh
set -u
here=$(dirname "$0")

fail() {
  echo "rollout failed at: $1; rolling back $2" >&2
  "$here/rollback.sh" "$2" || echo "ROLLBACK FAILED: act by hand" >&2
  exit 1
}

"$here/deploy.sh" canary || fail "canary deploy" canary
"$here/healthy.sh" canary || fail "canary check" canary
"$here/deploy.sh" all || fail "full deploy" all
"$here/healthy.sh" all || fail "full check" all
echo "rollout finished"
