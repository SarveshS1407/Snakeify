import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { StatCard } from '../components/StatCard';
import type { GameStats } from '../storage/stats';
import { colors, spacing, typography } from '../theme/tokens';

export function StatisticsScreen({ stats, error }: { stats: GameStats; error: string | null }) {
  const hasGames = stats.gamesPlayed > 0;

  return (
    <AmbientBackground>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="YOUR STATISTICS" />
        <Text style={styles.title}>Every run{`\n`}counts.</Text>
        <Text style={styles.description}>{hasGames ? 'A little more progress with every run.' : 'Your game history and milestones will appear here.'}</Text>
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <View style={styles.grid}>
          <StatCard value={hasGames ? String(stats.bestScore) : '—'} label="PERSONAL BEST" />
          <StatCard value={hasGames ? String(stats.gamesPlayed) : '—'} label="GAMES PLAYED" />
          <StatCard value={hasGames ? String(stats.foodCollected) : '—'} label="FOOD COLLECTED" />
          <StatCard value="—" label="TOTAL PLAYTIME" accessibilityLabel="Total playtime: not tracked yet" />
          <StatCard value={stats.bestMode ?? '—'} label="BEST GAME MODE" />
        </View>
        <Text style={styles.sectionTitle}>Recent games</Text>
        {stats.recentGames.length ? (
          <View style={styles.recentList}>
            {stats.recentGames.map((game) => (
              <View key={game.id} style={styles.recentRow}>
                <View>
                  <Text style={styles.recentMode}>{game.mode.toUpperCase()}</Text>
                  <Text style={styles.recentDate}>{formatDate(game.playedAt)}</Text>
                </View>
                <Text style={styles.recentScore}>{game.score} PTS</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.empty}>Your first run will start your history.</Text>
        )}
        <Text style={styles.footnote}>Playtime will appear here when session timing is added.</Text>
      </ScrollView>
    </AmbientBackground>
  );
}

function formatDate(value: string): string {
  const date = new Date(`${value.replace(' ', 'T')}Z`);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl },
  title: { color: colors.textPrimary, fontSize: 38, lineHeight: 42, fontWeight: typography.weightBold, letterSpacing: -1.8, marginTop: spacing.xxl },
  description: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.sm },
  error: { color: colors.danger, fontSize: typography.caption, marginTop: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xl },
  sectionTitle: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, marginTop: spacing.xxl },
  empty: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.md, padding: spacing.lg, borderWidth: 1, borderColor: colors.border, borderRadius: 16 },
  recentList: { marginTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  recentRow: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.border },
  recentMode: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightBold, letterSpacing: 0.7 },
  recentDate: { color: colors.textSecondary, fontSize: typography.micro, marginTop: spacing.xxs },
  recentScore: { color: colors.primarySoft, fontSize: typography.caption, fontWeight: typography.weightBold },
  footnote: { color: colors.textSecondary, fontSize: typography.micro, marginTop: spacing.md },
});
