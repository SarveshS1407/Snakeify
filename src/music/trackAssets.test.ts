import assert from 'node:assert/strict';
import test from 'node:test';
import { MissingTrackAssetError, requireTrackAudioAsset } from './trackAssets.ts';

test('missing recording becomes a typed, track-specific error', () => {
  assert.throws(
    () => requireTrackAudioAsset('demo-missing', null),
    (error: unknown) => error instanceof MissingTrackAssetError
      && error.message === 'No local audio asset is available for track demo-missing.',
  );
});

test('available local sources pass through without modification', () => {
  const source = 42;
  assert.equal(requireTrackAudioAsset('demo-01', source), source);
});
