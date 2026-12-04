import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useGameStore } from '../../src/stores/gameStore';
import { HomeScreen } from '../../src/screens/HomeScreen';
import { EMPTY_GAME_STATS, readGameStats, type GameStats } from '../../src/storage/stats';

export default function HomeRoute() {
  const [stats, setStats] = useState<GameStats>(EMPTY_GAME_STATS);
  const selectedMode = useGameStore((state) => state.mode);
  const setSelectedMode = useGameStore((state) => state.setMode);

  useEffect(() => {
    void readGameStats()
      .then(setStats)
      .catch((error: unknown) => console.warn('Could not load Snakeify stats.', error));
  }, []);

  return (
    <HomeScreen
      stats={stats}
      selectedMode={selectedMode}
      onSelectMode={setSelectedMode}
      onPlay={() => router.push('/setup')}
      onProfile={() => router.navigate('/profile')}
    />
  );
}
