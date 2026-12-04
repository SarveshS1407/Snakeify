import assert from 'node:assert/strict';
import test from 'node:test';
import { musicCatalogue } from '../music/catalogue.ts';
import { getMusicTheme, getSnakeColors, getTrackTheme, musicThemes } from './musicThemes.ts';
import { themeTransitionDurationMs } from './themeTransition.ts';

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

test('gameplay snake skins keep their identity while using the selected theme colors', () => {
  for (const palette of Object.values(musicThemes)) {
    assert.deepEqual(getSnakeColors(palette, 'classic-green'), { head: palette.primarySoft, body: palette.primary });
    assert.deepEqual(getSnakeColors(palette, 'emerald-glow'), { head: palette.snakeHead, body: palette.snakeBody });
  }
  assert.deepEqual(getSnakeColors(musicThemes.ocean, 'shadow'), { head: '#D0D7D2', body: '#828B85' });
});

test('theme transitions use a restrained duration within the product range', () => {
  assert.ok(themeTransitionDurationMs >= 700 && themeTransitionDurationMs <= 1200);
});
