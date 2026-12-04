import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { ModeCard } from '../components/ModeCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { SettingsToggle } from '../components/SettingsToggle';
import { colors, radii, spacing, typography } from '../theme/tokens';
import { useGameStore, type Difficulty, type GameMode, type SnakeSkin } from '../stores/gameStore';
import { useSettingsStore } from '../stores/settingsStore';
import { readProgressionSnapshot } from '../storage/progression';
import type { ProgressionSnapshot } from '../storage/progression';

const modes: { id: GameMode; title: string; description: string; accent: string }[] = [
  { id: 'classic', title: 'Classic', description: 'Classic Snake rules for focused runs.', accent: colors.primary },
  { id: 'pulse', title: 'Pulse', description: 'Beat events, combo scoring, and golden collectibles.', accent: '#8B9CFF' },
  { id: 'overdrive', title: 'Overdrive', description: 'Fast pace, obstacle field, and 1.5× scoring.', accent: '#FF9A68' },
];

const difficulties: { id: Difficulty; label: string; note: string }[] = [
  { id: 'easy', label: 'Easy', note: 'Relaxed pace' },
  { id: 'normal', label: 'Normal', note: 'Balanced' },
  { id: 'hard', label: 'Hard', note: 'Quick reflexes' },
];

const skins: { id: SnakeSkin; label: string; color: string; secondary: string; unlockId?: string }[] = [
  { id: 'classic-green', label: 'Classic Green', color: colors.primary, secondary: colors.primarySoft },
  { id: 'emerald-glow', label: 'Emerald Glow', color: '#24B989', secondary: '#9AF4D5' },
  { id: 'shadow', label: 'Shadow', color: '#828B85', secondary: '#D0D7D2' },
  { id: 'aurora-skin', label: 'Aurora', color: '#35C597', secondary: '#D3FFF1', unlockId: 'aurora-skin' },
  { id: 'coral-skin', label: 'Coral', color: '#F47D5A', secondary: '#FFE5D8', unlockId: 'coral-skin' },
  { id: 'prism-skin', label: 'Prism', color: '#A886F7', secondary: '#F4D8FF', unlockId: 'prism-skin' },
];

const EMPTY_PROGRESSION: ProgressionSnapshot = { achievementIds: [], unlockedItems: [] };

