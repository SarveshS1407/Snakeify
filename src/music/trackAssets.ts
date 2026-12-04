import type { AudioSource } from 'expo-audio';

export class MissingTrackAssetError extends Error {
  constructor(trackId: string) {
    super(`No local audio asset is available for track ${trackId}.`);
    this.name = 'MissingTrackAssetError';
  }
}

export function requireTrackAudioAsset(trackId: string, source: AudioSource | null): AudioSource {
  if (!source) throw new MissingTrackAssetError(trackId);
  return source;
}
