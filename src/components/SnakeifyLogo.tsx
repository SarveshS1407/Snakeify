import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/tokens';

export function SnakeifyLogo({ compact = false, size = 28 }: { compact?: boolean; size?: number }) {
  const scale = size / 28;
  return (
    <View style={styles.row} accessibilityLabel="Snakeify">
      <View style={[styles.mark, { width: size, height: size }]}>
        <View style={[styles.markStem, { left: 3 * scale, top: 7 * scale, width: 21 * scale, height: 13 * scale, borderWidth: 3 * scale, borderRadius: 9 * scale }]} />
        <View style={[styles.markHead, { right: 0, top: 2 * scale, width: 10 * scale, height: 10 * scale, borderRadius: 5 * scale }]} />
        <View style={[styles.markDot, { left: 3 * scale, bottom: 3 * scale, width: 6 * scale, height: 6 * scale, borderRadius: 3 * scale }]} />
      </View>
      {!compact && <Text style={[styles.wordmark, { fontSize: size * 0.72 }]}>snakeify</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  mark: { width: 28, height: 28, position: 'relative' },
  markStem: { position: 'absolute', left: 3, top: 7, width: 21, height: 13, borderWidth: 3, borderColor: colors.primary, borderRadius: 9, transform: [{ rotate: '-30deg' }] },
  markHead: { position: 'absolute', right: 0, top: 2, width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primarySoft },
  markDot: { position: 'absolute', left: 3, bottom: 3, width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary },
  wordmark: { color: colors.textPrimary, fontSize: 20, fontWeight: typography.weightHeavy, letterSpacing: -0.8 },
});
