export const MAX_CATCH_UP_TICKS = 5;

export type FixedTickAdvance = { tickCount: number; remainderMs: number };

/** Converts elapsed frame time into deterministic simulation steps with bounded catch-up. */
export function advanceFixedTicks(
  elapsedMs: number,
  remainderMs: number,
  tickDurationMs: number,
  maxCatchUpTicks = MAX_CATCH_UP_TICKS,
): FixedTickAdvance {
  if (!Number.isFinite(tickDurationMs) || tickDurationMs <= 0) {
    throw new RangeError('Tick duration must be a positive finite number.');
  }
  if (!Number.isFinite(maxCatchUpTicks) || maxCatchUpTicks < 1) {
    throw new RangeError('Maximum catch-up ticks must be at least one.');
  }

  const elapsed = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : 0;
  const remainder = Number.isFinite(remainderMs) ? Math.max(0, remainderMs) : 0;
  const total = elapsed + remainder;
  const availableTicks = Math.floor(total / tickDurationMs);
  const tickCount = Math.min(availableTicks, Math.floor(maxCatchUpTicks));
  const remainderAfterTicks = total - (tickCount * tickDurationMs);

  return {
    tickCount,
    remainderMs: availableTicks > maxCatchUpTicks ? 0 : remainderAfterTicks,
  };
}
