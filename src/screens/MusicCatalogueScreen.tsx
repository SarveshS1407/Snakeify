import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AmbientBackground } from '../components/AmbientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { useGameStore } from '../stores/gameStore';
import { filterTracks, musicCatalogue, type MusicMood, type TrackMetadata } from '../music/catalogue';
import { colors, radii, spacing, typography } from '../theme/tokens';

const moods: Array<MusicMood | 'All'> = ['All', 'Ambient', 'Focus', 'Energy', 'Warm', 'Night'];

export function MusicCatalogueScreen({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState('');
  const [mood, setMood] = useState<MusicMood | 'All'>('All');
  const selectedTrackId = useGameStore((state) => state.selectedTrackId);
  const setSelectedTrackId = useGameStore((state) => state.setSelectedTrackId);
  const selectedTrack = musicCatalogue.find((track) => track.id === selectedTrackId) ?? null;
  const tracks = useMemo(() => filterTracks(musicCatalogue, query, mood), [mood, query]);

  return (
    <AmbientBackground>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <ScreenHeader title="MUSIC CATALOGUE" onBack={onBack} />
        <Text style={styles.eyebrow}>SNAKEIFY ORIGINAL DEMOS</Text>
        <Text style={styles.title}>Find your{`\n`}next feeling.</Text>
        <Text style={styles.subtitle}>A local sample catalogue for future music journeys.</Text>

        <TextInput
          accessibilityLabel="Search music catalogue"
          autoCapitalize="none"
          onChangeText={setQuery}
          placeholder="Search tracks, artists, albums"
          placeholderTextColor={colors.textSecondary}
          returnKeyType="search"
          style={styles.search}
          value={query}
        />

        <ScrollView horizontal contentContainerStyle={styles.moodList} showsHorizontalScrollIndicator={false}>
          {moods.map((item) => (
            <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: mood === item }} onPress={() => setMood(item)} style={[styles.moodChip, mood === item && styles.activeMood]}>
              <Text style={[styles.moodText, mood === item && styles.activeMoodText]}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {selectedTrack ? (
          <View style={styles.selection}>
            <AlbumArtwork track={selectedTrack} size={94} />
            <View style={styles.selectionCopy}>
              <Text style={styles.selectionEyebrow}>SELECTED SOUNDTRACK</Text>
              <Text style={styles.selectionTitle} numberOfLines={1}>{selectedTrack.title}</Text>
              <Text style={styles.selectionArtist} numberOfLines={1}>{selectedTrack.artist} · {selectedTrack.album}</Text>
            </View>
          </View>
        ) : null}

        <Text style={styles.sectionTitle}>{tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}</Text>
        {tracks.map((track) => (
          <TrackRow key={track.id} track={track} selected={selectedTrackId === track.id} onPress={() => setSelectedTrackId(track.id)} />
        ))}
        {!tracks.length ? <Text style={styles.empty}>No demos match that search. Try another title or mood.</Text> : null}

        <View style={styles.disclosure}>
          <Text style={styles.disclosureTitle}>Audio preview unavailable</Text>
          <Text style={styles.disclosureBody}>These entries are original Snakeify demo metadata only. No recordings or album artwork files are included yet, so selecting a track saves your choice without claiming playback.</Text>
        </View>
      </ScrollView>
    </AmbientBackground>
  );
}

function TrackRow({ track, selected, onPress }: { track: TrackMetadata; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} style={[styles.trackRow, selected && styles.selectedTrack]}>
      <AlbumArtwork track={track} size={52} />
      <View style={styles.trackCopy}>
        <Text style={styles.trackTitle} numberOfLines={1}>{track.title}</Text>
        <Text style={styles.trackMeta} numberOfLines={1}>{track.artist} · {track.album}</Text>
      </View>
      <Text style={styles.duration}>{formatDuration(track.durationSeconds)}</Text>
    </Pressable>
  );
}

function AlbumArtwork({ track, size }: { track: TrackMetadata; size: number }) {
  return (
    <View accessibilityLabel={`${track.album} demo artwork`} style={[styles.artwork, { width: size, height: size, backgroundColor: track.artworkColor }]}>
      <View style={[styles.artworkOrb, { backgroundColor: `${track.artworkColor}CC` }]} />
      <View style={styles.artworkLine} />
      <Text style={[styles.artworkMark, { fontSize: Math.max(9, size * 0.14) }]}>S</Text>
    </View>
  );
}

function formatDuration(value: number): string {
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xxl },
  eyebrow: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1.4, marginTop: spacing.xxl },
  title: { color: colors.textPrimary, fontSize: 36, lineHeight: 40, fontWeight: typography.weightBold, letterSpacing: -1.3, marginTop: spacing.xs },
  subtitle: { color: colors.textSecondary, fontSize: typography.body, lineHeight: 20, marginTop: spacing.xs },
  search: { minHeight: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: spacing.md, color: colors.textPrimary, fontSize: typography.body, marginTop: spacing.xl },
  moodList: { gap: spacing.xs, paddingVertical: spacing.md },
  moodChip: { minHeight: 34, paddingHorizontal: spacing.md, justifyContent: 'center', borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  activeMood: { backgroundColor: colors.primary, borderColor: colors.primary },
  moodText: { color: colors.textSecondary, fontSize: typography.caption, fontWeight: typography.weightSemibold },
  activeMoodText: { color: colors.background },
  selection: { minHeight: 116, flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, backgroundColor: colors.surfaceElevated, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, marginTop: spacing.xs },
  selectionCopy: { flex: 1 },
  selectionEyebrow: { color: colors.primary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 1 },
  selectionTitle: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, marginTop: spacing.xs },
  selectionArtist: { color: colors.textSecondary, fontSize: typography.caption, marginTop: spacing.xxs },
  sectionTitle: { color: colors.textPrimary, fontSize: typography.body, fontWeight: typography.weightBold, marginTop: spacing.xl, marginBottom: spacing.xs },
  trackRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs, borderBottomWidth: 1, borderBottomColor: colors.border },
  selectedTrack: { backgroundColor: colors.surfaceElevated, borderRadius: radii.sm, paddingHorizontal: spacing.xs, borderBottomColor: 'transparent' },
  trackCopy: { flex: 1, minWidth: 0 },
  trackTitle: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightSemibold },
  trackMeta: { color: colors.textSecondary, fontSize: typography.micro, marginTop: spacing.xxs },
  duration: { color: colors.textSecondary, fontSize: typography.micro, fontVariant: ['tabular-nums'] },
  artwork: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderRadius: radii.sm, position: 'relative' },
  artworkOrb: { position: 'absolute', width: '64%', height: '64%', borderRadius: radii.pill, right: '-14%', top: '-12%', opacity: 0.8 },
  artworkLine: { position: 'absolute', height: 2, width: '72%', bottom: '27%', left: '12%', backgroundColor: 'rgba(255,255,255,0.55)', transform: [{ rotate: '-28deg' }] },
  artworkMark: { color: '#FFFFFF', fontWeight: typography.weightHeavy, letterSpacing: -0.7 },
  empty: { color: colors.textSecondary, fontSize: typography.caption, textAlign: 'center', paddingVertical: spacing.xl },
  disclosure: { padding: spacing.md, borderRadius: radii.md, backgroundColor: colors.surface, marginTop: spacing.xl },
  disclosureTitle: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightBold },
  disclosureBody: { color: colors.textSecondary, fontSize: typography.caption, lineHeight: 19, marginTop: spacing.xs },
});
