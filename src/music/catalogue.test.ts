import assert from 'node:assert/strict';
import test from 'node:test';
import { filterTracks, musicCatalogue } from './catalogue.ts';

test('catalogue contains twenty clearly identified original demo entries', () => {
  assert.equal(musicCatalogue.length, 20);
  assert.ok(musicCatalogue.every((track) => track.audioAsset === null));
  assert.ok(musicCatalogue.every((track) => track.attribution.creator === 'Snakeify Studio'));
  assert.ok(musicCatalogue.every((track) => track.attribution.metadata === 'Original Snakeify demo metadata'));
  assert.ok(musicCatalogue.every((track) => track.attribution.recording === 'Not included'));
});

test('catalogue search matches title, artist, and album without case sensitivity', () => {
  assert.equal(filterTracks(musicCatalogue, 'SOFT signal', 'All').length, 4);
  assert.equal(filterTracks(musicCatalogue, 'snakeify studio', 'All').length, 20);
});

test('mood filters narrow results and combine with search', () => {
  const nightTracks = filterTracks(musicCatalogue, '', 'Night');
  assert.ok(nightTracks.length > 0);
  assert.ok(nightTracks.every((track) => track.mood === 'Night'));
  assert.deepEqual(filterTracks(musicCatalogue, 'still room', 'Energy'), []);
});
