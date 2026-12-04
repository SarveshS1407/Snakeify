import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { filterTracks, musicCatalogue } from './catalogue.ts';

test('catalogue contains twenty attributed original recordings and artwork files', () => {
  assert.equal(musicCatalogue.length, 20);
  assert.ok(musicCatalogue.every((track) => track.audioAsset.endsWith('.wav')));
  assert.ok(musicCatalogue.every((track) => track.artworkAsset.endsWith('.png')));
  assert.ok(musicCatalogue.every((track) => track.attribution.creator === 'Snakeify Studio'));
  assert.ok(musicCatalogue.every((track) => track.attribution.metadata === 'Original Snakeify demo metadata'));
  assert.ok(musicCatalogue.every((track) => track.attribution.recording === 'Original synthesized Snakeify loop'));
  for (const track of musicCatalogue) {
    const audio = readFileSync(resolve('src/music', track.audioAsset));
    const artwork = readFileSync(resolve('src/music', track.artworkAsset));
    assert.equal(audio.toString('ascii', 0, 4), 'RIFF');
    assert.equal(audio.toString('ascii', 8, 12), 'WAVE');
    assert.ok(Math.abs(track.durationSeconds - audio.readUInt32LE(40) / audio.readUInt32LE(24) / 2) < 0.001);
    assert.deepEqual(artwork.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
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
