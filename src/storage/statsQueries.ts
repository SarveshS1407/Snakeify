export const gameStatsQuery = `
  SELECT COALESCE(MAX(score), 0) AS bestScore,
         COUNT(*) AS gamesPlayed,
         COALESCE(SUM(CASE WHEN food_collected = 0 AND score > 0 THEN CAST(score / 10 AS INTEGER) ELSE food_collected END), 0) AS foodCollected,
         COALESCE(SUM(duration_ms), 0) AS totalPlaytimeMs,
         COALESCE(SUM(tracks_collected), 0) AS tracksCollected,
         (SELECT CASE mode
                   WHEN 'classic' THEN 'Classic'
                   WHEN 'pulse' THEN 'Pulse'
                   WHEN 'overdrive' THEN 'Overdrive'
                   ELSE mode
                 END
          FROM game_sessions
          ORDER BY score DESC, played_at ASC, id ASC
          LIMIT 1) AS bestMode
  FROM game_sessions
`;

export const recentGamesQuery = `
  SELECT id, mode, score, duration_ms AS durationMs,
         food_collected AS foodCollected, tracks_collected AS tracksCollected,
         played_at AS playedAt
  FROM game_sessions
  ORDER BY played_at DESC, id DESC
  LIMIT 5
`;
