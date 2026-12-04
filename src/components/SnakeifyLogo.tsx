import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/tokens';

export function SnakeifyLogo({ compact = false }: { compact?: boolean }) {
  return (
    <View style={styles.row} accessibilityLabel="Snakeify">
      <View style={styles.mark}>
        <View style={styles.markStem} />
        <View style={styles.markHead} />
        <View style={styles.markDot} />
      </View>
      {!compact && <Text style={styles.wordmark}>snakeify</Text>}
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
