import type { TrackMetadata } from './catalogue.ts';

export class MusicQueueManager {
  private tracks: TrackMetadata[];
  private recentTrackIds: string[] = [];
  private cursor = 0;

  constructor(tracks: TrackMetadata[]) {
    this.tracks = [...tracks];
  }

  replace(tracks: TrackMetadata[]): void {
    this.tracks = [...tracks];
    this.cursor = 0;
    this.recentTrackIds = this.recentTrackIds.filter((id) => tracks.some((track) => track.id === id));
  }

  remember(track: TrackMetadata): void {
    this.recentTrackIds = [...this.recentTrackIds.filter((id) => id !== track.id), track.id].slice(-3);
  }

  next(currentTrackId?: string): TrackMetadata | null {
    if (this.tracks.length === 0) return null;
    const recent = new Set(this.recentTrackIds);
    const ordered = Array.from({ length: this.tracks.length }, (_, offset) => (this.cursor + offset) % this.tracks.length);
    const candidateIndex = ordered.find((index) => {
      const track = this.tracks[index];
      return track.id !== currentTrackId && !recent.has(track.id);
    }) ?? ordered.find((index) => this.tracks[index].id !== currentTrackId)
      ?? ordered[0];
    const track = this.tracks[candidateIndex];
    this.cursor = (candidateIndex + 1) % this.tracks.length;
    this.remember(track);
    return track;
  }

  previous(currentTrackId?: string): TrackMetadata | null {
    if (this.tracks.length === 0) return null;
    const previousId = this.recentTrackIds.at(-2);
    const track = this.tracks.find((candidate) => candidate.id === previousId && candidate.id !== currentTrackId)
      ?? [...this.tracks].reverse().find((candidate) => candidate.id !== currentTrackId)
      ?? this.tracks[0];
    this.cursor = (this.tracks.findIndex((candidate) => candidate.id === track.id) + 1) % this.tracks.length;
    this.remember(track);
    return track;
  }
}
