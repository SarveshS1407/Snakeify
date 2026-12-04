import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

export type GameModeId = 'classic' | 'pulse' | 'overdrive';

export function ModeCard({ title, description, accent, selected, onPress }: { title: string; description: string; accent: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} style={({ pressed }) => [styles.card, selected && { borderColor: accent }, pressed && styles.pressed]}>
      <View style={[styles.accent, { backgroundColor: accent }]} />
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <View style={[styles.indicator, selected && { backgroundColor: accent, borderColor: accent }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radii.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  pressed: { opacity: 0.85 },
  accent: { width: 4, height: 38, borderRadius: radii.pill },
  copy: { flex: 1 },
  title: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold },
  description: { color: colors.textSecondary, fontSize: typography.caption, marginTop: spacing.xxs },
  indicator: { width: 18, height: 18, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.textSecondary },
});
