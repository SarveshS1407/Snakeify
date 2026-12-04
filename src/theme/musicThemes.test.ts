import assert from 'node:assert/strict';
import test from 'node:test';
import { musicCatalogue } from '../music/catalogue.ts';
import { getMusicTheme, getSnakeColors, getTrackTheme, musicThemes } from './musicThemes.ts';
import { themeTransitionDurationMs } from './themeTransition.ts';

test('theme engine defines complete semantic palettes for catalogue and unlockable themes', () => {
  const requiredTokens = ['background', 'surface', 'surfaceElevated', 'board', 'border', 'primary', 'primarySoft', 'textPrimary', 'textSecondary', 'food', 'snakeHead', 'snakeBody', 'ambientGlow'] as const;
  assert.equal(new Set(musicCatalogue.map((track) => track.theme)).size, 6);
  assert.equal(Object.values(musicThemes).length, 8);
  for (const palette of Object.values(musicThemes)) {
    assert.ok(requiredTokens.every((token) => palette[token].startsWith('#')));
  }
  assert.equal(new Set(Object.values(musicThemes).map((palette) => palette.primary)).size, 8);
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
  assert.deepEqual(getSnakeColors(musicThemes.aurora, 'aurora-skin'), { head: '#D3FFF1', body: '#35C597' });
});

test('theme transitions use a restrained duration within the product range', () => {
  assert.ok(themeTransitionDurationMs >= 700 && themeTransitionDurationMs <= 1200);
});

function luminance(hex: string): number {
  const channels = hex.slice(1).match(/.{2}/g)?.map((channel) => Number.parseInt(channel, 16) / 255) ?? [];
  const linear = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * (linear[0] ?? 0) + 0.7152 * (linear[1] ?? 0) + 0.0722 * (linear[2] ?? 0);
}

function contrastRatio(first: string, second: string): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

test('all theme text and gameplay accents meet contrast targets', () => {
  for (const palette of Object.values(musicThemes)) {
    assert.ok(contrastRatio(palette.textPrimary, palette.background) >= 7, `${palette.id} primary text contrast`);
    assert.ok(contrastRatio(palette.textSecondary, palette.background) >= 4.5, `${palette.id} secondary text contrast`);
    assert.ok(contrastRatio(palette.primary, palette.background) >= 4.5, `${palette.id} accent text contrast`);
    assert.ok(contrastRatio(palette.food, palette.board) >= 3, `${palette.id} food contrast`);
    assert.ok(contrastRatio(palette.snakeBody, palette.board) >= 3, `${palette.id} snake contrast`);
  }
});
