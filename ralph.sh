#!/usr/bin/env bash
# Ralph Wiggum Loop
# Feeds PROMPT.md into Claude Code on repeat until all tasks are done or max iterations reached.

# Exit immediately on error (-e), treat unset variables as errors (-u),
# and propagate pipe failures (-o pipefail)
set -euo pipefail

# Accept an optional first argument for max iterations; default to 20 if not provided
MAX_ITERATIONS=${1:-20}
# Track how many iterations have run so far
iteration=0

# Print a startup banner so the user knows the loop has begun
echo "Starting Ralph loop (max iterations: $MAX_ITERATIONS). Press Ctrl+C to stop."
echo ""

# Keep looping until we hit the max iteration cap
while [ "$iteration" -lt "$MAX_ITERATIONS" ]; do
  # Increment the counter at the top of each loop
  iteration=$((iteration + 1))
  # Print a separator so each iteration is easy to spot in the terminal
  echo "=== Iteration $iteration / $MAX_ITERATIONS ==="
  echo ""

  # Check for any unchecked task checkboxes (- [ ]) in the plan file;
  # if none remain, all tasks are done and we can exit early
  if ! grep -q "\- \[ \]" IMPLEMENTATION_PLAN.md; then
    echo "All tasks complete. Ralph is done!"
    exit 0
  fi

  # Run Claude Code non-interactively, passing the contents of PROMPT.md as the prompt.
  # --dangerously-skip-permissions bypasses tool-use permission prompts so the loop
  # can run fully unattended.
  claude --dangerously-skip-permissions -p "$(cat PROMPT.md)"

  # Print a footer after each iteration for readability
  echo ""
  echo "--- loop $iteration complete ---"
  echo ""
done

# If we exhaust all iterations without finishing, let the user know
echo "Reached max iterations ($MAX_ITERATIONS). Ralph is done."
