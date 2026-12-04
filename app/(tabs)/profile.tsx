import { useFocusEffect, router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ProfileScreen } from '../../src/screens/ProfileScreen';
import { EMPTY_GAME_STATS, readGameStats, type GameStats } from '../../src/storage/stats';

export default function ProfileRoute() {
  const [stats, setStats] = useState<GameStats>(EMPTY_GAME_STATS);

  useFocusEffect(useCallback(() => {
    let active = true;
    void readGameStats()
      .then((result) => { if (active) setStats(result); })
      .catch((error: unknown) => console.warn('Could not load Snakeify profile statistics.', error));
    return () => { active = false; };
  }, []));

  return <ProfileScreen stats={stats} onSettings={() => router.push('/settings')} />;
}
