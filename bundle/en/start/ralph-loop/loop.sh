#!/bin/sh
set -eu

: "${AGENT_CMD:?set AGENT_CMD to a command that reads a prompt on stdin}"
passes="${1:?usage: sh loop.sh <number of passes>}"

i=1
while [ "$i" -le "$passes" ]; do
  echo "--- pass $i of $passes"
  sh -c "$AGENT_CMD" < PROMPT.md
  i=$((i + 1))
done
