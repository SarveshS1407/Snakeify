import { useEffect, useRef, useState } from 'react';
import { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { themeTransitionDurationMs } from './themeTransition';

type AnimatedColorProperty = 'backgroundColor' | 'borderColor' | 'color';

export function useAnimatedThemeColor(color: string, property: AnimatedColorProperty) {
  const previousColor = useRef(color);
  const [fromColor, setFromColor] = useState(color);
  const progress = useSharedValue(1);

  useEffect(() => {
    if (previousColor.current === color) return;
    const transitionFrom = previousColor.current;
    setFromColor(transitionFrom);
    previousColor.current = color;
    progress.value = 0;
    progress.value = withTiming(1, { duration: themeTransitionDurationMs });
    const timeout = setTimeout(() => setFromColor(color), themeTransitionDurationMs);
    return () => clearTimeout(timeout);
  }, [color, progress]);

  return useAnimatedStyle(() => {
    const interpolatedColor = interpolateColor(progress.value, [0, 1], [fromColor, color]);
    switch (property) {
      case 'backgroundColor': return { backgroundColor: interpolatedColor };
      case 'borderColor': return { borderColor: interpolatedColor };
      case 'color': return { color: interpolatedColor };
    }
  });
}
