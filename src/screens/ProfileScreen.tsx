import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { StatCard } from '../components/StatCard';
import type { GameStats } from '../storage/stats';
import { useProfileStore } from '../stores/profileStore';
import { useGameStore, type SnakeSkin } from '../stores/gameStore';
import { colors, radii, spacing, typography } from '../theme/tokens';

const skinLabels: Record<SnakeSkin, string> = {
  'classic-green': 'Classic Green',
  'emerald-glow': 'Emerald Glow',
  shadow: 'Shadow',
};

export function ProfileScreen({ stats, onSettings }: { stats: GameStats; onSettings: () => void }) {
  const displayName = useProfileStore((state) => state.displayName);
  const setDisplayName = useProfileStore((state) => state.setDisplayName);
  const currentSkin = useGameStore((state) => state.skin);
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
        </View>

        <Text style={styles.sectionTitle}>Snake presets</Text>
        <Text style={styles.sectionDescription}>Available now · {skinLabels[currentSkin]} selected</Text>
        <View style={styles.skins}>
          {(Object.entries(skinLabels) as [SnakeSkin, string][]).map(([id, label]) => (
            <View key={id} style={[styles.skinChip, currentSkin === id && styles.selectedSkin]}>
              <View style={[styles.skinDot, { backgroundColor: skinColors[id] }]} />
              <Text style={styles.skinLabel}>{label}</Text>
            </View>
          ))}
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

const skinColors: Record<SnakeSkin, string> = {
  'classic-green': colors.primary,
  'emerald-glow': '#24B989',
  shadow: '#828B85',
};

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
  statsRow: { flexDirection: 'row', gap: spacing.sm },
  sectionDescription: { color: colors.textSecondary, fontSize: typography.caption, marginTop: -spacing.xs, marginBottom: spacing.md },
  skins: { gap: spacing.xs },
  skinChip: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  selectedSkin: { borderColor: colors.primary },
  skinDot: { width: 14, height: 14, borderRadius: radii.pill },
  skinLabel: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightSemibold },
  settingsBlock: { marginTop: spacing.xs },
  settingsButton: { marginTop: spacing.xs },
});
