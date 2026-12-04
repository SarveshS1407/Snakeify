import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors } from '../theme/tokens';

export function AmbientBackground({ children, style, glowColor = colors.primary }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; glowColor?: string }) {
  return (
    <View style={[styles.container, style]}>
      <View pointerEvents="none" style={[styles.glow, { backgroundColor: glowColor }]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, overflow: 'hidden' },
  glow: { position: 'absolute', width: 280, height: 280, borderRadius: 140, top: -175, right: -100, backgroundColor: colors.primary, opacity: 0.045 },
});
