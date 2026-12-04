import assert from 'node:assert/strict';
import test from 'node:test';
import { createGame, isOpposite, placeFood, step, turn, type GameState } from './engine.ts';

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
