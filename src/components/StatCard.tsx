import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

export function StatCard({ label, value, accessibilityLabel }: { label: string; value: string; accessibilityLabel?: string }) {
  return (
    <View style={styles.card} accessibilityLabel={accessibilityLabel ?? `${label}: ${value}`}>
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.sm, paddingHorizontal: spacing.xs, borderRadius: radii.md, backgroundColor: colors.surface },
  value: { color: colors.textPrimary, fontSize: 20, fontWeight: typography.weightBold, letterSpacing: -0.4 },
  label: { color: colors.textSecondary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 0.8, marginTop: spacing.xxs, textAlign: 'center' },
});
