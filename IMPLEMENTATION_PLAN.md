# Implementation Plan

Pick the **first unchecked task** below. Implement it fully, verify it works, then mark it `[x]` before committing.
Do not work on more than one task per loop iteration.

---

## Tasks

- [ ] 1. Project setup — create `snake/package.json` and `snake/tsconfig.json` with correct TypeScript config; verify `npm run build` succeeds on an empty `src/index.ts`
- [ ] 2. Game loop skeleton — implement a basic tick loop in `src/index.ts` that prints "tick N" to the terminal every 150ms and exits cleanly on Ctrl+C
- [ ] 3. Board rendering — render the 20×20 board with `#` borders to the terminal using ANSI escape codes (clear screen each tick)
- [ ] 4. Snake data structure + movement — represent the snake as an array of `{x, y}` positions; implement directional movement each tick; render head as `@` and body as `O`
- [ ] 5. Keyboard input — capture arrow keys (and WASD) in raw terminal mode; update snake direction without blocking the tick loop
- [ ] 6. Food spawning — place `*` at a random empty cell on startup and whenever food is eaten; grow snake length by 1 on eating
- [ ] 7. Collision detection — end the game when the snake hits a wall or its own body; show "Game Over" and final score
- [ ] 8. Score + speed — track score (10 pts per food); display it each tick; increase tick speed every 5 foods eaten (min 80ms)
- [ ] 9. Play again — after game over, prompt "Play again? (y/n)"; restart or exit cleanly based on input
- [ ] 10. Final polish — verify the full game plays correctly end-to-end; fix any rendering glitches or edge cases
