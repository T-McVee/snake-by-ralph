// Snake game entry point

const BOARD_WIDTH = 20;
const BOARD_HEIGHT = 20;

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

interface Point {
  x: number;
  y: number;
}

// Snake starts with length 3 near centre, moving right
let snake: Point[] = [
  { x: 11, y: 9 }, // head
  { x: 10, y: 9 }, // body
  { x: 9,  y: 9 }, // tail
];

let direction: Direction = 'RIGHT';

function moveSnake(): void {
  const head = snake[0];
  let newHead: Point;

  switch (direction) {
    case 'UP':    newHead = { x: head.x,     y: head.y - 1 }; break;
    case 'DOWN':  newHead = { x: head.x,     y: head.y + 1 }; break;
    case 'LEFT':  newHead = { x: head.x - 1, y: head.y     }; break;
    case 'RIGHT': newHead = { x: head.x + 1, y: head.y     }; break;
  }

  snake = [newHead, ...snake.slice(0, -1)];
}

function renderBoard(): string {
  // Build a grid of characters
  const grid: string[][] = Array.from({ length: BOARD_HEIGHT }, () =>
    Array(BOARD_WIDTH).fill(' ')
  );

  // Place body segments (all except head)
  for (let i = 1; i < snake.length; i++) {
    const { x, y } = snake[i];
    if (x >= 0 && x < BOARD_WIDTH && y >= 0 && y < BOARD_HEIGHT) {
      grid[y][x] = 'O';
    }
  }

  // Place head
  const { x, y } = snake[0];
  if (x >= 0 && x < BOARD_WIDTH && y >= 0 && y < BOARD_HEIGHT) {
    grid[y][x] = '@';
  }

  const lines: string[] = [];

  // Top border
  lines.push('#'.repeat(BOARD_WIDTH + 2));

  // Interior rows
  for (let row = 0; row < BOARD_HEIGHT; row++) {
    lines.push('#' + grid[row].join('') + '#');
  }

  // Bottom border
  lines.push('#'.repeat(BOARD_WIDTH + 2));

  return lines.join('\n');
}

let tick = 0;

const interval = setInterval(() => {
  tick += 1;
  moveSnake();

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
