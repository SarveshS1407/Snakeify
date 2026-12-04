import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { AnimatedSplashScreen } from '../src/components/AnimatedSplashScreen';
import { MusicPlaybackProvider } from '../src/music/MusicPlaybackProvider';
import { readGameStats } from '../src/storage/stats';

SplashScreen.preventAutoHideAsync().catch(() => undefined);
SplashScreen.setOptions({ duration: 260, fade: true });

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    void readGameStats()
      .catch((error: unknown) => console.warn('Could not prepare Snakeify storage.', error))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync().catch((error: unknown) => console.warn('Could not hide native splash screen.', error));
  }, [ready]);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />
      <MusicPlaybackProvider>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#090B09' } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="setup" options={{ presentation: 'card' }} />
          <Stack.Screen name="game" options={{ presentation: 'card', gestureEnabled: false }} />
          <Stack.Screen name="music" options={{ presentation: 'card' }} />
          <Stack.Screen name="settings" options={{ presentation: 'card' }} />
        </Stack>
      </MusicPlaybackProvider>
      {showSplash ? <AnimatedSplashScreen ready={ready} onFinished={() => setShowSplash(false)} /> : null}
    </View>
  );
}
