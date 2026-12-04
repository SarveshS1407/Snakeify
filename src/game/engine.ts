export const BOARD_SIZE = 18;

export type Point = { x: number; y: number };
export type Direction = 'up' | 'down' | 'left' | 'right';
export type GameState = {
  snake: Point[];
  food: Point;
  score: number;
  alive: boolean;
};

export const DELTAS: Record<Direction, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function isOpposite(first: Direction, second: Direction): boolean {
  return DELTAS[first].x + DELTAS[second].x === 0
    && DELTAS[first].y + DELTAS[second].y === 0;
}

export function turn(current: Direction, requested: Direction): Direction {
  return isOpposite(current, requested) ? current : requested;
}

export function placeFood(snake: Point[], random: () => number = Math.random): Point {
  const empty: Point[] = [];
  for (let y = 0; y < BOARD_SIZE; y += 1) {
    for (let x = 0; x < BOARD_SIZE; x += 1) {
      if (!snake.some((segment) => segment.x === x && segment.y === y)) empty.push({ x, y });
    }
  }
  return empty[Math.floor(random() * empty.length)] ?? { x: 0, y: 0 };
}

export function createGame(random: () => number = Math.random): GameState {
  const snake = [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }];
  return { snake, food: placeFood(snake, random), score: 0, alive: true };
}

export function step(state: GameState, direction: Direction, random: () => number = Math.random): GameState {
  if (!state.alive) return state;
  const head = state.snake[0];
  const delta = DELTAS[direction];
  const next = { x: head.x + delta.x, y: head.y + delta.y };
  const eating = next.x === state.food.x && next.y === state.food.y;
  const bodyToCheck = eating ? state.snake : state.snake.slice(0, -1);
  const hitsWall = next.x < 0 || next.y < 0 || next.x >= BOARD_SIZE || next.y >= BOARD_SIZE;
  const hitsSelf = bodyToCheck.some((segment) => segment.x === next.x && segment.y === next.y);

  if (hitsWall || hitsSelf) return { ...state, alive: false };
  const snake = [next, ...state.snake.slice(0, eating ? undefined : -1)];
  return {
    snake,
    food: eating ? placeFood(snake, random) : state.food,
    score: state.score + (eating ? 10 : 0),
    alive: true,
  };
}
