import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { StatCard } from '../components/StatCard';
import type { GameStats } from '../storage/stats';
import { useProfileStore } from '../stores/profileStore';
import { useGameStore, type SnakeSkin } from '../stores/gameStore';
import { achievementDefinitions } from '../progression/achievementRules';
import type { ProgressionSnapshot } from '../storage/progression';
import type { MusicTheme } from '../music/catalogue';
import { colors, radii, spacing, typography } from '../theme/tokens';

const skinLabels: Record<SnakeSkin, string> = {
  'classic-green': 'Classic Green',
  'emerald-glow': 'Emerald Glow',
  shadow: 'Shadow',
  'aurora-skin': 'Aurora',
  'coral-skin': 'Coral',
  'prism-skin': 'Prism',
};

const skinColors: Record<SnakeSkin, string> = {
  'classic-green': colors.primary,
  'emerald-glow': '#24B989',
  shadow: '#828B85',
  'aurora-skin': '#35C597',
  'coral-skin': '#F47D5A',
  'prism-skin': '#A886F7',
};

const themes: { id: MusicTheme | null; label: string; rewardId?: string; color: string; requirement?: string }[] = [
  { id: null, label: 'Soundtrack', color: colors.primary },
  { id: 'aurora', label: 'Aurora', rewardId: 'aurora', color: '#55E0B0', requirement: 'Collect 100 food' },
  { id: 'starlight', label: 'Starlight', rewardId: 'starlight', color: '#BFA8FF', requirement: 'Score 300 in one run' },
];

