import { StyleSheet, Switch, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/tokens';

export function SettingsToggle({ label, description, value, disabled = false, onValueChange }: { label: string; description?: string; value: boolean; disabled?: boolean; onValueChange: (value: boolean) => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.copy}>
        <Text style={styles.label}>{label}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      <Switch
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        disabled={disabled}
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={colors.textPrimary}
        style={disabled ? styles.disabled : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  copy: { flex: 1 },
  label: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightSemibold },
  description: { color: colors.textSecondary, fontSize: typography.caption, marginTop: spacing.xxs },
  disabled: { opacity: 0.6 },
});
