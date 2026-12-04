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
          <StatCard value={hasGames ? formatDuration(stats.totalPlaytimeMs) : '—'} label="TOTAL PLAYTIME" />
          <StatCard value={stats.bestMode ?? '—'} label="BEST GAME MODE" />
          <StatCard value={hasGames ? String(stats.tracksCollected) : '—'} label="SOUNDTRACK FOODS" />
        </View>
        <Text style={styles.sectionTitle}>Recent games</Text>
        {stats.recentGames.length ? (
          <View style={styles.recentList}>
            {stats.recentGames.map((game) => (
              <View key={game.id} style={styles.recentRow}>
                <View style={styles.recentCopy}>
                  <Text style={styles.recentMode}>{game.mode.toUpperCase()}</Text>
                  <Text numberOfLines={2} style={styles.recentDate}>{formatDate(game.playedAt)} · {formatDuration(game.durationMs)} · {game.foodCollected} food · {game.tracksCollected} tracks</Text>
                </View>
                <Text style={styles.recentScore}>{game.score} PTS</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.empty}>Your first run will start your history.</Text>
        )}
      </ScrollView>
    </AmbientBackground>
  );
}

function formatDate(value: string): string {
  const date = new Date(`${value.replace(' ', 'T')}Z`);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDuration(durationMs: number): string {
  if (durationMs <= 0) return '—';
  const totalMinutes = Math.floor(durationMs / 60_000);
  if (totalMinutes < 1) return `${Math.max(1, Math.round(durationMs / 1000))}s`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours ? `${hours}h ${String(minutes).padStart(2, '0')}m` : `${minutes}m`;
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
  recentCopy: { flex: 1, minWidth: 0, paddingRight: spacing.sm },
  recentMode: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightBold, letterSpacing: 0.7 },
  recentDate: { color: colors.textSecondary, fontSize: typography.micro, marginTop: spacing.xxs },
  recentScore: { color: colors.primarySoft, fontSize: typography.caption, fontWeight: typography.weightBold },
});
