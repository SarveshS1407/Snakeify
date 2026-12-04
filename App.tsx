import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type NativeTouchEvent } from 'react-native';
import { BOARD_SIZE, createGame, step, turn, type Direction, type GameState, type Point } from './src/game/engine';
import { EMPTY_GAME_STATS, readGameStats, saveGameResult, type GameStats } from './src/storage/stats';
import { AmbientBackground } from './src/components/AmbientBackground';
import { PrimaryButton } from './src/components/PrimaryButton';
import { ScreenHeader } from './src/components/ScreenHeader';
import { SnakeifyLogo } from './src/components/SnakeifyLogo';
import { StatCard } from './src/components/StatCard';
import { AnimatedSplashScreen } from './src/components/AnimatedSplashScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { useProfileStore } from './src/stores/profileStore';
import { GamePlaceholderScreen } from './src/screens/GamePlaceholderScreen';
import { ProfilePlaceholderScreen } from './src/screens/ProfilePlaceholderScreen';
import type { GameModeId } from './src/components/ModeCard';
import { colors as tokens, layout, radii, spacing, typography } from './src/theme/tokens';

const colors = { background: tokens.background, surface: tokens.surface, green: tokens.primary, text: tokens.textPrimary, muted: tokens.textSecondary };

SplashScreen.preventAutoHideAsync().catch(() => undefined);
SplashScreen.setOptions({ duration: 260, fade: true });

export default function App() {
  const [screen, setScreen] = useState<'home' | 'game' | 'game-placeholder' | 'profile-placeholder' | 'settings'>('home');
  const [selectedMode, setSelectedMode] = useState<GameModeId>('classic');
  const [game, setGame] = useState<GameState>(() => createGame());
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState<GameStats>(EMPTY_GAME_STATS);
  const displayName = useProfileStore((state) => state.displayName);
  const [appReady, setAppReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const sessionRecorded = useRef(false);
  const sessionStartedAt = useRef(Date.now());
  const direction = useRef<Direction>('right');
  const touchStart = useRef<Point | null>(null);

  useEffect(() => {
    void readGameStats()
      .then(setStats)
      .catch((error: unknown) => console.warn('Could not load Snakeify stats.', error))
      .finally(() => setAppReady(true));
  }, []);

  useEffect(() => {
    if (appReady) void SplashScreen.hideAsync().catch((error: unknown) => console.warn('Could not hide native splash screen.', error));
  }, [appReady]);

  const finishSplash = useCallback(() => setShowSplash(false), []);
  const splash = showSplash ? <AnimatedSplashScreen ready={appReady} onFinished={finishSplash} /> : null;

  useEffect(() => {
    if (!game.alive) setRunning(false);
  }, [game.alive]);

  useEffect(() => {
    if (screen !== 'game' || game.alive || sessionRecorded.current) return;
    sessionRecorded.current = true;
    void saveGameResult({
      mode: 'classic',
      score: game.score,
      durationMs: Math.max(0, Date.now() - sessionStartedAt.current),
      foodCollected: Math.max(0, game.snake.length - 3),
      tracksCollected: 0,
    })
      .then(readGameStats)
      .then(setStats)
      .catch((error: unknown) => console.warn('Could not save Snakeify game result.', error));
  }, [game.alive, game.score, screen]);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setGame((current) => {
        return step(current, direction.current);
      });
    }, 160);
    return () => clearInterval(timer);
  }, [running]);

  const startGame = () => {
    direction.current = 'right';
    sessionRecorded.current = false;
    sessionStartedAt.current = Date.now();
    setGame(createGame());
    setScreen('game');
    setRunning(true);
  };

  const setNextDirection = (requested: Direction) => {
    direction.current = turn(direction.current, requested);
  };

  const onTouchStart = (event: { nativeEvent: NativeTouchEvent }) => {
    touchStart.current = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
  };

  const onTouchEnd = (event: { nativeEvent: NativeTouchEvent }) => {
    if (!touchStart.current) return;
    const dx = event.nativeEvent.pageX - touchStart.current.x;
    const dy = event.nativeEvent.pageY - touchStart.current.y;
    touchStart.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
    setNextDirection(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  };

  if (screen === 'game') {
    return (
      <View style={styles.appRoot}>
      <AmbientBackground style={styles.gameScreen}>
        <StatusBar style="light" />
        <ScreenHeader
          title="CLASSIC MODE"
          onBack={() => { setRunning(false); setScreen('home'); }}
          right={<View style={styles.scorePill}><Text style={styles.scoreLabel}>SCORE </Text><Text style={styles.scoreValue}>{game.score.toString().padStart(2, '0')}</Text></View>}
        />

        <View style={styles.gameIntro}>
          <Text style={styles.gameTitle}>{game.alive ? 'Stay in the flow.' : 'Nice run.'}</Text>
          <Text style={styles.gameSubtitle}>{game.alive ? 'Swipe or tap to steer your snake.' : 'One more round? Your next high score is waiting.'}</Text>
        </View>

        <View style={styles.boardWrap}>
          <View
            style={styles.board}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            accessibilityLabel="Snake game board. Swipe to change direction."
          >
            {game.snake.map((segment, index) => (
              <View
                key={`snake-${index}`}
                style={[
                  styles.cell,
                  { left: `${(segment.x / BOARD_SIZE) * 100}%`, top: `${(segment.y / BOARD_SIZE) * 100}%` },
                  index === 0 ? styles.snakeHead : styles.snakeBody,
                ]}
              />
            ))}
            {game.food ? <View style={[styles.cell, styles.food, { left: `${(game.food.x / BOARD_SIZE) * 100}%`, top: `${(game.food.y / BOARD_SIZE) * 100}%` }]} /> : null}
            {!game.alive && (
              <View style={styles.gameOverOverlay}>
                <Text style={styles.gameOverTitle}>GAME OVER</Text>
                <Text style={styles.gameOverScore}>FINAL SCORE  {game.score.toString().padStart(2, '0')}</Text>
                <PrimaryButton title="PLAY AGAIN  →" onPress={startGame} style={styles.restartButton} />
              </View>
            )}
          </View>
        </View>

        <View style={styles.controls}>
          <View style={styles.controlSpacer} />
          <DirectionButton label="↑" direction="up" onPress={setNextDirection} />
          <View style={styles.controlSpacer} />
          <DirectionButton label="←" direction="left" onPress={setNextDirection} />
          <DirectionButton label="↓" direction="down" onPress={setNextDirection} />
          <DirectionButton label="→" direction="right" onPress={setNextDirection} />
        </View>
        <Text style={styles.controlHint}>EAT THE GLOWING FRUIT · AVOID THE WALLS</Text>
      </AmbientBackground>
      {splash}
      </View>
    );
  }

  if (screen === 'game-placeholder') {
    return <View style={styles.appRoot}><GamePlaceholderScreen onBack={() => setScreen('home')} />{splash}</View>;
  }

  if (screen === 'profile-placeholder') {
    return <View style={styles.appRoot}><ProfilePlaceholderScreen onBack={() => setScreen('home')} />{splash}</View>;
  }

  if (screen === 'settings') {
    return <View style={styles.appRoot}><SettingsScreen onBack={() => setScreen('home')} />{splash}</View>;
  }

  return (
    <View style={styles.appRoot}>
      <HomeScreen
        stats={stats}
        selectedMode={selectedMode}
        playerInitial={displayName.trim().charAt(0).toUpperCase() || 'P'}
        onSelectMode={setSelectedMode}
        onPlay={() => setScreen('game-placeholder')}
        onProfile={() => setScreen('profile-placeholder')}
        onSettings={() => setScreen('settings')}
      />
      {splash}
    </View>
  );
}