export function GameSetupScreen({ onBack, onStart, onBrowseMusic }: { onBack: () => void; onStart: () => void; onBrowseMusic: () => void }) {
  const mode = useGameStore((state) => state.mode);
  const difficulty = useGameStore((state) => state.difficulty);
  const skin = useGameStore((state) => state.skin);
  const hydrated = useGameStore((state) => state.hydrated);
  const setMode = useGameStore((state) => state.setMode);
  const setDifficulty = useGameStore((state) => state.setDifficulty);
  const setSkin = useGameStore((state) => state.setSkin);
  const [progression, setProgression] = useState(EMPTY_PROGRESSION);
  const soundEffects = useSettingsStore((state) => state.soundEffects);
  const backgroundMusic = useSettingsStore((state) => state.backgroundMusic);
  const vibration = useSettingsStore((state) => state.vibration);
  const setSoundEffects = useSettingsStore((state) => state.setSoundEffects);
  const setBackgroundMusic = useSettingsStore((state) => state.setBackgroundMusic);
  const setVibration = useSettingsStore((state) => state.setVibration);
  const selectedModeTitle = modes.find((item) => item.id === mode)?.title ?? 'Classic';

  useEffect(() => {
    void readProgressionSnapshot()
      .then(setProgression)
      .catch((error: unknown) => console.warn('Could not restore unlocked Snakeify cosmetics.', error));
  }, []);

  return (
    <AmbientBackground>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="GAME SETUP" onBack={onBack} />
        <Text style={styles.eyebrow}>MAKE THIS RUN YOURS</Text>
        <Text style={styles.title}>Set your pace.</Text>
        <Text style={styles.subtitle}>Your choices are saved on this device.</Text>

        <SectionTitle title="Game mode" />
        <View style={styles.modeList}>
          {modes.map((item) => (
            <ModeCard key={item.id} title={item.title} description={item.description} accent={item.accent} selected={mode === item.id} onPress={() => setMode(item.id)} />
          ))}
        </View>

        <SectionTitle title="Difficulty" />
        <View style={styles.optionRow}>
          {difficulties.map((item) => <Choice key={item.id} label={item.label} note={item.note} selected={difficulty === item.id} onPress={() => setDifficulty(item.id)} />)}
        </View>

        <SectionTitle title="Snake skin" />
        <View style={styles.skinRow}>
          {skins.map((item) => (
            <Pressable key={item.id} accessibilityRole="radio" accessibilityState={{ checked: skin === item.id, disabled: Boolean(item.unlockId && !progression.unlockedItems.some((unlock) => unlock.id === item.unlockId)) }} disabled={Boolean(item.unlockId && !progression.unlockedItems.some((unlock) => unlock.id === item.unlockId))} onPress={() => setSkin(item.id)} style={[styles.skinCard, skin === item.id && styles.selectedSkin, item.unlockId && !progression.unlockedItems.some((unlock) => unlock.id === item.unlockId) && styles.lockedSkin]}>
              <View style={styles.preview}>
                <View style={[styles.previewSegment, { backgroundColor: item.secondary }]} />
                <View style={[styles.previewSegment, { backgroundColor: item.color }]} />
                <View style={[styles.previewSegment, { backgroundColor: item.color }]} />
              </View>
              <Text style={styles.skinLabel}>{item.unlockId && !progression.unlockedItems.some((unlock) => unlock.id === item.unlockId) ? 'LOCKED' : item.label}</Text>
            </Pressable>
          ))}
        </View>

        <SectionTitle title="Audio & feel" />
        <View style={styles.toggles}>
          <SettingsToggle label="Sound effects" value={soundEffects} onValueChange={setSoundEffects} />
          <SettingsToggle label="Background music" value={backgroundMusic} onValueChange={setBackgroundMusic} />
          <SettingsToggle label="Vibration" value={vibration} onValueChange={setVibration} />
        </View>
        <Pressable accessibilityRole="button" onPress={onBrowseMusic} style={styles.musicButton}>
          <Text style={styles.musicButtonLabel}>BROWSE SOUNDTRACK  →</Text>
        </Pressable>

        {!hydrated ? <Text style={styles.notice}>Restoring your last setup…</Text> : null}
        <PrimaryButton title={`START ${selectedModeTitle.toUpperCase()} RUN  →`} onPress={onStart} disabled={!hydrated} style={styles.startButton} />
      </ScrollView>
    </AmbientBackground>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <Text style={styles.sectionTitle}>{title}</Text>;
}

function Choice({ label, note, selected, onPress }: { label: string; note: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected }} onPress={onPress} style={[styles.choice, selected && styles.selectedChoice]}>
      <Text style={[styles.choiceLabel, selected && styles.selectedChoiceLabel]}>{label}</Text>
      <Text style={styles.choiceNote}>{note}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xxl, flexGrow: 1 },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.5, marginTop: spacing.xl },
  title: { color: colors.textPrimary, fontSize: 34, lineHeight: 40, fontWeight: typography.weightBold, letterSpacing: -1.2, marginTop: spacing.xs },
  subtitle: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.xs },
  sectionTitle: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, marginTop: spacing.xl, marginBottom: spacing.sm },
  modeList: { gap: spacing.xs },
  optionRow: { flexDirection: 'row', gap: spacing.xs },
  choice: { flex: 1, minHeight: 68, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', padding: spacing.xs },
  selectedChoice: { borderColor: colors.primary, backgroundColor: colors.surfaceElevated },
  choiceLabel: { color: colors.textSecondary, fontSize: typography.caption, fontWeight: typography.weightBold },
  selectedChoiceLabel: { color: colors.primarySoft },
  choiceNote: { color: colors.textSecondary, fontSize: 8, marginTop: spacing.xxs, textAlign: 'center' },
  skinRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  skinCard: { flexGrow: 1, flexBasis: '31%', minHeight: 76, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', gap: spacing.xs, padding: spacing.xs },
  lockedSkin: { opacity: 0.48 },
  selectedSkin: { borderColor: colors.primary },
  preview: { flexDirection: 'row', gap: 3 },
  previewSegment: { width: 12, height: 12, borderRadius: 4 },
  skinLabel: { color: colors.textPrimary, fontSize: 9, fontWeight: typography.weightSemibold, textAlign: 'center' },
  toggles: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radii.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  notice: { color: colors.textSecondary, fontSize: typography.caption, lineHeight: 17, marginTop: spacing.md },
  musicButton: { minHeight: 48, justifyContent: 'center', alignItems: 'center', marginTop: spacing.xs },
  musicButtonLabel: { color: colors.primarySoft, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1 },
  startButton: { marginTop: spacing.xl },
});
