import { useCallback, useEffect } from 'react';
import { musicCatalogue, type TrackMetadata } from './catalogue';
import { useMusicPlaybackContext } from './MusicPlaybackProvider';
import { useGameStore } from '../stores/gameStore';
import { useSettingsStore } from '../stores/settingsStore';

export function useMusicPlayback() {
  const { controller, snapshot, error, setError } = useMusicPlaybackContext();
  const backgroundMusic = useSettingsStore((state) => state.backgroundMusic);
  const musicVolume = useSettingsStore((state) => state.musicVolume);
  const selectedTrackId = useGameStore((state) => state.selectedTrackId);
  const setSelectedTrackId = useGameStore((state) => state.setSelectedTrackId);

  useEffect(() => {
    controller.setVolume(musicVolume);
  }, [controller, musicVolume]);

  useEffect(() => {
    if (!backgroundMusic) controller.pause();
  }, [backgroundMusic, controller]);

  const playTrack = useCallback(async (track: TrackMetadata) => {
    setSelectedTrackId(track.id);
    if (!backgroundMusic) return;
    setError(null);
    try {
      await controller.playTrack(track);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'This track could not be played.');
    }
  }, [backgroundMusic, controller, setSelectedTrackId]);

  const togglePlayback = useCallback(async () => {
    if (!backgroundMusic) return;
    if (snapshot.phase === 'playing') {
      controller.pause();
      return;
    }
    if (snapshot.track && snapshot.phase !== 'error') {
      controller.resume();
      return;
    }
    const selected = musicCatalogue.find((track) => track.id === selectedTrackId) ?? musicCatalogue[0];
    await playTrack(selected);
  }, [backgroundMusic, controller, playTrack, selectedTrackId, snapshot.phase, snapshot.track]);

  const skip = useCallback(async (direction: 'next' | 'previous') => {
    if (!backgroundMusic) return;
    setError(null);
    try {
      const track = direction === 'next' ? await controller.next() : await controller.previous();
      if (track) setSelectedTrackId(track.id);
      else await playTrack(musicCatalogue[0]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The next track could not be played.');
    }
  }, [backgroundMusic, controller, playTrack, setSelectedTrackId]);

  const seekBy = useCallback((offset: number) => {
    const seconds = Math.min(snapshot.duration, Math.max(0, snapshot.currentTime + offset));
    void controller.seekTo(seconds).catch((cause: unknown) => {
      setError(cause instanceof Error ? cause.message : 'Could not seek in this track.');
    });
  }, [controller, snapshot.currentTime, snapshot.duration]);

  return {
    snapshot,
    error,
    backgroundMusic,
    musicVolume,
    setMusicVolume: useSettingsStore.getState().setMusicVolume,
    playTrack,
    togglePlayback,
    skip,
    seekBy,
  };
}
