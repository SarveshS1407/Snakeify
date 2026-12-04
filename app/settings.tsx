import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { AmbientBackground } from '../src/components/AmbientBackground';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { ScreenHeader } from '../src/components/ScreenHeader';
import { colors, spacing, typography } from '../src/theme/tokens';

export default function SettingsRoute() {
  return (
    <AmbientBackground style={styles.screen}>
      <ScreenHeader title="SETTINGS" onBack={() => router.replace('/(tabs)/profile')} />
      <View style={styles.content}>
        <Text style={styles.eyebrow}>PREFERENCES</Text>
        <Text style={styles.title}>Make it yours.</Text>
        <Text style={styles.description}>Sound, music, vibration, and visual effect controls are coming in the next settings milestone.</Text>
        <PrimaryButton title="BACK TO PROFILE" onPress={() => router.replace('/(tabs)/profile')} />
      </View>
    </AmbientBackground>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl },
  content: { flex: 1, justifyContent: 'center' },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.4 },
  title: { color: colors.textPrimary, fontSize: 38, lineHeight: 42, fontWeight: typography.weightBold, letterSpacing: -1.5, marginTop: spacing.md },
  description: { color: colors.textSecondary, fontSize: typography.body, lineHeight: 22, marginTop: spacing.md, marginBottom: spacing.xl },
});
