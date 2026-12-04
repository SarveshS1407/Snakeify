import type { GameMode } from '../game/engine';

export type UnlockableCosmetic =
  | { id: 'aurora-skin' | 'coral-skin' | 'prism-skin'; kind: 'skin' }
  | { id: 'aurora' | 'starlight'; kind: 'theme' };

export type AchievementProgress = {
  gamesPlayed: number;
  bestScore: number;
  foodCollected: number;
  tracksCollected: number;
  modesPlayed: readonly GameMode[];
};

export type AchievementId = 'first-run' | 'food-century' | 'soundtrack-collector' | 'high-score' | 'mode-tour';
export type AchievementDefinition = { id: AchievementId; title: string; description: string; reward: UnlockableCosmetic };

export const achievementDefinitions: AchievementDefinition[] = [
  { id: 'first-run', title: 'First Run', description: 'Finish your first game.', reward: { id: 'aurora-skin', kind: 'skin' } },
  { id: 'food-century', title: 'Food For Thought', description: 'Collect 100 food across your runs.', reward: { id: 'aurora', kind: 'theme' } },
  { id: 'soundtrack-collector', title: 'Soundtrack Collector', description: 'Collect 25 soundtrack-linked foods.', reward: { id: 'coral-skin', kind: 'skin' } },
  { id: 'high-score', title: 'High Note', description: 'Reach a score of 300 in one run.', reward: { id: 'starlight', kind: 'theme' } },
  { id: 'mode-tour', title: 'Full Rotation', description: 'Finish a run in every game mode.', reward: { id: 'prism-skin', kind: 'skin' } },
];

export function evaluateAchievements(progress: AchievementProgress): { achievementIds: AchievementId[]; rewards: UnlockableCosmetic[] } {
  const earned = achievementDefinitions.filter((achievement) => {
    switch (achievement.id) {
      case 'first-run': return progress.gamesPlayed >= 1;
      case 'food-century': return progress.foodCollected >= 100;
      case 'soundtrack-collector': return progress.tracksCollected >= 25;
      case 'high-score': return progress.bestScore >= 300;
      case 'mode-tour': return (['classic', 'pulse', 'overdrive'] as const).every((mode) => progress.modesPlayed.includes(mode));
    }
  });
  return {
    achievementIds: earned.map((achievement) => achievement.id),
    rewards: earned.map((achievement) => achievement.reward),
  };
}
