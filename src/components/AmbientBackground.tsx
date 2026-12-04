import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { colors } from '../theme/tokens';
import { useAnimatedThemeColor } from '../theme/useAnimatedThemeColor';

export function AmbientBackground({ children, style, glowColor = colors.primary, backgroundColor = colors.background }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; glowColor?: string; backgroundColor?: string }) {
  const backgroundStyle = useAnimatedThemeColor(backgroundColor, 'backgroundColor');
  const glowStyle = useAnimatedThemeColor(glowColor, 'backgroundColor');
  return (
    <Animated.View style={[styles.container, { backgroundColor }, backgroundStyle, style]}>
      <Animated.View pointerEvents="none" style={[styles.glow, { backgroundColor: glowColor }, glowStyle]} />
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, overflow: 'hidden' },
  glow: { position: 'absolute', width: 280, height: 280, borderRadius: 140, top: -175, right: -100, backgroundColor: colors.primary, opacity: 0.045 },
});
