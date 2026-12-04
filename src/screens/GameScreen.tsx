import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type NativeTouchEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import { AmbientBackground } from '../components/AmbientBackground';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { MusicCollectibleBanner } from '../components/MusicCollectibleBanner';
import { ThemeSnakeSegment } from '../components/ThemeSnakeSegment';
import { PulseStatusBanner } from '../components/PulseStatusBanner';
import { OverdriveStatusBanner } from '../components/OverdriveStatusBanner';
import { BOARD_SIZE, createGame, step, turn, type Direction, type GameState, type Point } from '../game/engine';
import { advanceFixedTicks } from '../game/fixedTick';
import { getPulseEvent } from '../game/pulse';
import { getModeTickDurationMs } from '../game/modeRules';
import { useGameStore } from '../stores/gameStore';
import { useSettingsStore } from '../stores/settingsStore';
import { musicCatalogue } from '../music/catalogue';
import { createMusicCollectibleEvent, type MusicCollectibleEvent } from '../music/collectibleEvents';
import { useMusicPlayback } from '../music/useMusicPlayback';
import { getMusicTheme, getSnakeColors, getTrackTheme } from '../theme/musicThemes';
import { useAnimatedThemeColor } from '../theme/useAnimatedThemeColor';
import { readGameStats, saveGameResult } from '../storage/stats';
import { colors, layout, radii, spacing, typography } from '../theme/tokens';

