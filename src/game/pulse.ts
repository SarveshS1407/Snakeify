export type PulseEventKind = 'surge' | 'double-score' | 'golden-food' | 'chill';
export type PulseEvent = { kind: PulseEventKind; ticksRemaining: number };
export type PulseState = { tick: number; combo: number; comboExpiresAt: number };

const eventCycle: PulseEventKind[] = ['surge', 'double-score', 'golden-food', 'chill'];
const eventIntervalTicks = 40;
const eventDurationTicks = 12;
const comboWindowTicks = 12;

export function createPulseState(): PulseState {
  return { tick: 0, combo: 0, comboExpiresAt: 0 };
}

export function advancePulseState(state: PulseState, collected: boolean): PulseState {
  const tick = state.tick + 1;
  const combo = collected
    ? (state.combo > 0 && tick <= state.comboExpiresAt ? state.combo + 1 : 1)
    : (tick > state.comboExpiresAt ? 0 : state.combo);
  return {
    tick,
    combo,
    comboExpiresAt: collected ? tick + comboWindowTicks : state.comboExpiresAt,
  };
}

export function getPulseEvent(tick: number): PulseEvent | null {
  if (!Number.isFinite(tick) || tick < 1) return null;
  const index = Math.floor((tick - 1) / eventIntervalTicks);
  const offset = (tick - 1) % eventIntervalTicks;
  if (offset >= eventDurationTicks) return null;
  return { kind: eventCycle[index % eventCycle.length]!, ticksRemaining: eventDurationTicks - offset };
}

export function getPulseSpeedMultiplier(state: PulseState | null): number {
  const event = state ? getPulseEvent(state.tick) : null;
  if (event?.kind === 'surge') return 0.75;
  if (event?.kind === 'chill') return 1.25;
  return 1;
}

export function getPulseScoreMultiplier(state: PulseState | null): number {
  if (!state) return 1;
  const comboBoost = 1 + (Math.min(Math.max(state.combo - 1, 0), 3) * 0.5);
  return comboBoost * (getPulseEvent(state.tick)?.kind === 'double-score' ? 2 : 1);
}
