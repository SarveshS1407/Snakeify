import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type NativeTouchEvent } from 'react-native';
import { BOARD_SIZE, createGame, step, turn, type Direction, type GameState, type Point } from './src/game/engine';
import { readGameStats, saveGameResult, type GameStats } from './src/storage/stats';

const colors = {
  background: '#10110f',
  surface: '#191b18',
  green: '#c8f169',
  text: '#f2f3ed',
  muted: '#8b8f83',
};

export default function App() {
  const [screen, setScreen] = useState<'home' | 'game'>('home');
  const [game, setGame] = useState<GameState>(() => createGame());
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState<GameStats>({ bestScore: 0, gamesPlayed: 0 });
  const sessionRecorded = useRef(false);
  const direction = useRef<Direction>('right');
  const touchStart = useRef<Point | null>(null);

  useEffect(() => {
    void readGameStats().then(setStats).catch((error: unknown) => console.warn('Could not load Snakeify stats.', error));
  }, []);

  useEffect(() => {
    if (!game.alive) setRunning(false);
  }, [game.alive]);

  useEffect(() => {
    if (screen !== 'game' || game.alive || sessionRecorded.current) return;
    sessionRecorded.current = true;
    void saveGameResult(game.score)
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
      <View style={styles.gameScreen}>
        <StatusBar style="light" />
        <View style={styles.gameHeader}>
          <Pressable onPress={() => { setRunning(false); setScreen('home'); }} style={styles.backButton} accessibilityRole="button" accessibilityLabel="Back to home">
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <Text style={styles.gameMode}>CLASSIC MODE</Text>
          <View style={styles.scorePill}><Text style={styles.scoreLabel}>SCORE </Text><Text style={styles.scoreValue}>{game.score.toString().padStart(2, '0')}</Text></View>
        </View>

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
            <View style={[styles.cell, styles.food, { left: `${(game.food.x / BOARD_SIZE) * 100}%`, top: `${(game.food.y / BOARD_SIZE) * 100}%` }]} />
            {!game.alive && (
              <View style={styles.gameOverOverlay}>
                <Text style={styles.gameOverTitle}>GAME OVER</Text>
                <Text style={styles.gameOverScore}>FINAL SCORE  {game.score.toString().padStart(2, '0')}</Text>
                <Pressable onPress={startGame} style={styles.restartButton} accessibilityRole="button"><Text style={styles.restartText}>PLAY AGAIN  →</Text></Pressable>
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
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.wordmark}>snakeify</Text>
        <View style={styles.avatar}><Text style={styles.avatarText}>S</Text></View>
      </View>

      <View style={styles.greeting}>
        <Text style={styles.eyebrow}>YOUR DAILY DOSE OF NOSTALGIA</Text>
        <Text style={styles.title}>Ready to{`\n`}play?</Text>
        <Text style={styles.subtitle}>A little focus goes a long way.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View>
            <Text style={styles.cardEyebrow}>CLASSIC MODE</Text>
            <Text style={styles.cardTitle}>The original.{`\n`}Still the best.</Text>
          </View>
          <Text style={styles.snake}>●━━●━━●</Text>
        </View>
        <Pressable onPress={startGame} style={styles.playButton} accessibilityRole="button"><Text style={styles.playText}>PLAY NOW  →</Text></Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}><Text style={styles.statValue}>{stats.bestScore.toString().padStart(2, '0')}</Text><Text style={styles.statLabel}>BEST SCORE</Text></View>
        <View style={styles.statDivider} />
        <View style={styles.stat}><Text style={styles.statValue}>{stats.gamesPlayed}</Text><Text style={styles.statLabel}>GAMES PLAYED</Text></View>
        <View style={styles.statDivider} />
        <View style={styles.stat}><Text style={styles.statValue}>{stats.gamesPlayed > 0 ? 'CLASSIC' : '—'}</Text><Text style={styles.statLabel}>TOP MODE</Text></View>
      </View>

      <View style={styles.footer}><Text style={styles.footerText}>TAKE IT ONE BITE AT A TIME</Text><Text style={styles.footerMark}>✳</Text></View>
    </View>
  );
}

function DirectionButton({ label, direction, onPress }: { label: string; direction: Direction; onPress: (direction: Direction) => void }) {
  return <Pressable style={styles.directionButton} onPress={() => onPress(direction)} accessibilityRole="button" accessibilityLabel={`Move ${direction}`}><Text style={styles.directionText}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 24, paddingTop: 64, paddingBottom: 26 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  wordmark: { color: colors.text, fontSize: 20, fontWeight: '800', letterSpacing: -0.8 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#292c26' },
  avatarText: { color: colors.green, fontSize: 14, fontWeight: '700' },
  greeting: { marginTop: 56 },
  eyebrow: { color: colors.green, fontSize: 10, fontWeight: '700', letterSpacing: 2.1 },
  title: { color: colors.text, fontSize: 54, lineHeight: 56, fontWeight: '700', letterSpacing: -2.8, marginTop: 16 },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 12 },
  card: { backgroundColor: colors.surface, borderRadius: 22, padding: 22, marginTop: 38, borderWidth: 1, borderColor: '#292c26' },
  cardTop: { minHeight: 142, flexDirection: 'row', justifyContent: 'space-between' },
  cardEyebrow: { color: colors.green, fontSize: 10, fontWeight: '700', letterSpacing: 1.8 },
  cardTitle: { color: colors.text, fontSize: 27, lineHeight: 31, fontWeight: '600', letterSpacing: -0.7, marginTop: 14 },
  snake: { color: colors.green, fontSize: 17, marginTop: 44, letterSpacing: -3 },
  playButton: { height: 54, borderRadius: 14, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  playText: { color: '#171a12', fontSize: 12, fontWeight: '800', letterSpacing: 1.1 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 34, paddingHorizontal: 4 },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { color: colors.text, fontSize: 22, fontWeight: '700' },
  statLabel: { color: colors.muted, fontSize: 8, fontWeight: '700', letterSpacing: 1, marginTop: 6 },
  statDivider: { width: 1, height: 31, backgroundColor: '#2a2c27' },
  footer: { marginTop: 'auto', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerText: { color: '#666a61', fontSize: 9, fontWeight: '700', letterSpacing: 1.5 },
  footerMark: { color: colors.green, fontSize: 19 },
  gameScreen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 20, paddingTop: 54, paddingBottom: 24 },
  gameHeader: { height: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  backText: { color: colors.text, fontSize: 32, lineHeight: 36, marginTop: -4 },
  gameMode: { color: colors.muted, fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  scorePill: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 9 },
  scoreLabel: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  scoreValue: { color: colors.green, fontSize: 10, fontWeight: '800' },
  gameIntro: { marginTop: 28, marginBottom: 18 },
  gameTitle: { color: colors.text, fontSize: 27, fontWeight: '700', letterSpacing: -0.7 },
  gameSubtitle: { color: colors.muted, fontSize: 12, marginTop: 6 },
  boardWrap: { width: '100%', aspectRatio: 1, maxHeight: '54%', alignSelf: 'center', justifyContent: 'center' },
  board: { width: '100%', aspectRatio: 1, backgroundColor: '#171a16', borderRadius: 18, borderWidth: 1, borderColor: '#30352a', overflow: 'hidden', position: 'relative' },
  cell: { position: 'absolute', width: `${100 / BOARD_SIZE}%`, height: `${100 / BOARD_SIZE}%`, borderRadius: 4 },
  snakeHead: { backgroundColor: '#e4ffa2', borderWidth: 2, borderColor: colors.green },
  snakeBody: { backgroundColor: colors.green },
  food: { backgroundColor: '#ff8f69', borderRadius: 50, borderWidth: 3, borderColor: '#ffc09e' },
  gameOverOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16,17,15,0.78)', alignItems: 'center', justifyContent: 'center' },
  gameOverTitle: { color: colors.text, fontSize: 26, fontWeight: '800', letterSpacing: 2 },
  gameOverScore: { color: colors.green, fontSize: 11, fontWeight: '700', letterSpacing: 1.2, marginTop: 10, marginBottom: 22 },
  restartButton: { backgroundColor: colors.green, borderRadius: 13, paddingVertical: 15, paddingHorizontal: 24 },
  restartText: { color: '#171a12', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  controls: { width: 170, height: 150, alignSelf: 'center', marginTop: 'auto', marginBottom: 12, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8 },
  controlSpacer: { width: 48, height: 48 },
  directionButton: { width: 48, height: 48, borderRadius: 15, backgroundColor: colors.surface, borderWidth: 1, borderColor: '#2d3128', alignItems: 'center', justifyContent: 'center' },
  directionText: { color: colors.text, fontSize: 20, fontWeight: '600' },
  controlHint: { textAlign: 'center', color: '#666a61', fontSize: 8, fontWeight: '700', letterSpacing: 1.3 },
});
