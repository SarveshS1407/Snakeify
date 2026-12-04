import type { StyleProp, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAnimatedThemeColor } from '../theme/useAnimatedThemeColor';

export function ThemeSnakeSegment({ color, style }: { color: string; style: StyleProp<ViewStyle> }) {
  const colorStyle = useAnimatedThemeColor(color, 'backgroundColor');
  return <Animated.View style={[style, { backgroundColor: color }, colorStyle]} />;
}
