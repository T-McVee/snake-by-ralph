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
// Buffer the next intended direction; applied at tick time.
// Always checked against `direction` (the last movement direction), not itself,
// so rapid double-keypresses cannot produce a 180-degree reversal.
let pendingDirection: Direction = 'RIGHT';
let score = 0;
let foodsEaten = 0;
let tickDelay = 150;
let isGameOver = false;

// --- Food ---

let food: Point = spawnFood();

function spawnFood(): Point {
  while (true) {
    const candidate: Point = {
      x: Math.floor(Math.random() * BOARD_WIDTH),
      y: Math.floor(Math.random() * BOARD_HEIGHT),
    };
    if (!snake.some(seg => seg.x === candidate.x && seg.y === candidate.y)) {
      return candidate;
    }
  }
}

// --- Keyboard input (raw mode) ---

const OPPOSITES: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding('utf8');

// Hide the cursor for cleaner rendering during gameplay
process.stdout.write('\x1b[?25l');

process.stdin.on('data', (key: string) => {
  // Ctrl+C → exit
  if (key === '\x03') {
    shutdown();
    process.exit(0);
  }

  // Handle play-again prompt
  if (isGameOver) {
    if (key === 'y' || key === 'Y') {
      resetGame();
    } else if (key === 'n' || key === 'N') {
      shutdown();
      process.exit(0);
    }
    return;
  }

  let newDir: Direction | undefined;

  // Arrow keys arrive as 3-byte escape sequences
  if (key === '\x1b[A') newDir = 'UP';
  else if (key === '\x1b[B') newDir = 'DOWN';
  else if (key === '\x1b[C') newDir = 'RIGHT';
  else if (key === '\x1b[D') newDir = 'LEFT';
  // WASD
  else if (key === 'w' || key === 'W') newDir = 'UP';
  else if (key === 's' || key === 'S') newDir = 'DOWN';
  else if (key === 'a' || key === 'A') newDir = 'LEFT';
  else if (key === 'd' || key === 'D') newDir = 'RIGHT';

  // Check the new direction against `direction` (last tick's movement direction),
  // not `pendingDirection`. This prevents two rapid keypresses from bypassing the
  // 180-degree guard (e.g. moving RIGHT, press UP then LEFT in the same tick).
  if (newDir && newDir !== OPPOSITES[direction]) {
    pendingDirection = newDir;
  }
});

// --- Collision detection ---

function checkCollision(): boolean {
  const head = snake[0];

  // Wall collision
  if (head.x < 0 || head.x >= BOARD_WIDTH || head.y < 0 || head.y >= BOARD_HEIGHT) {
    return true;
  }

  // Self collision (head vs body segments)
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      return true;
    }
  }

  return false;
}

// --- Snake logic ---

function moveSnake(): void {
  // Commit the buffered direction; the 180-degree guard already ran at key-press time.
  direction = pendingDirection;

  const head = snake[0];
  let newHead: Point;

  switch (direction) {
    case 'UP':    newHead = { x: head.x,     y: head.y - 1 }; break;
    case 'DOWN':  newHead = { x: head.x,     y: head.y + 1 }; break;
    case 'LEFT':  newHead = { x: head.x - 1, y: head.y     }; break;
    case 'RIGHT': newHead = { x: head.x + 1, y: head.y     }; break;
  }

  if (newHead.x === food.x && newHead.y === food.y) {
    // Eat food: grow by keeping tail
    snake = [newHead, ...snake];
    food = spawnFood();
    score += 10;
    foodsEaten += 1;
    if (foodsEaten % 5 === 0) {
      tickDelay = Math.max(80, tickDelay - 10);
    }
  } else {
    // Normal move: drop tail
    snake = [newHead, ...snake.slice(0, -1)];
  }
}

function renderBoard(): string {
  const grid: string[][] = Array.from({ length: BOARD_HEIGHT }, () =>
    Array(BOARD_WIDTH).fill(' ')
  );

  // Place food
  if (food.x >= 0 && food.x < BOARD_WIDTH && food.y >= 0 && food.y < BOARD_HEIGHT) {
    grid[food.y][food.x] = '*';
  }

  // Place body segments (all except head)
  for (let i = 1; i < snake.length; i++) {
    const { x, y } = snake[i];
    if (x >= 0 && x < BOARD_WIDTH && y >= 0 && y < BOARD_HEIGHT) {
      grid[y][x] = 'O';
    }
  }

  // Place head (rendered last so it always shows on top)
  const { x, y } = snake[0];
  if (x >= 0 && x < BOARD_WIDTH && y >= 0 && y < BOARD_HEIGHT) {
    grid[y][x] = '@';
  }

  const lines: string[] = [];
  lines.push('#'.repeat(BOARD_WIDTH + 2));
  for (let row = 0; row < BOARD_HEIGHT; row++) {
    lines.push('#' + grid[row].join('') + '#');
  }
  lines.push('#'.repeat(BOARD_WIDTH + 2));

  return lines.join('\n');
}

let tickTimeout: ReturnType<typeof setTimeout> | null = null;

function scheduleTick(): void {
  tickTimeout = setTimeout(runTick, tickDelay);
}

function runTick(): void {
  moveSnake();

  if (checkCollision()) {
    // Render the final (death) frame so the player can see what happened,
    // then show the game-over message below it.
    process.stdout.write('\x1b[2J\x1b[H');
    process.stdout.write(renderBoard());
    process.stdout.write(`\nScore: ${score}  Speed: ${tickDelay}ms\n`);
    handleGameOver();
    return;
  }

  process.stdout.write('\x1b[2J\x1b[H');
  process.stdout.write(renderBoard());
  process.stdout.write(`\nScore: ${score}  Speed: ${tickDelay}ms\n`);

  scheduleTick();
}

scheduleTick();

function resetGame(): void {
  snake = [
    { x: 11, y: 9 },
    { x: 10, y: 9 },
    { x: 9,  y: 9 },
  ];
  direction = 'RIGHT';
  pendingDirection = 'RIGHT';
  score = 0;
  foodsEaten = 0;
  tickDelay = 150;
  food = spawnFood();
  isGameOver = false;
  // Clear the game-over screen immediately and hide the cursor again for gameplay
  process.stdout.write('\x1b[?25l');
  process.stdout.write('\x1b[2J\x1b[H');
  scheduleTick();
}

function handleGameOver(): void {
  if (tickTimeout !== null) clearTimeout(tickTimeout);
  isGameOver = true;
  // Restore the cursor so the player can see the y/n prompt
  process.stdout.write('\x1b[?25h');
  process.stdout.write('\nGame Over!\n');
  process.stdout.write(`Final Score: ${score}\n`);
  process.stdout.write('\nPlay again? (y/n) ');
}

function shutdown(): void {
  if (tickTimeout !== null) clearTimeout(tickTimeout);
  // Restore cursor before exiting
  process.stdout.write('\x1b[?25h');
  process.stdout.write('\x1b[2J\x1b[H');
  process.stdout.write('Exiting.\n');
}

process.on('SIGINT', () => {
  shutdown();
  process.exit(0);
});