export function GameScreen({ onBack, onFinish }: { onBack: () => void; onFinish: () => void }) {
  const difficulty = useGameStore((state) => state.difficulty);
  const mode = useGameStore((state) => state.mode);
  const skin = useGameStore((state) => state.skin);
  const selectedTheme = useGameStore((state) => state.selectedTheme);
  const selectedTrackId = useGameStore((state) => state.selectedTrackId);
  const musicPlayback = useMusicPlayback();
  const soundEnabled = useSettingsStore((state) => state.soundEffects);
  const [game, setGame] = useState<GameState>(() => createGame(Math.random, { mode }));
  const pulseState = useRef(game.pulse);
  pulseState.current = game.pulse;
  const [running, setRunning] = useState(true);
  const [lastCollectible, setLastCollectible] = useState<MusicCollectibleEvent | null>(null);
  const startedAt = useRef(Date.now());
  const tracksCollected = useRef(0);
  const direction = useRef<Direction>('right');
  const touchStart = useRef<Point | null>(null);
  const recorded = useRef(false);
  const previousGame = useRef(game);
  const eventTrack = musicCatalogue.find((track) => track.id === lastCollectible?.trackId) ?? null;
  const soundtrack = eventTrack
    ?? musicPlayback.snapshot.track
    ?? musicCatalogue.find((track) => track.id === selectedTrackId)
    ?? null;
  const theme = selectedTheme ? getMusicTheme(selectedTheme) : (soundtrack ? getTrackTheme(soundtrack) : getMusicTheme('emerald'));
  const snakePalette = getSnakeColors(theme, skin);
  const boardBackgroundStyle = useAnimatedThemeColor(theme.board, 'backgroundColor');
  const boardBorderStyle = useAnimatedThemeColor(theme.border, 'borderColor');
  const accentTextStyle = useAnimatedThemeColor(theme.primary, 'color');
  const foodColor = game.foodType === 'golden' ? '#FFD66B' : theme.food;
  const foodBackgroundStyle = useAnimatedThemeColor(foodColor, 'backgroundColor');
  const pulseEvent = game.pulse ? getPulseEvent(game.pulse.tick) : null;

  useEffect(() => {
    const event = createMusicCollectibleEvent(previousGame.current, game, soundtrack?.id ?? null);
    previousGame.current = game;
    if (event) {
      if (event.trackId) tracksCollected.current += 1;
      setLastCollectible(event);
    }
  }, [game, soundtrack?.id]);

  useEffect(() => {
    if (!lastCollectible) return undefined;
    const timeout = setTimeout(() => setLastCollectible(null), 1400);
    return () => clearTimeout(timeout);
  }, [lastCollectible]);

  useEffect(() => {
    if (!running || !game.alive) return undefined;
    let frameId = 0;
    let previousTimestamp: number | null = null;
    let remainderMs = 0;
    const animate = (timestamp: number) => {
      if (previousTimestamp !== null) {
        const elapsed = timestamp - previousTimestamp;
        const tickDuration = getModeTickDurationMs(mode, difficulty, game.score, pulseState.current);
        const advance = advanceFixedTicks(elapsed, remainderMs, tickDuration);
        remainderMs = advance.remainderMs;
        if (advance.tickCount > 0) {
          setGame((current) => {
            let next = current;
            for (let tick = 0; tick < advance.tickCount && next.alive; tick += 1) {
              next = step(next, direction.current);
            }
            return next;
          });
        }
      }
      previousTimestamp = timestamp;
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [difficulty, game.alive, game.score, mode, running]);

  useEffect(() => {
    if (game.alive || recorded.current) return;
    recorded.current = true;
    void saveGameResult({
      mode,
      score: game.score,
      durationMs: Math.max(0, Date.now() - startedAt.current),
      foodCollected: Math.max(0, game.snake.length - 3),
      tracksCollected: tracksCollected.current,
    })
      .then(readGameStats)
      .catch((error: unknown) => console.warn('Could not save Snakeify game result.', error));
  }, [game.alive, game.score, game.snake.length, mode]);

  const onSwipeStart = (event: { nativeEvent: NativeTouchEvent }) => {
    touchStart.current = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
  };

  const changeDirection = (next: Direction) => {
    direction.current = turn(direction.current, next);
  };

  const onSwipeEnd = (event: { nativeEvent: NativeTouchEvent }) => {
    if (!touchStart.current) return;
    const dx = event.nativeEvent.pageX - touchStart.current.x;
    const dy = event.nativeEvent.pageY - touchStart.current.y;
    touchStart.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
    changeDirection(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  };

  const restart = () => {
    const nextGame = createGame(Math.random, { mode });
    direction.current = 'right';
    recorded.current = false;
    startedAt.current = Date.now();
    tracksCollected.current = 0;
    previousGame.current = nextGame;
    setLastCollectible(null);
    setGame(nextGame);
    setRunning(true);
  };

  return (
    <AmbientBackground style={styles.screen} backgroundColor={theme.background} glowColor={theme.ambientGlow}>
      <ScreenHeader theme={theme} title={`${mode.toUpperCase()} MODE`} onBack={() => { setRunning(false); onBack(); }} right={(
        <View style={styles.headerActions}>
          <Animated.Text style={[styles.score, { color: theme.primary }, accentTextStyle]}>SCORE {game.score.toString().padStart(2, '0')}</Animated.Text>
          {game.alive ? <Pressable accessibilityRole="button" accessibilityLabel={running ? 'Pause game' : 'Resume game'} onPress={() => setRunning((active) => !active)} style={[styles.pauseButton, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.pauseText, { color: theme.primarySoft }]}>{running ? 'Ⅱ' : '▶'}</Text>
          </Pressable> : null}
        </View>
      )} />
      <View style={styles.gameIntro}>
        <Text style={[styles.gameTitle, { color: theme.textPrimary }]}>{game.alive ? 'Stay in the flow.' : 'Nice run.'}</Text>
        <Text style={[styles.gameSubtitle, { color: theme.textSecondary }]}>{game.alive ? 'Swipe the board or use the controls.' : 'Your next high score is waiting.'}</Text>
      </View>
      {mode === 'pulse' && game.pulse ? <PulseStatusBanner event={pulseEvent} combo={game.pulse.combo} theme={theme} /> : null}
      {mode === 'overdrive' ? <OverdriveStatusBanner theme={theme} /> : null}
      {soundtrack ? <MusicCollectibleBanner
        track={soundtrack}
        theme={theme}
        collectionNumber={lastCollectible?.collectionNumber ?? Math.max(0, game.snake.length - 3)}
        score={lastCollectible?.score ?? game.score}
        playing={musicPlayback.snapshot.phase === 'playing'}
      /> : null}
      <View style={styles.boardWrap}>
        <Animated.View style={[styles.board, { backgroundColor: theme.board, borderColor: theme.border }, boardBackgroundStyle, boardBorderStyle]} onTouchStart={onSwipeStart} onTouchEnd={onSwipeEnd} accessibilityLabel="Snake game board. Swipe to change direction." accessibilityRole="image">
          {game.obstacles.map((obstacle, index) => <View key={`obstacle-${index}`} accessibilityLabel="Obstacle" style={[styles.cell, styles.obstacle, { left: `${(obstacle.x / BOARD_SIZE) * 100}%`, top: `${(obstacle.y / BOARD_SIZE) * 100}%`, backgroundColor: theme.surfaceElevated, borderColor: theme.primary }]} />)}
          {game.snake.map((segment, index) => <ThemeSnakeSegment key={`snake-${index}`} color={index === 0 ? snakePalette.head : snakePalette.body} style={[styles.cell, { left: `${(segment.x / BOARD_SIZE) * 100}%`, top: `${(segment.y / BOARD_SIZE) * 100}%` }]} />)}
          {game.food ? <Animated.View accessibilityLabel={game.foodType === 'golden' ? 'Golden beat collectible' : 'Food collectible'} style={[styles.cell, styles.food, { left: `${(game.food.x / BOARD_SIZE) * 100}%`, top: `${(game.food.y / BOARD_SIZE) * 100}%`, backgroundColor: foodColor, borderColor: theme.primarySoft }, foodBackgroundStyle]} /> : null}
          {!game.alive ? (
            <View style={styles.gameOverOverlay}>
              <Text style={[styles.gameOverTitle, { color: theme.textPrimary }]}>GAME OVER</Text>
              <Text style={[styles.finalScore, { color: theme.primarySoft }]}>FINAL SCORE {game.score.toString().padStart(2, '0')}</Text>
              <PrimaryButton title="PLAY AGAIN  →" onPress={restart} backgroundColor={theme.primary} textColor={theme.background} />
              <Pressable accessibilityRole="button" onPress={onFinish} style={styles.homeButton}><Text style={[styles.homeButtonText, { color: theme.textSecondary }]}>BACK TO HOME</Text></Pressable>
            </View>
          ) : null}
          {game.alive && !running ? (
            <View style={styles.pauseOverlay}>
              <Text style={[styles.pauseTitle, { color: theme.textPrimary }]}>PAUSED</Text>
              <Text style={[styles.pauseSubtitle, { color: theme.textSecondary }]}>Take a breath. Your run is right here.</Text>
              <PrimaryButton title="RESUME RUN  →" onPress={() => setRunning(true)} backgroundColor={theme.primary} textColor={theme.background} />
            </View>
          ) : null}
        </Animated.View>
      </View>
      <View style={styles.controls}>
        <DirectionButton theme={theme} label="↑" direction="up" onPress={changeDirection} />
        <View style={styles.controlSpacer} />
        <DirectionButton theme={theme} label="←" direction="left" onPress={changeDirection} />
        <DirectionButton theme={theme} label="↓" direction="down" onPress={changeDirection} />
        <DirectionButton theme={theme} label="→" direction="right" onPress={changeDirection} />
      </View>
      <Text style={[styles.controlHint, { color: theme.textSecondary }]}>{soundEnabled ? 'SOUND EFFECTS ON' : 'SOUND EFFECTS OFF'} · EAT THE GLOWING FRUIT</Text>
    </AmbientBackground>
  );
}

function DirectionButton({ label, direction, onPress, theme }: { label: string; direction: Direction; onPress: (direction: Direction) => void; theme: ReturnType<typeof getMusicTheme> }) {
  return <Pressable style={[styles.directionButton, { backgroundColor: theme.surface, borderColor: theme.border }]} onPress={() => onPress(direction)} accessibilityRole="button" accessibilityLabel={`Move ${direction}`}><Text style={[styles.directionText, { color: theme.textPrimary }]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.lg },
  score: { color: colors.primary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 0.6 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  pauseButton: { width: 36, height: 36, borderRadius: radii.pill, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  pauseText: { color: colors.primarySoft, fontSize: 14, fontWeight: typography.weightBold },
  gameIntro: { marginTop: spacing.xl, marginBottom: spacing.md },
  gameTitle: { color: colors.textPrimary, fontSize: 27, fontWeight: typography.weightBold, letterSpacing: -0.7 },
  gameSubtitle: { color: colors.textSecondary, fontSize: typography.caption, marginTop: spacing.xs },
  boardWrap: { width: '100%', aspectRatio: 1, maxHeight: '58%', alignSelf: 'center', justifyContent: 'center' },
  board: { width: '100%', aspectRatio: 1, backgroundColor: colors.surfaceElevated, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, overflow: 'hidden', position: 'relative' },
  cell: { position: 'absolute', width: `${100 / BOARD_SIZE}%`, height: `${100 / BOARD_SIZE}%`, borderRadius: 4 },
  obstacle: { borderWidth: 1, borderRadius: 3 },
  food: { backgroundColor: colors.food, borderRadius: radii.pill, borderWidth: 3, borderColor: '#FFD3BB' },
  gameOverOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(9,11,9,0.86)', alignItems: 'center', justifyContent: 'center', padding: spacing.lg, gap: spacing.sm },
  pauseOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(9,11,9,0.86)', alignItems: 'center', justifyContent: 'center', padding: spacing.lg, gap: spacing.sm },
  pauseTitle: { color: colors.textPrimary, fontSize: 25, fontWeight: typography.weightHeavy, letterSpacing: 1.5 },
  pauseSubtitle: { color: colors.textSecondary, fontSize: typography.caption, textAlign: 'center', marginBottom: spacing.sm },
  gameOverTitle: { color: colors.textPrimary, fontSize: 25, fontWeight: typography.weightHeavy, letterSpacing: 1.5 },
  finalScore: { color: colors.primarySoft, fontSize: typography.caption, fontWeight: typography.weightBold, letterSpacing: 0.8, marginBottom: spacing.sm },
  homeButton: { minHeight: 42, paddingHorizontal: spacing.md, justifyContent: 'center' },
  homeButtonText: { color: colors.textSecondary, fontSize: typography.micro, fontWeight: typography.weightBold, letterSpacing: 1 },
  controls: { width: 170, height: 104, alignSelf: 'center', marginTop: 'auto', marginBottom: spacing.md, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: spacing.xs },
  controlSpacer: { width: layout.controlMinimum, height: layout.controlMinimum },
  directionButton: { width: layout.controlMinimum, height: layout.controlMinimum, borderRadius: radii.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  directionText: { color: colors.textPrimary, fontSize: 20, fontWeight: typography.weightSemibold },
  controlHint: { textAlign: 'center', color: colors.textSecondary, fontSize: 8, fontWeight: typography.weightBold, letterSpacing: 1, marginTop: spacing.xs },
});
