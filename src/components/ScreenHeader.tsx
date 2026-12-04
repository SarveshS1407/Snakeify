import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ReactNode } from 'react';
import { colors, layout, spacing, typography } from '../theme/tokens';

export function ScreenHeader({ title, onBack, right }: { title: string; onBack?: () => void; right?: ReactNode }) {
  return (
    <View style={styles.header}>
      {onBack ? <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Go back" style={styles.back}><Text style={styles.backText}>‹</Text></Pressable> : <View style={styles.side} />}
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <View style={right ? styles.rightSide : styles.side}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { minHeight: layout.headerHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  side: { width: 44, alignItems: 'flex-end', justifyContent: 'center' },
  rightSide: { alignItems: 'flex-end', justifyContent: 'center' },
  back: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  backText: { color: colors.textPrimary, fontSize: 32, lineHeight: 36, marginTop: -4 },
  title: { flex: 1, textAlign: 'center', color: colors.textSecondary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.4 },
});
