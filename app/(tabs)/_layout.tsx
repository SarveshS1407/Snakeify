import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors, spacing, typography } from '../../src/theme/tokens';

const labels: Record<string, string> = { index: 'Home', stats: 'Stats', profile: 'Profile' };
const icons: Record<string, string> = { index: '⌂', stats: '▥', profile: '●' };

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarLabel: labels[route.name],
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18, fontWeight: '600' }}>{icons[route.name]}</Text>,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border, height: 62, paddingTop: spacing.xs, paddingBottom: spacing.xs },
        tabBarLabelStyle: { fontSize: typography.micro, fontWeight: typography.weightSemibold, letterSpacing: 0.4 },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="stats" options={{ title: 'Statistics' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