export function ProfileScreen({ stats, progression, onSettings }: { stats: GameStats; progression: ProgressionSnapshot; onSettings: () => void }) {
  const displayName = useProfileStore((state) => state.displayName);
  const setDisplayName = useProfileStore((state) => state.setDisplayName);
  const currentSkin = useGameStore((state) => state.skin);
  const setSkin = useGameStore((state) => state.setSkin);
  const selectedTheme = useGameStore((state) => state.selectedTheme);
  const setSelectedTheme = useGameStore((state) => state.setSelectedTheme);
  const unlockedAchievements = new Set(progression.achievementIds);
  const unlockedItems = new Set<string>(progression.unlockedItems.map((item) => item.id));
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(displayName);
  const initial = displayName.trim().charAt(0).toUpperCase() || 'P';

  const beginEdit = () => {
    setDraftName(displayName);
    setEditing(true);
  };

  const saveName = () => {
    setDisplayName(draftName);
    setEditing(false);
  };

  return (
    <AmbientBackground>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="PLAYER PROFILE" />
        <View style={styles.identity}>
          <View style={styles.avatar} accessibilityLabel={`${displayName} avatar`}><Text style={styles.avatarText}>{initial}</Text></View>
          <View style={styles.nameBlock}>
            {editing ? (
              <TextInput
                accessibilityLabel="Player name"
                autoCapitalize="words"
                maxLength={24}
                onChangeText={setDraftName}
                onSubmitEditing={saveName}
                returnKeyType="done"
                style={styles.nameInput}
                value={draftName}
              />
            ) : <Text style={styles.name}>{displayName}</Text>}
            <Text style={styles.eyebrow}>LOCAL PLAYER</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={editing ? saveName : beginEdit} style={styles.editButton}>
            <Text style={styles.editText}>{editing ? 'SAVE' : 'EDIT'}</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Your journey</Text>
        <View style={styles.statsRow}>
          <StatCard value={stats.gamesPlayed ? String(stats.gamesPlayed) : '—'} label="GAMES PLAYED" />
          <StatCard value={stats.gamesPlayed ? String(stats.bestScore) : '—'} label="PERSONAL BEST" />
          <StatCard value={stats.gamesPlayed ? String(stats.foodCollected) : '—'} label="FOOD" />
          <StatCard value={stats.gamesPlayed ? formatDuration(stats.totalPlaytimeMs) : '—'} label="PLAYTIME" />
        </View>

        <Text style={styles.sectionTitle}>Snake presets</Text>
        <Text style={styles.sectionDescription}>{skinLabels[currentSkin]} selected · tap an unlocked skin to equip it</Text>
        <View style={styles.skins}>
          {(Object.entries(skinLabels) as [SnakeSkin, string][]).map(([id, label]) => (
            <Pressable key={id} accessibilityRole="radio" accessibilityState={{ checked: currentSkin === id, disabled: !isUnlockableSkin(id) || !unlockedItems.has(id) }} disabled={isUnlockableSkin(id) && !unlockedItems.has(id)} onPress={() => setSkin(id)} style={[styles.skinChip, currentSkin === id && styles.selectedSkin, isUnlockableSkin(id) && !unlockedItems.has(id) && styles.lockedSkin]}>
              <View style={[styles.skinDot, { backgroundColor: skinColors[id] }]} />
              <Text style={styles.skinLabel}>{isUnlockableSkin(id) && !unlockedItems.has(id) ? 'LOCKED' : label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Theme palette</Text>
        <Text style={styles.sectionDescription}>Use the soundtrack’s palette or equip an earned theme.</Text>
        <View style={styles.themes}>
          {themes.map((theme) => {
            const locked = Boolean(theme.rewardId && !unlockedItems.has(theme.rewardId));
            return <Pressable key={theme.label} accessibilityRole="radio" accessibilityState={{ checked: selectedTheme === theme.id, disabled: locked }} disabled={locked} onPress={() => setSelectedTheme(theme.id)} style={[styles.themeChip, selectedTheme === theme.id && styles.selectedSkin, locked && styles.lockedSkin]}>
              <View style={[styles.skinDot, { backgroundColor: theme.color }]} />
              <Text style={styles.skinLabel}>{locked ? `${theme.label} · ${theme.requirement}` : theme.label}</Text>
            </Pressable>;
          })}
        </View>

        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.achievements}>
          {achievementDefinitions.map((achievement) => {
            const earned = unlockedAchievements.has(achievement.id);
            return <View key={achievement.id} style={styles.achievementRow}>
              <View style={styles.achievementCopy}>
                <Text style={styles.achievementTitle}>{achievement.title}</Text>
                <Text style={styles.sectionDescription}>{achievement.description} · Reward: {achievement.reward.id}</Text>
              </View>
              <Text style={[styles.achievementStatus, earned && styles.earnedStatus]}>{earned ? 'EARNED' : 'LOCKED'}</Text>
            </View>;
          })}
        </View>

        <View style={styles.settingsBlock}>
          <Text style={styles.sectionTitle}>Make it yours</Text>
          <Text style={styles.sectionDescription}>Audio, vibration, and visual preferences are saved on this device.</Text>
          <PrimaryButton title="SETTINGS  →" onPress={onSettings} style={styles.settingsButton} />
        </View>
      </ScrollView>
    </AmbientBackground>
  );
}

function isUnlockableSkin(skin: SnakeSkin): boolean {
  return skin === 'aurora-skin' || skin === 'coral-skin' || skin === 'prism-skin';
}

function formatDuration(durationMs: number): string {
  if (durationMs <= 0) return '—';
  const minutes = Math.floor(durationMs / 60_000);
  if (minutes < 1) return `${Math.max(1, Math.round(durationMs / 1000))}s`;
  const hours = Math.floor(minutes / 60);
  return hours === 0 ? `${minutes}m` : `${hours}h ${String(minutes % 60).padStart(2, '0')}m`;
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl },
  identity: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.xxl },
  avatar: { width: 68, height: 68, borderRadius: radii.pill, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.primary, fontSize: 27, fontWeight: typography.weightBold },
  nameBlock: { flex: 1 },
  name: { color: colors.textPrimary, fontSize: 22, fontWeight: typography.weightBold },
  nameInput: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, borderBottomColor: colors.primary, borderBottomWidth: 1, paddingVertical: spacing.xxs },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.2, marginTop: spacing.xxs },
  editButton: { minWidth: 48, minHeight: 40, alignItems: 'center', justifyContent: 'center' },
  editText: { color: colors.primarySoft, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 0.8 },
  sectionTitle: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, marginTop: spacing.xxl, marginBottom: spacing.sm },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  sectionDescription: { color: colors.textSecondary, fontSize: typography.caption, marginTop: -spacing.xs, marginBottom: spacing.md },
  skins: { gap: spacing.xs },
  skinChip: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  lockedSkin: { opacity: 0.5 },
  themes: { gap: spacing.xs },
  themeChip: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  selectedSkin: { borderColor: colors.primary },
  skinDot: { width: 14, height: 14, borderRadius: radii.pill },
  skinLabel: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightSemibold },
  achievements: { borderTopWidth: 1, borderTopColor: colors.border },
  achievementRow: { minHeight: 66, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: spacing.xs },
  achievementCopy: { flex: 1 },
  achievementTitle: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightBold },
  achievementStatus: { color: colors.textSecondary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 0.6 },
  earnedStatus: { color: colors.primary },
  settingsBlock: { marginTop: spacing.xs },
  settingsButton: { marginTop: spacing.xs },
});
