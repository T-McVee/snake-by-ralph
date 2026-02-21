#!/usr/bin/env bash
# Ralph Wiggum Loop
# Feeds PROMPT.md into Claude Code on repeat until all tasks are done.

set -euo pipefail

echo "Starting Ralph loop. Press Ctrl+C to stop."
echo ""

while :; do
  cat PROMPT.md | claude --dangerously-skip-permissions
  echo ""
  echo "--- loop complete, restarting ---"
  echo ""
done
