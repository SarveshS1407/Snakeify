import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateAchievements, type AchievementProgress } from './achievementRules.ts';

const emptyProgress: AchievementProgress = {
  gamesPlayed: 0,
  bestScore: 0,
  foodCollected: 0,
  tracksCollected: 0,
  modesPlayed: [],
};

test('new players have no achievements or cosmetic rewards', () => {
  assert.deepEqual(evaluateAchievements(emptyProgress), { achievementIds: [], rewards: [] });
});

test('first completed run unlocks its achievement and skin', () => {
  assert.deepEqual(evaluateAchievements({ ...emptyProgress, gamesPlayed: 1 }), {
    achievementIds: ['first-run'],
    rewards: [{ id: 'aurora-skin', kind: 'skin' }],
  });
});

test('food, soundtrack, high-score, and mode-tour thresholds award their cosmetics', () => {
  const result = evaluateAchievements({
    gamesPlayed: 20,
    bestScore: 300,
    foodCollected: 100,
    tracksCollected: 25,
    modesPlayed: ['classic', 'pulse', 'overdrive'],
  });
  assert.deepEqual(result.achievementIds, ['first-run', 'food-century', 'soundtrack-collector', 'high-score', 'mode-tour']);
  assert.deepEqual(result.rewards.map((reward) => reward.id), ['aurora-skin', 'aurora', 'coral-skin', 'starlight', 'prism-skin']);
});

test('achievement rules do not unlock just below their thresholds', () => {
  const result = evaluateAchievements({
    gamesPlayed: 0,
    bestScore: 299,
    foodCollected: 99,
    tracksCollected: 24,
    modesPlayed: ['classic', 'pulse'],
  });
  assert.deepEqual(result.achievementIds, []);
});
