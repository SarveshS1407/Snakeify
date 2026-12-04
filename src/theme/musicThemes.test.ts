import assert from 'node:assert/strict';
import test from 'node:test';
import { musicCatalogue } from '../music/catalogue.ts';
import { getMusicTheme, getTrackTheme, musicThemes } from './musicThemes.ts';

test('theme engine defines six complete semantic palettes', () => {
  const requiredTokens = ['background', 'surface', 'surfaceElevated', 'board', 'border', 'primary', 'primarySoft', 'textPrimary', 'textSecondary', 'food', 'snakeHead', 'snakeBody', 'ambientGlow'] as const;
  assert.equal(Object.keys(musicThemes).length, 6);
  for (const palette of Object.values(musicThemes)) {
    assert.ok(requiredTokens.every((token) => palette[token].startsWith('#')));
  }
  assert.equal(new Set(Object.values(musicThemes).map((palette) => palette.primary)).size, 6);
});

test('track-linked theme selection is deterministic and preserves catalogue mapping', () => {
  for (const track of musicCatalogue) {
    assert.deepEqual(getTrackTheme(track), getMusicTheme(track.theme));
    assert.deepEqual(getTrackTheme(track), getTrackTheme(track));
  }
});
