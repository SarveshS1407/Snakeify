import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { SnakeifyLogo } from './SnakeifyLogo';
import { colors, spacing } from '../theme/tokens';

const particles = [
  { left: '20%', top: '35%', delay: 0 },
  { left: '78%', top: '32%', delay: 350 },
  { left: '27%', top: '68%', delay: 700 },
  { left: '74%', top: '72%', delay: 180 },
] as const;

export function AnimatedSplashScreen({ ready, onFinished }: { ready: boolean; onFinished: () => void }) {
  const reveal = useSharedValue(0);
  const opacity = useSharedValue(1);
  const [revealComplete, setRevealComplete] = useState(false);
  const logoStyle = useAnimatedStyle(() => ({
    opacity: reveal.value,
    transform: [{ scale: 0.92 + reveal.value * 0.08 }, { translateY: (1 - reveal.value) * 8 }],
  }));
  const overlayStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    reveal.value = withTiming(1, { duration: 360, easing: Easing.out(Easing.cubic) }, (finished) => {
      if (finished) runOnJS(setRevealComplete)(true);
    });
  }, [reveal]);

  useEffect(() => {
    if (!ready || !revealComplete) return;
    opacity.value = withTiming(0, { duration: 260, easing: Easing.out(Easing.cubic) }, (finished) => {
      if (finished) runOnJS(onFinished)();
    });
  }, [ready, revealComplete, opacity, onFinished]);

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, overlayStyle]} pointerEvents="none" accessibilityLabel="Snakeify loading">
      <View style={styles.ambient} />
      {particles.map((particle, index) => <FloatingParticle key={index} {...particle} />)}
      <Animated.View style={logoStyle}>
        <SnakeifyLogo size={54} />
      </Animated.View>
      <ActivityIndicator size="small" color={colors.primary} style={styles.spinner} />
    </Animated.View>
  );
}

function FloatingParticle({ left, top, delay }: { left: `${number}%`; top: `${number}%`; delay: number }) {
  const phase = useSharedValue(0);
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(phase.value, [0, 1], [0.18, 0.7]),
    transform: [{ translateY: interpolate(phase.value, [0, 1], [4, -12]) }],
  }));

  useEffect(() => {
    phase.value = withDelay(delay, withRepeat(withSequence(
      withTiming(1, { duration: 1250, easing: Easing.inOut(Easing.sin) }),
      withTiming(0, { duration: 1250, easing: Easing.inOut(Easing.sin) }),
    ), -1, false));
  }, [delay, phase]);

  return <Animated.View style={[styles.particle, { left, top }, style]} />;
}

const styles = StyleSheet.create({
  screen: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, zIndex: 20, elevation: 20 },
  ambient: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: colors.primary, opacity: 0.06 },
  particle: { position: 'absolute', width: 4, height: 4, borderRadius: 2, backgroundColor: colors.primarySoft },
  spinner: { position: 'absolute', bottom: spacing.xxxl + spacing.xl },
});