function DirectionButton({ label, direction, onPress }: { label: string; direction: Direction; onPress: (direction: Direction) => void }) {
  return <Pressable style={styles.directionButton} onPress={() => onPress(direction)} accessibilityRole="button" accessibilityLabel={`Move ${direction}`}><Text style={styles.directionText}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  appRoot: { flex: 1 },
  gameScreen: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.xxxl + spacing.xs, paddingBottom: spacing.lg },
  scorePill: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: radii.pill, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  scoreLabel: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  scoreValue: { color: colors.green, fontSize: 10, fontWeight: '800' },
  gameIntro: { marginTop: spacing.xl, marginBottom: spacing.md },
  gameTitle: { color: colors.text, fontSize: 27, fontWeight: '700', letterSpacing: -0.7 },
  gameSubtitle: { color: colors.muted, fontSize: 12, marginTop: 6 },
  boardWrap: { width: '100%', aspectRatio: 1, maxHeight: '54%', alignSelf: 'center', justifyContent: 'center' },
  board: { width: '100%', aspectRatio: 1, backgroundColor: tokens.surfaceElevated, borderRadius: radii.lg, borderWidth: 1, borderColor: tokens.border, overflow: 'hidden', position: 'relative' },
  cell: { position: 'absolute', width: `${100 / BOARD_SIZE}%`, height: `${100 / BOARD_SIZE}%`, borderRadius: 4 },
  snakeHead: { backgroundColor: tokens.primarySoft, borderWidth: 2, borderColor: colors.green },
  snakeBody: { backgroundColor: colors.green },
  food: { backgroundColor: tokens.food, borderRadius: radii.pill, borderWidth: 3, borderColor: '#FFD3BB' },
  gameOverOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16,17,15,0.78)', alignItems: 'center', justifyContent: 'center' },
  gameOverTitle: { color: colors.text, fontSize: 26, fontWeight: '800', letterSpacing: 2 },
  gameOverScore: { color: colors.green, fontSize: 11, fontWeight: '700', letterSpacing: 1.2, marginTop: 10, marginBottom: 22 },
  restartButton: { minHeight: 50 },
  controls: { width: 170, height: 150, alignSelf: 'center', marginTop: 'auto', marginBottom: 12, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8 },
  controlSpacer: { width: 48, height: 48 },
  directionButton: { width: layout.controlMinimum, height: layout.controlMinimum, borderRadius: radii.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: tokens.border, alignItems: 'center', justifyContent: 'center' },
  directionText: { color: colors.text, fontSize: 20, fontWeight: '600' },
  controlHint: { textAlign: 'center', color: '#666a61', fontSize: 8, fontWeight: '700', letterSpacing: 1.3 },
});
