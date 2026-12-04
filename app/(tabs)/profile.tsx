import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AmbientBackground } from '../../src/components/AmbientBackground';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { colors, radii, spacing, typography } from '../../src/theme/tokens';

export default function ProfileRoute() {
  return (
    <AmbientBackground style={styles.screen}>
      <ScreenHeader title="PLAYER PROFILE" />
      <View style={styles.content}>
        <View style={styles.avatar}><Text style={styles.avatarText}>S</Text></View>
        <Text style={styles.eyebrow}>PROFILE PREVIEW</Text>
        <Text style={styles.title}>Your story is{`\n`}taking shape.</Text>
        <Text style={styles.description}>Your games, best score, and unlocked skins will live here.</Text>
        <PrimaryButton title="SETTINGS  →" onPress={() => router.push('/settings')} />
      </View>
    </AmbientBackground>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl },
  content: { flex: 1, justifyContent: 'center' },
  avatar: { width: 72, height: 72, borderRadius: radii.pill, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl },
  avatarText: { color: colors.primary, fontSize: 28, fontWeight: typography.weightBold },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.4 },
  title: { color: colors.textPrimary, fontSize: 38, lineHeight: 42, fontWeight: typography.weightBold, letterSpacing: -1.5, marginTop: spacing.md },
  description: { color: colors.textSecondary, fontSize: typography.body, lineHeight: 22, marginTop: spacing.md, marginBottom: spacing.xl },
});
