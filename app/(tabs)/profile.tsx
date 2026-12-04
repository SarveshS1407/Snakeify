import { useFocusEffect, router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ProfileScreen } from '../../src/screens/ProfileScreen';
import { EMPTY_GAME_STATS, readGameStats, type GameStats } from '../../src/storage/stats';
import { readProgressionSnapshot, type ProgressionSnapshot } from '../../src/storage/progression';

const EMPTY_PROGRESSION: ProgressionSnapshot = { achievementIds: [], unlockedItems: [] };

export default function ProfileRoute() {
  const [stats, setStats] = useState<GameStats>(EMPTY_GAME_STATS);
  const [progression, setProgression] = useState<ProgressionSnapshot>(EMPTY_PROGRESSION);

  useFocusEffect(useCallback(() => {
    let active = true;
    void Promise.all([readGameStats(), readProgressionSnapshot()])
      .then(([result, unlocks]) => { if (active) { setStats(result); setProgression(unlocks); } })
      .catch((error: unknown) => console.warn('Could not load Snakeify profile statistics.', error));
    return () => { active = false; };
  }, []));

  return <ProfileScreen stats={stats} progression={progression} onSettings={() => router.push('/settings')} />;
}
