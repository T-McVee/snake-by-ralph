// Snake game entry point

const BOARD_WIDTH = 20;
const BOARD_HEIGHT = 20;

function renderBoard(): string {
  const lines: string[] = [];

  // Top border
  lines.push('#'.repeat(BOARD_WIDTH + 2));

  // Interior rows
  for (let row = 0; row < BOARD_HEIGHT; row++) {
    lines.push('#' + ' '.repeat(BOARD_WIDTH) + '#');
  }

  // Bottom border
  lines.push('#'.repeat(BOARD_WIDTH + 2));

  return lines.join('\n');
}

let tick = 0;

const interval = setInterval(() => {
  tick += 1;

  // Clear screen and move cursor to top-left
  process.stdout.write('\x1b[2J\x1b[H');

  process.stdout.write(renderBoard());
  process.stdout.write(`\nTick: ${tick}\n`);
}, 150);

process.on('SIGINT', () => {
  clearInterval(interval);
  // Clear screen and restore cursor
  process.stdout.write('\x1b[2J\x1b[H');
  process.stdout.write('Exiting.\n');
  process.exit(0);
});
