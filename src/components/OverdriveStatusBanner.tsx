import { StyleSheet, Text, View } from 'react-native';
import type { MusicThemeTokens } from '../theme/musicThemes';
import { radii, spacing, typography } from '../theme/tokens';

export function OverdriveStatusBanner({ theme }: { theme: MusicThemeTokens }) {
  return (
    <View accessibilityLabel="Overdrive mode. Fast movement, obstacles end the run, food scores one and a half times." style={[styles.container, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
      <View style={[styles.marker, { backgroundColor: theme.primary }]} />
      <View style={styles.copy}>
        <Text style={[styles.title, { color: theme.primary }]}>OVERDRIVE · 1.5× SCORE</Text>
        <Text style={[styles.detail, { color: theme.textSecondary }]}>Fast pace. Survive the obstacle field.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radii.md, borderWidth: 1, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, marginBottom: spacing.sm },
  marker: { width: 3, height: 28, borderRadius: radii.pill },
  copy: { gap: 2 },
  title: { fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 0.8 },
  detail: { fontSize: typography.micro },
});
