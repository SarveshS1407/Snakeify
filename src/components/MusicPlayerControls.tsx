import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { getArtworkAsset } from '../music/assets';
import type { TrackMetadata } from '../music/catalogue';
import type { PlaybackSnapshot } from '../music/types';
import { colors, radii, spacing, typography } from '../theme/tokens';

type Props = {
  track: TrackMetadata;
  snapshot: PlaybackSnapshot;
  enabled: boolean;
  volume: number;
  error: string | null;
  onToggle: () => void;
  onSkip: (direction: 'next' | 'previous') => void;
  onSeek: (offset: number) => void;
  onVolumeChange: (volume: number) => void;
};

export function MusicPlayerControls({ track, snapshot, enabled, volume, error, onToggle, onSkip, onSeek, onVolumeChange }: Props) {
  const artwork = getArtworkAsset(track.artworkAsset);
  const progress = snapshot.duration > 0 ? Math.min(1, snapshot.currentTime / snapshot.duration) : 0;
  const playing = snapshot.phase === 'playing';

  return (
    <View style={styles.card}>
      <View style={styles.trackRow}>
        {artwork ? <Image source={artwork} style={styles.cover} resizeMode="cover" /> : null}
        <View style={styles.trackCopy}>
          <Text style={styles.eyebrow}>NOW PLAYING</Text>
          <Text style={styles.trackTitle} numberOfLines={1}>{track.title}</Text>
          <Text style={styles.artist} numberOfLines={1}>{track.artist} · {track.album}</Text>
        </View>
        <Text style={styles.phase}>{playing ? 'LIVE' : snapshot.phase.toUpperCase()}</Text>
      </View>

      <View accessibilityLabel="Playback progress" accessibilityValue={{ min: 0, max: snapshot.duration, now: snapshot.currentTime }} style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
      <View style={styles.timeRow}>
        <Text style={styles.time}>{formatTime(snapshot.currentTime)}</Text>
        <Text style={styles.time}>{formatTime(snapshot.duration || track.durationSeconds)}</Text>
      </View>

      <View style={styles.transportRow}>
        <ControlButton label="Back 10 seconds" text="−10" disabled={!enabled} onPress={() => onSeek(-10)} />
        <ControlButton label="Previous track" text="|◀" disabled={!enabled} onPress={() => onSkip('previous')} />
        <Pressable accessibilityRole="button" accessibilityLabel={playing ? 'Pause music' : 'Play music'} disabled={!enabled} onPress={onToggle} style={[styles.primaryControl, !enabled && styles.disabled]}>
          <Text style={styles.primaryControlText}>{playing ? 'Ⅱ' : '▶'}</Text>
        </Pressable>
        <ControlButton label="Next track" text="▶|" disabled={!enabled} onPress={() => onSkip('next')} />
        <ControlButton label="Forward 10 seconds" text="+10" disabled={!enabled} onPress={() => onSeek(10)} />
      </View>

      <View style={styles.volumeRow}>
        <Text style={styles.volumeLabel}>VOLUME</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Decrease music volume" onPress={() => onVolumeChange(Math.max(0, volume - 0.1))} style={styles.volumeButton}><Text style={styles.volumeButtonText}>−</Text></Pressable>
        <View style={styles.volumeTrack}><View style={[styles.volumeFill, { width: `${volume * 100}%` }]} /></View>
        <Pressable accessibilityRole="button" accessibilityLabel="Increase music volume" onPress={() => onVolumeChange(Math.min(1, volume + 0.1))} style={styles.volumeButton}><Text style={styles.volumeButtonText}>+</Text></Pressable>
        <Text style={styles.volumeValue}>{Math.round(volume * 100)}%</Text>
      </View>
      {!enabled ? <Text style={styles.message}>Background music is off in Settings.</Text> : null}
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
    </View>
  );
}

function ControlButton({ label, text, disabled, onPress }: { label: string; text: string; disabled: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress} style={[styles.control, disabled && styles.disabled]}><Text style={styles.controlText}>{text}</Text></Pressable>;
}

function formatTime(value: number): string {
  const seconds = Math.floor(Math.max(0, value));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderRadius: radii.lg, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border, marginTop: spacing.md },
  trackRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  cover: { width: 48, height: 48, borderRadius: radii.sm },
  trackCopy: { flex: 1, minWidth: 0 },
  eyebrow: { color: colors.primary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 1 },
  trackTitle: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightBold, marginTop: 2 },
  artist: { color: colors.textSecondary, fontSize: typography.micro, marginTop: 2 },
  phase: { color: colors.textSecondary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 0.8 },
  progressTrack: { height: 4, overflow: 'hidden', borderRadius: radii.pill, backgroundColor: colors.border, marginTop: spacing.md },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: radii.pill },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  time: { color: colors.textSecondary, fontSize: 9, fontVariant: ['tabular-nums'] },
  transportRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  control: { width: 38, height: 38, justifyContent: 'center', alignItems: 'center', borderRadius: radii.pill, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  controlText: { color: colors.textPrimary, fontSize: 11, fontWeight: typography.weightBold },
  primaryControl: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center', borderRadius: radii.pill, backgroundColor: colors.primary },
  primaryControlText: { color: colors.background, fontSize: 19, fontWeight: typography.weightBold },
  disabled: { opacity: 0.42 },
  volumeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.md },
  volumeLabel: { color: colors.textSecondary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 0.8, marginRight: 'auto' },
  volumeButton: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderRadius: radii.pill, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  volumeButtonText: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold },
  volumeTrack: { width: 56, height: 4, borderRadius: radii.pill, backgroundColor: colors.border, overflow: 'hidden' },
  volumeFill: { height: '100%', backgroundColor: colors.primary },
  volumeValue: { width: 30, color: colors.textSecondary, fontSize: 9, textAlign: 'right', fontVariant: ['tabular-nums'] },
  message: { color: colors.textSecondary, fontSize: typography.micro, marginTop: spacing.sm },
  error: { color: '#FF8A80', fontSize: typography.micro, marginTop: spacing.sm },
});
