import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StatisticsScreen } from '../../src/screens/StatisticsScreen';
import { EMPTY_GAME_STATS, readGameStats, type GameStats } from '../../src/storage/stats';

export default function StatsRoute() {
  const [stats, setStats] = useState<GameStats>(EMPTY_GAME_STATS);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(useCallback(() => {
    let active = true;
    void readGameStats()
      .then((result) => { if (active) { setStats(result); setError(null); } })
      .catch((cause: unknown) => {
        console.warn('Could not load Snakeify statistics.', cause);
        if (active) setError('Statistics could not be loaded. Try reopening this screen.');
      });
    return () => { active = false; };
  }, []));

  return <StatisticsScreen stats={stats} error={error} />;
}
