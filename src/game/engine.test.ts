import assert from 'node:assert/strict';
import test from 'node:test';
import { createGame, isOpposite, placeFood, step, turn, type GameState } from './engine.ts';

test('initial game starts with a three segment snake and food outside it', () => {
  const game = createGame(() => 0);
  assert.equal(game.snake.length, 3);
  assert.equal(game.alive, true);
  assert.equal(game.food.x, 0);
  assert.equal(game.food.y, 0);
  assert.equal(game.snake.some((segment) => segment.x === game.food.x && segment.y === game.food.y), false);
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
