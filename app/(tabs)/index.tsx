import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { useGameStore } from '../../src/stores/gameStore';
import { HomeScreen } from '../../src/screens/HomeScreen';
import { EMPTY_GAME_STATS, readGameStats, type GameStats } from '../../src/storage/stats';
import { useProfileStore } from '../../src/stores/profileStore';

export default function HomeRoute() {
  const [stats, setStats] = useState<GameStats>(EMPTY_GAME_STATS);
  const selectedMode = useGameStore((state) => state.mode);
  const setSelectedMode = useGameStore((state) => state.setMode);
  const displayName = useProfileStore((state) => state.displayName);

  useFocusEffect(useCallback(() => {
    let active = true;
    void readGameStats()
      .then((result) => { if (active) setStats(result); })
      .catch((error: unknown) => console.warn('Could not load Snakeify stats.', error));
    return () => { active = false; };
  }, []));

  return (
    <HomeScreen
      stats={stats}
      playerInitial={displayName.trim().charAt(0).toUpperCase() || 'P'}
      selectedMode={selectedMode}
      onSelectMode={setSelectedMode}
      onPlay={() => router.push('/setup')}
      onProfile={() => router.navigate('/profile')}
      onSettings={() => router.push('/settings')}
    />
  );
}
