import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { ModeCard, type GameModeId } from '../components/ModeCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { SnakeifyLogo } from '../components/SnakeifyLogo';
import { StatCard } from '../components/StatCard';
import { colors, elevation, radii, spacing, typography } from '../theme/tokens';
import type { GameStats } from '../storage/stats';

const modeOptions: { id: GameModeId; title: string; description: string; accent: string }[] = [
  { id: 'classic', title: 'Classic', description: 'A familiar game, one bite at a time.', accent: colors.primary },
  { id: 'pulse', title: 'Pulse', description: 'A music-led twist on every run.', accent: '#8B9CFF' },
  { id: 'overdrive', title: 'Overdrive', description: 'A faster challenge for sharp reflexes.', accent: '#FF9A68' },
];

export function HomeScreen({ stats, selectedMode, playerInitial, onSelectMode, onPlay, onProfile }: {
  stats: GameStats;
  selectedMode: GameModeId;
  playerInitial: string;
  onSelectMode: (mode: GameModeId) => void;
  onPlay: () => void;
  onProfile: () => void;
}) {
  const currentMode = modeOptions.find((mode) => mode.id === selectedMode) ?? modeOptions[0];

  return (
    <AmbientBackground>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <SnakeifyLogo />
          <Pressable onPress={onProfile} accessibilityRole="button" accessibilityLabel="Open profile" style={styles.avatar}>
            <Text style={styles.avatarText}>{playerInitial}</Text>
          </Pressable>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.eyebrow}>GOOD TO SEE YOU</Text>
          <Text style={styles.welcomeText}>Your music.{`\n`}Your moves.</Text>
          <Text style={styles.supporting}>Find your rhythm, one run at a time.</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroCopy}>
            <Text style={styles.heroEyebrow}>READY WHEN YOU ARE</Text>
            <Text style={styles.heroTitle}>Take the{`\n`}long way.</Text>
            <Text style={styles.selectedMode}>SELECTED MODE · {currentMode.title.toUpperCase()}</Text>
          </View>
          <SnakeTrail />
          <PrimaryButton title="PLAY  →" onPress={onPlay} style={styles.playButton} />
        </View>

        <View style={styles.statsHeading}>
          <Text style={styles.sectionTitle}>Your stats</Text>
          <Text style={styles.sectionNote}>{stats.gamesPlayed > 0 ? 'ALL TIME' : 'YOUR STORY STARTS HERE'}</Text>
        </View>
        <View style={styles.statsRow}>
          <StatCard value={stats.gamesPlayed ? String(stats.bestScore) : '—'} label="PERSONAL BEST" />
          <StatCard value={stats.gamesPlayed ? String(stats.gamesPlayed) : '—'} label="GAMES PLAYED" />
          <StatCard value="—" label="CURRENT STREAK" accessibilityLabel="Current streak: no data yet" />
        </View>

        <View style={styles.modesHeading}>
          <Text style={styles.sectionTitle}>Choose your mood</Text>
          <Text style={styles.sectionNote}>THREE WAYS TO PLAY</Text>
        </View>
        <View style={styles.modes}>
          {modeOptions.map((mode) => (
            <ModeCard
              key={mode.id}
              title={mode.title}
              description={mode.description}
              accent={mode.accent}
              selected={selectedMode === mode.id}
              onPress={() => onSelectMode(mode.id)}
            />
          ))}
        </View>

        <Text style={styles.footer}>BUILT FOR ONE MORE RUN</Text>
      </ScrollView>
    </AmbientBackground>
  );
}

function SnakeTrail() {
  return (
    <View pointerEvents="none" style={styles.trail} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={[styles.trailLine, { width: 148, transform: [{ rotate: '-15deg' }] }]} />
      {[
        { left: 13, top: 51, opacity: 0.38, size: 12 },
        { left: 43, top: 42, opacity: 0.58, size: 14 },
        { left: 74, top: 34, opacity: 0.78, size: 16 },
        { left: 106, top: 26, opacity: 1, size: 20 },
      ].map((point, index) => <View key={index} style={[styles.trailDot, point]} />)}
      <View style={styles.spark} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl, flexGrow: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  avatar: { width: 40, height: 40, borderRadius: radii.pill, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  avatarText: { color: colors.primary, fontSize: typography.body, fontWeight: typography.weightBold },
  welcome: { marginTop: spacing.xxl },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.8 },
  welcomeText: { color: colors.textPrimary, fontSize: 38, lineHeight: 42, fontWeight: typography.weightBold, letterSpacing: -1.8, marginTop: spacing.sm },
  supporting: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.xs },
  hero: { position: 'relative', overflow: 'hidden', backgroundColor: colors.surfaceElevated, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.border, marginTop: spacing.xl, padding: spacing.xl, ...elevation.card },
  heroCopy: { minHeight: 126 },
  heroEyebrow: { color: colors.primarySoft, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.3 },
  heroTitle: { color: colors.textPrimary, fontSize: 30, lineHeight: 34, fontWeight: typography.weightBold, letterSpacing: -1.2, marginTop: spacing.xs },
  selectedMode: { color: colors.textSecondary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 1.2, marginTop: spacing.md },
  trail: { position: 'absolute', width: 180, height: 100, top: 23, right: -6 },
  trailLine: { position: 'absolute', height: 6, borderRadius: radii.pill, backgroundColor: colors.primary, left: 15, top: 45, opacity: 0.4 },
  trailDot: { position: 'absolute', borderRadius: radii.pill, backgroundColor: colors.primary },
  spark: { position: 'absolute', width: 7, height: 7, borderRadius: radii.pill, backgroundColor: colors.primarySoft, top: 15, right: 24 },
  playButton: { minHeight: 58, ...elevation.card },
  statsHeading: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: spacing.xl, marginBottom: spacing.sm },
  sectionTitle: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, letterSpacing: -0.2 },
  sectionNote: { color: colors.textSecondary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 1 },
  statsRow: { flexDirection: 'row', alignItems: 'stretch', gap: spacing.xs },
  modesHeading: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: spacing.xl, marginBottom: spacing.sm },
  modes: { gap: spacing.xs },
  footer: { color: colors.textSecondary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 1.4, textAlign: 'center', marginTop: spacing.xxl },
});
