# Snake Game — Specification

## Overview
A terminal-based Snake game built in TypeScript using Node.js built-ins only (no external game/UI libraries).

## Runtime
- TypeScript compiled with `tsc` and run with `node`
- Node.js built-ins only for terminal I/O (no blessed, ink, terminal-kit, etc.)
- Use raw terminal mode for keyboard input and ANSI escape codes for rendering

## Gameplay
- The snake starts with length 3 in the centre of the board
- The snake moves continuously in the current direction
- The player steers using arrow keys (or WASD)
- Food spawns at a random empty cell
- Eating food increases the snake's length by 1 and increments the score
- The game ends when the snake hits a wall or its own body
- On game over, display the final score and prompt to play again (y/n)

## Board
- Fixed size: 20 columns × 20 rows of cells
- Rendered with a border of `#` characters
- Snake body rendered as `O`, snake head as `@`
- Food rendered as `*`

## Speed
- Initial tick rate: 150ms per move
- Speed increases slightly every 5 foods eaten (minimum 80ms)

## Score
- Displayed above or below the board each tick
- 10 points per food eaten

## Entry Point
- `src/index.ts` — compile to `dist/index.js`
- Run with: `npm start`

## Project Structure
```
snake/
  package.json
  tsconfig.json
  src/
    index.ts
  dist/        (compiled output, git-ignored)
```
