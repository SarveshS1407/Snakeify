import { StyleSheet, Text, View } from 'react-native';
import type { PulseEvent } from '../game/pulse';
import type { MusicThemeTokens } from '../theme/musicThemes';
import { radii, spacing, typography } from '../theme/tokens';

const eventCopy: Record<PulseEvent['kind'], { title: string; detail: string }> = {
  surge: { title: 'SURGE', detail: 'Movement speeds up' },
  'double-score': { title: 'DOUBLE SCORE', detail: 'Food is worth 2×' },
  'golden-food': { title: 'GOLDEN BEAT', detail: 'Golden food is worth 3×' },
  chill: { title: 'CHILL', detail: 'Movement eases' },
};

export function PulseStatusBanner({ event, combo, theme }: { event: PulseEvent | null; combo: number; theme: MusicThemeTokens }) {
  if (!event && combo === 0) return null;
  const activeCopy = event ? eventCopy[event.kind] : null;
  const label = [activeCopy?.title, activeCopy?.detail, combo > 0 ? `Combo ${combo}` : null].filter(Boolean).join('. ');
  return (
    <View accessibilityLabel={label} style={[styles.container, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
      <View style={styles.copy}>
        <Text style={[styles.title, { color: event?.kind === 'golden-food' ? '#FFD66B' : theme.primary }]}>{activeCopy?.title ?? `COMBO ×${combo}`}</Text>
        <Text style={[styles.detail, { color: theme.textSecondary }]}>{activeCopy?.detail ?? 'Keep collecting to extend it'}</Text>
      </View>
      {event ? <Text style={[styles.timer, { color: theme.textPrimary }]}>{String(event.ticksRemaining).padStart(2, '0')}</Text> : null}
      {combo > 0 ? <Text style={[styles.combo, { color: theme.primarySoft }]}>×{combo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radii.md, borderWidth: 1, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, marginBottom: spacing.sm },
  copy: { flex: 1, gap: 2 },
  title: { fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 0.8 },
  detail: { fontSize: typography.micro },
  timer: { fontSize: typography.caption, fontWeight: typography.weightBold, fontVariant: ['tabular-nums'] },
  combo: { fontSize: typography.caption, fontWeight: typography.weightBold },
});
