import { Image, StyleSheet, Text, View } from 'react-native';
import { getArtworkAsset } from '../music/assets';
import type { TrackMetadata } from '../music/catalogue';
import { colors, radii, spacing, typography } from '../theme/tokens';
import type { MusicThemeTokens } from '../theme/musicThemes';

export function MusicCollectibleBanner({ track, theme, collectionNumber, score, playing }: {
  track: TrackMetadata;
  theme: MusicThemeTokens;
  collectionNumber: number;
  score: number;
  playing: boolean;
}) {
  const artwork = getArtworkAsset(track.artworkAsset);
  return (
    <View accessibilityLabel={`${playing ? 'Playing' : 'Selected'} ${track.title}. ${collectionNumber} food collected.`} style={[styles.container, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {artwork ? <Image source={artwork} style={styles.cover} resizeMode="cover" /> : null}
      <View style={styles.copy}>
        <Text style={[styles.eyebrow, { color: theme.primary }]}>{playing ? 'SOUNDTRACK LINKED' : 'SOUNDTRACK SELECTED'}</Text>
        <Text numberOfLines={1} style={[styles.track, { color: theme.textPrimary }]}>{track.title}</Text>
      </View>
      <View style={styles.countWrap}>
        <Text style={[styles.count, { color: theme.textPrimary }]}>{String(collectionNumber).padStart(2, '0')}</Text>
        <Text style={[styles.countLabel, { color: theme.textSecondary }]}>FOOD</Text>
      </View>
      <Text style={[styles.score, { color: theme.primarySoft }]}>SCORE {score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.xs, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, marginBottom: spacing.sm },
  cover: { width: 40, height: 40, borderRadius: radii.sm },
  copy: { flex: 1, minWidth: 0 },
  eyebrow: { color: colors.primary, fontSize: 7, letterSpacing: 0.9, fontWeight: typography.weightBold },
  track: { color: colors.textPrimary, fontSize: typography.micro, fontWeight: typography.weightSemibold, marginTop: 3 },
  countWrap: { minWidth: 32, alignItems: 'center' },
  count: { color: colors.textPrimary, fontSize: typography.caption, fontWeight: typography.weightBold, fontVariant: ['tabular-nums'] },
  countLabel: { color: colors.textSecondary, fontSize: 7, letterSpacing: 0.6 },
  score: { color: colors.primarySoft, fontSize: 8, fontWeight: typography.weightBold, marginHorizontal: spacing.xxs },
});
