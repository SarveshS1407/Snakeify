import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

const colors = {
  background: '#10110f',
  surface: '#191b18',
  green: '#c8f169',
  text: '#f2f3ed',
  muted: '#8b8f83',
};

export default function App() {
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
        <View style={styles.playButton}><Text style={styles.playText}>PLAY NOW  →</Text></View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}><Text style={styles.statValue}>00</Text><Text style={styles.statLabel}>BEST SCORE</Text></View>
        <View style={styles.statDivider} />
        <View style={styles.stat}><Text style={styles.statValue}>0</Text><Text style={styles.statLabel}>GAMES PLAYED</Text></View>
        <View style={styles.statDivider} />
        <View style={styles.stat}><Text style={styles.statValue}>—</Text><Text style={styles.statLabel}>TOP MODE</Text></View>
      </View>

      <View style={styles.footer}><Text style={styles.footerText}>TAKE IT ONE BITE AT A TIME</Text><Text style={styles.footerMark}>✳</Text></View>
    </View>
  );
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
});
