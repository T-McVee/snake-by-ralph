#!/usr/bin/env bash
# Ralph Wiggum Loop
# Feeds PROMPT.md into Claude Code on repeat until all tasks are done or max iterations reached.

set -euo pipefail

MAX_ITERATIONS=${1:-20}
iteration=0

echo "Starting Ralph loop (max iterations: $MAX_ITERATIONS). Press Ctrl+C to stop."
echo ""

while [ "$iteration" -lt "$MAX_ITERATIONS" ]; do
  iteration=$((iteration + 1))
  echo "=== Iteration $iteration / $MAX_ITERATIONS ==="
  echo ""

  if ! grep -q "\- \[ \]" IMPLEMENTATION_PLAN.md; then
    echo "All tasks complete. Ralph is done!"
    exit 0
  fi

  claude --dangerously-skip-permissions -p "$(cat PROMPT.md)"

  echo ""
  echo "--- loop $iteration complete ---"
  echo ""
done

echo "Reached max iterations ($MAX_ITERATIONS). Ralph is done."
