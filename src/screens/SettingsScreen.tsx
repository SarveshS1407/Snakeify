import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { SettingsToggle } from '../components/SettingsToggle';
import { useSettingsStore } from '../stores/settingsStore';
import { colors, radii, spacing, typography } from '../theme/tokens';

export function SettingsScreen({ onBack }: { onBack: () => void }) {
  const hydrated = useSettingsStore((state) => state.hydrated);
  const soundEffects = useSettingsStore((state) => state.soundEffects);
  const backgroundMusic = useSettingsStore((state) => state.backgroundMusic);
  const vibration = useSettingsStore((state) => state.vibration);
  const visualEffects = useSettingsStore((state) => state.visualEffects);
  const setSoundEffects = useSettingsStore((state) => state.setSoundEffects);
  const setBackgroundMusic = useSettingsStore((state) => state.setBackgroundMusic);
  const setVibration = useSettingsStore((state) => state.setVibration);
  const setVisualEffects = useSettingsStore((state) => state.setVisualEffects);

  return (
    <AmbientBackground style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="SETTINGS" onBack={onBack} />
        <Text style={styles.eyebrow}>PREFERENCES</Text>
        <Text style={styles.title}>Make it yours.</Text>
        <Text style={styles.description}>Your preferences are saved on this device and ready for the related game features.</Text>
        <View style={styles.toggleGroup}>
          <SettingsToggle label="Sound effects" description="Short game sounds" value={soundEffects} disabled={!hydrated} onValueChange={setSoundEffects} />
          <SettingsToggle label="Background music" description="Music during a run" value={backgroundMusic} disabled={!hydrated} onValueChange={setBackgroundMusic} />
          <SettingsToggle label="Vibration" description="Haptic feedback" value={vibration} disabled={!hydrated} onValueChange={setVibration} />
          <SettingsToggle label="Visual effects" description="Ambient and collection effects" value={visualEffects} disabled={!hydrated} onValueChange={setVisualEffects} />
        </View>
        {!hydrated ? <Text style={styles.hydration}>Restoring saved preferences…</Text> : <Text style={styles.saved}>SAVED ON THIS DEVICE</Text>}
      </ScrollView>
    </AmbientBackground>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl },
  content: { flexGrow: 1, paddingBottom: spacing.xl },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.4, marginTop: spacing.xxl },
  title: { color: colors.textPrimary, fontSize: 38, lineHeight: 42, fontWeight: typography.weightBold, letterSpacing: -1.5, marginTop: spacing.md },
  description: { color: colors.textSecondary, fontSize: typography.body, lineHeight: 22, marginTop: spacing.md, marginBottom: spacing.xl },
  toggleGroup: { paddingHorizontal: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  hydration: { color: colors.textSecondary, fontSize: typography.micro, marginTop: spacing.md, textAlign: 'center' },
  saved: { color: colors.textSecondary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1, marginTop: spacing.md, textAlign: 'center' },
});
