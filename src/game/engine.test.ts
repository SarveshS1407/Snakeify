import assert from 'node:assert/strict';
import test from 'node:test';
import { createGame, isOpposite, OVERDRIVE_OBSTACLES, placeFood, step, turn, type GameState } from './engine.ts';

test('initial game starts with a three segment snake and food outside it', () => {
  const game = createGame(() => 0);
  assert.equal(game.snake.length, 3);
  assert.equal(game.alive, true);
  const food = game.food;
  assert.ok(food);
  assert.equal(food.x, 0);
  assert.equal(food.y, 0);
  assert.equal(game.snake.some((segment) => segment.x === food.x && segment.y === food.y), false);
});

test('a step moves one cell and keeps the snake length', () => {
  const moved = step(createGame(() => 0), 'right', () => 0);
  assert.deepEqual(moved.snake[0], { x: 9, y: 9 });
  assert.equal(moved.snake.length, 3);
});

test('eating adds ten points and grows the snake', () => {
  const game: GameState = { ...createGame(() => 0), food: { x: 9, y: 9 } };
  const ate = step(game, 'right', () => 0.99);
  assert.equal(ate.score, 10);
  assert.equal(ate.snake.length, 4);
  assert.notDeepEqual(ate.food, ate.snake[0]);
});

test('wall and body collisions end the game', () => {
  const nearWall: GameState = { ...createGame(() => 0), snake: [{ x: 17, y: 9 }, { x: 16, y: 9 }, { x: 15, y: 9 }] };
  assert.equal(step(nearWall, 'right').alive, false);
  const loop: GameState = { ...createGame(() => 0), snake: [{ x: 5, y: 5 }, { x: 5, y: 6 }, { x: 4, y: 6 }, { x: 4, y: 5 }] };
  assert.equal(step(loop, 'down').alive, false);
});

test('turns cannot reverse directly into the snake', () => {
  assert.equal(isOpposite('left', 'right'), true);
  assert.equal(turn('right', 'left'), 'right');
  assert.equal(turn('right', 'up'), 'up');
});

test('food placement fills the only remaining free cell', () => {
  const snake = Array.from({ length: 18 * 18 - 1 }, (_, index) => ({ x: index % 18, y: Math.floor(index / 18) }));
  assert.deepEqual(placeFood(snake, () => 0), { x: 17, y: 17 });
});

test('food avoids configured obstacles and returns null when no free cell exists', () => {
  const snake = [{ x: 2, y: 2 }];
  assert.deepEqual(placeFood(snake, () => 0, [{ x: 0, y: 0 }]), { x: 1, y: 0 });
  const fullBoard = Array.from({ length: 18 * 18 }, (_, index) => ({ x: index % 18, y: Math.floor(index / 18) }));
  assert.equal(placeFood(fullBoard, () => 0), null);
});

test('mode state filters invalid obstacles and ends a run on obstacle collision', () => {
  const game = createGame(() => 0, {
    mode: 'overdrive',
    obstacles: [{ x: 9, y: 9 }, { x: 8, y: 9 }, { x: -1, y: 0 }, { x: 9, y: 9 }],
    scoreMultiplier: 1.5,
  });
  assert.equal(game.mode, 'overdrive');
  assert.deepEqual(game.obstacles, [{ x: 9, y: 9 }]);
  assert.equal(game.food?.x === 9 && game.food.y === 9, false);
  assert.equal(step(game, 'right').alive, false);
});

test('Overdrive defaults to a safe obstacle field and score bonus', () => {
  const game = createGame(() => 0, { mode: 'overdrive' });
  assert.equal(game.scoreMultiplier, 1.5);
  assert.deepEqual(game.obstacles, OVERDRIVE_OBSTACLES);
  assert.equal(game.obstacles.some((obstacle) => game.snake.some((segment) => segment.x === obstacle.x && segment.y === obstacle.y)), false);
  assert.equal(game.obstacles.some((obstacle) => game.food?.x === obstacle.x && game.food.y === obstacle.y), false);
  const scored = step({ ...game, food: { x: 9, y: 9 } }, 'right', () => 0.99);
  assert.equal(scored.score, 15);
});

test('Overdrive callers can explicitly override the default field and multiplier', () => {
  const game = createGame(() => 0, { mode: 'overdrive', obstacles: [], scoreMultiplier: 2 });
  assert.deepEqual(game.obstacles, []);
  assert.equal(game.scoreMultiplier, 2);
});

test('score multiplier changes food scoring while preserving mode state', () => {
  const game: GameState = { ...createGame(() => 0), mode: 'pulse', scoreMultiplier: 1.5, food: { x: 9, y: 9 } };
  const ate = step(game, 'right', () => 0.99);
  assert.equal(ate.score, 15);
  assert.equal(ate.mode, 'pulse');
  assert.equal(ate.scoreMultiplier, 1.5);
});

test('engine rejects invalid score multipliers', () => {
  assert.throws(() => createGame(Math.random, { scoreMultiplier: Number.NaN }), RangeError);
  assert.throws(() => createGame(Math.random, { scoreMultiplier: -1 }), RangeError);
});

test('food placement clamps injected random values to valid board indices', () => {
  assert.deepEqual(placeFood([], () => 1), { x: 17, y: 17 });
  assert.deepEqual(placeFood([], () => -1), { x: 0, y: 0 });
  assert.deepEqual(placeFood([], () => Number.NaN), { x: 0, y: 0 });
});

test('snake may enter a tail cell that vacates during the same non-eating step', () => {
  const game: GameState = {
    ...createGame(() => 0),
    snake: [{ x: 1, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 2, y: 1 }],
    food: { x: 10, y: 10 },
  };
  const moved = step(game, 'right');
  assert.equal(moved.alive, true);
  assert.deepEqual(moved.snake[0], { x: 2, y: 1 });
});

test('collecting the final free cell completes the full board without spawning overlapping food', () => {
  const head = { x: 0, y: 0 };
  const finalCell = { x: 1, y: 0 };
  const snake = [head, ...Array.from({ length: 18 * 18 }, (_, index) => ({ x: index % 18, y: Math.floor(index / 18) }))
    .filter((point) => !(point.x === head.x && point.y === head.y) && !(point.x === finalCell.x && point.y === finalCell.y))];
  const game: GameState = { ...createGame(() => 0), snake, food: finalCell };
  const completed = step(game, 'right');
  assert.equal(completed.snake.length, 18 * 18);
  assert.equal(completed.food, null);
  assert.equal(completed.alive, false);
  assert.equal(completed.score, 10);
});

test('same injected random sequence and input sequence produce identical states', () => {
  const config = { mode: 'pulse' as const, obstacles: [{ x: 12, y: 12 }], scoreMultiplier: 1.2 };
  const first = createGame(() => 0.37, config);
  const second = createGame(() => 0.37, config);
  assert.deepEqual(first, second);
  assert.deepEqual(step(first, 'right', () => 0.62), step(second, 'right', () => 0.62));
});
