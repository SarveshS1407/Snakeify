import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

export function PrimaryButton({ title, onPress, disabled = false, style, backgroundColor = colors.primary, textColor = colors.background }: { title: string; onPress: () => void; disabled?: boolean; style?: ViewStyle; backgroundColor?: string; textColor?: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor }, pressed && styles.pressed, disabled && styles.disabled, style]}
    >
      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 54, borderRadius: radii.md, paddingHorizontal: spacing.xl, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.45 },
  title: { color: colors.background, fontSize: typography.caption, fontWeight: typography.weightHeavy, letterSpacing: 1.1 },
});
