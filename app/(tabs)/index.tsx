import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import type { GameModeId } from '../../src/components/ModeCard';
import { HomeScreen } from '../../src/screens/HomeScreen';
import { readGameStats, type GameStats } from '../../src/storage/stats';

export default function HomeRoute() {
  const [stats, setStats] = useState<GameStats>({ bestScore: 0, gamesPlayed: 0 });
  const [selectedMode, setSelectedMode] = useState<GameModeId>('classic');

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
