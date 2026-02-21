// Snake game entry point

let tick = 0;

const interval = setInterval(() => {
  tick += 1;
  process.stdout.write(`tick ${tick}\n`);
}, 150);

process.on('SIGINT', () => {
  clearInterval(interval);
  process.stdout.write('\nExiting.\n');
  process.exit(0);
});
