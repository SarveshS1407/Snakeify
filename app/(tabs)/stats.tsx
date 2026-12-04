import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AmbientBackground } from '../../src/components/AmbientBackground';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { StatCard } from '../../src/components/StatCard';
import { colors, spacing, typography } from '../../src/theme/tokens';

export default function StatsRoute() {
  return (
    <AmbientBackground>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="YOUR STATISTICS" />
        <Text style={styles.title}>Every run{`\n`}counts.</Text>
        <Text style={styles.description}>Your game history and milestones will appear here.</Text>
        <View style={styles.grid}>
          <StatCard value="—" label="PERSONAL BEST" />
          <StatCard value="—" label="GAMES PLAYED" />
          <StatCard value="—" label="FOOD COLLECTED" />
          <StatCard value="—" label="TOTAL PLAYTIME" />
        </View>
        <Text style={styles.sectionTitle}>Recent games</Text>
        <Text style={styles.empty}>Your first run will start your history.</Text>
      </ScrollView>
    </AmbientBackground>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl },
  title: { color: colors.textPrimary, fontSize: 38, lineHeight: 42, fontWeight: typography.weightBold, letterSpacing: -1.8, marginTop: spacing.xxl },
  description: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xl },
  sectionTitle: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, marginTop: spacing.xxl },
  empty: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.md, padding: spacing.lg, borderWidth: 1, borderColor: colors.border, borderRadius: 16 },
});
