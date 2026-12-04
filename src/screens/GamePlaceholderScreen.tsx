import { StyleSheet, Text, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { colors, spacing, typography } from '../theme/tokens';

export function GamePlaceholderScreen({ onBack }: { onBack: () => void }) {
  return (
    <AmbientBackground style={styles.screen}>
      <ScreenHeader title="GAME PREVIEW" onBack={onBack} />
      <View style={styles.content}>
        <Text style={styles.eyebrow}>PHASE 1 DEVELOPMENT PLACEHOLDER</Text>
        <Text style={styles.title}>Your next run{`\n`}starts here.</Text>
        <Text style={styles.description}>Game setup is being prepared. Classic, Pulse, and Overdrive settings will be ready before this screen launches gameplay.</Text>
        <PrimaryButton title="BACK TO HOME" onPress={onBack} />
      </View>
    </AmbientBackground>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: spacing.xl },
  content: { flex: 1, justifyContent: 'center' },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.4 },
  title: { color: colors.textPrimary, fontSize: 40, lineHeight: 44, fontWeight: typography.weightBold, letterSpacing: -1.5, marginTop: spacing.md },
  description: { color: colors.textSecondary, fontSize: typography.body, lineHeight: 22, marginTop: spacing.md, marginBottom: spacing.xl },
});
