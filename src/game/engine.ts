import { advancePulseState, createPulseState, getPulseEvent, getPulseScoreMultiplier, type PulseState } from './pulse.ts';

export const BOARD_SIZE = 18;

export type Point = { x: number; y: number };
export type Direction = 'up' | 'down' | 'left' | 'right';
export type GameMode = 'classic' | 'pulse' | 'overdrive';
export type Difficulty = 'easy' | 'normal' | 'hard';
export type GameConfig = { mode?: GameMode; obstacles?: Point[]; scoreMultiplier?: number };
export const OVERDRIVE_OBSTACLES: Point[] = [
  { x: 4, y: 4 },
  { x: 13, y: 4 },
  { x: 4, y: 13 },
  { x: 13, y: 13 },
  { x: 9, y: 4 },
  { x: 9, y: 14 },
];
export type GameState = {
  snake: Point[];
  food: Point | null;
  obstacles: Point[];
  mode: GameMode;
  scoreMultiplier: number;
  pulse: PulseState | null;
  foodType: 'standard' | 'golden';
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

export function placeFood(snake: Point[], random: () => number = Math.random, obstacles: Point[] = []): Point | null {
  const empty: Point[] = [];
  for (let y = 0; y < BOARD_SIZE; y += 1) {
    for (let x = 0; x < BOARD_SIZE; x += 1) {
      const occupiedBySnake = snake.some((segment) => segment.x === x && segment.y === y);
      const blockedByObstacle = obstacles.some((obstacle) => obstacle.x === x && obstacle.y === y);
      if (!occupiedBySnake && !blockedByObstacle) empty.push({ x, y });
    }
  }
  const suppliedRandom = random();
  const boundedRandom = Number.isFinite(suppliedRandom)
    ? Math.min(1 - Number.EPSILON, Math.max(0, suppliedRandom))
    : 0;
  return empty[Math.floor(boundedRandom * empty.length)] ?? null;
}

export function createGame(random: () => number = Math.random, config: GameConfig = {}): GameState {
  const snake = [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }];
  const mode = config.mode ?? 'classic';
  const configuredObstacles = config.obstacles ?? (mode === 'overdrive' ? OVERDRIVE_OBSTACLES : []);
  const obstacles = configuredObstacles.filter((point, index, points) => {
    const insideBoard = point.x >= 0 && point.y >= 0 && point.x < BOARD_SIZE && point.y < BOARD_SIZE;
    const overlapsSnake = snake.some((segment) => segment.x === point.x && segment.y === point.y);
    const duplicate = points.findIndex((candidate) => candidate.x === point.x && candidate.y === point.y) !== index;
    return insideBoard && !overlapsSnake && !duplicate;
  });
  const scoreMultiplier = config.scoreMultiplier ?? (mode === 'overdrive' ? 1.5 : 1);
  if (!Number.isFinite(scoreMultiplier) || scoreMultiplier < 0) {
    throw new RangeError('Score multiplier must be a finite non-negative number.');
  }
  const food = placeFood(snake, random, obstacles);
  return {
    snake,
    food,
    obstacles,
    mode,
    scoreMultiplier,
    pulse: mode === 'pulse' ? createPulseState() : null,
    foodType: 'standard',
    score: 0,
    alive: food !== null,
  };
}

export function step(state: GameState, direction: Direction, random: () => number = Math.random): GameState {
  if (!state.alive) return state;
  const head = state.snake[0];
  const delta = DELTAS[direction];
  const next = { x: head.x + delta.x, y: head.y + delta.y };
  if (!state.food) return { ...state, alive: false };
  const eating = next.x === state.food.x && next.y === state.food.y;
  const bodyToCheck = eating ? state.snake : state.snake.slice(0, -1);
  const hitsWall = next.x < 0 || next.y < 0 || next.x >= BOARD_SIZE || next.y >= BOARD_SIZE;
  const hitsSelf = bodyToCheck.some((segment) => segment.x === next.x && segment.y === next.y);
  const hitsObstacle = state.obstacles.some((obstacle) => obstacle.x === next.x && obstacle.y === next.y);

  if (hitsWall || hitsSelf || hitsObstacle) return { ...state, alive: false };
  const snake = [next, ...state.snake.slice(0, eating ? undefined : -1)];
  const food = eating ? placeFood(snake, random, state.obstacles) : state.food;
  const pulse = state.pulse ? advancePulseState(state.pulse, eating) : null;
  const event = pulse ? getPulseEvent(pulse.tick) : null;
  const foodType = event?.kind === 'golden-food' ? 'golden' : 'standard';
  const pulseScoreMultiplier = getPulseScoreMultiplier(pulse);
  const foodValue = state.foodType === 'golden' ? 30 : 10;
  return {
    snake,
    food,
    obstacles: state.obstacles,
    mode: state.mode,
    scoreMultiplier: state.scoreMultiplier,
    pulse,
    foodType,
    score: state.score + (eating ? Math.round(foodValue * state.scoreMultiplier * pulseScoreMultiplier) : 0),
    alive: food !== null,
  };
}
