export type MusicMood = 'Ambient' | 'Focus' | 'Energy' | 'Warm' | 'Night';
export type MusicTheme = 'emerald' | 'midnight' | 'sunset' | 'violet' | 'ocean' | 'crimson' | 'aurora' | 'starlight';

export type TrackMetadata = {
  id: string;
  title: string;
  artist: string;
  album: string;
  artworkColor: string;
  theme: MusicTheme;
  mood: MusicMood;
  gameplayProfile: 'steady' | 'flow' | 'sprint';
  durationSeconds: number;
  audioAsset: string;
  artworkAsset: string;
  attribution: {
    creator: 'Snakeify Studio';
    metadata: 'Original Snakeify demo metadata';
    recording: 'Original synthesized Snakeify loop';
  };
};

export const musicCatalogue: TrackMetadata[] = [
  { id: 'demo-01', title: 'Soft Current', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#245746', theme: 'emerald', mood: 'Ambient', gameplayProfile: 'flow', durationSeconds: 10.000, audioAsset: 'audio/demo-01.wav', artworkAsset: 'artwork/demo-01.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-02', title: 'Glass Garden', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#31534A', theme: 'emerald', mood: 'Ambient', gameplayProfile: 'steady', durationSeconds: 9.231, audioAsset: 'audio/demo-02.wav', artworkAsset: 'artwork/demo-02.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-03', title: 'Blue Hour Walk', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#293B60', theme: 'midnight', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 10.909, audioAsset: 'audio/demo-03.wav', artworkAsset: 'artwork/demo-03.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-04', title: 'Slow Orbit', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#354268', theme: 'midnight', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 10.435, audioAsset: 'audio/demo-04.wav', artworkAsset: 'artwork/demo-04.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-05', title: 'Small Hours', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#3D385C', theme: 'violet', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 11.429, audioAsset: 'audio/demo-05.wav', artworkAsset: 'artwork/demo-05.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-06', title: 'Open Window', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#6A513A', theme: 'sunset', mood: 'Warm', gameplayProfile: 'steady', durationSeconds: 9.600, audioAsset: 'audio/demo-06.wav', artworkAsset: 'artwork/demo-06.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-07', title: 'First Light', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#746044', theme: 'sunset', mood: 'Warm', gameplayProfile: 'flow', durationSeconds: 8.889, audioAsset: 'audio/demo-07.wav', artworkAsset: 'artwork/demo-07.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-08', title: 'Clear Lines', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#275C63', theme: 'ocean', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 10.000, audioAsset: 'audio/demo-08.wav', artworkAsset: 'artwork/demo-08.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-09', title: 'Tidal Memory', artist: 'Snakeify Studio', album: 'Low Tide', artworkColor: '#1F5660', theme: 'ocean', mood: 'Ambient', gameplayProfile: 'flow', durationSeconds: 10.667, audioAsset: 'audio/demo-09.wav', artworkAsset: 'artwork/demo-09.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-10', title: 'Low Tide', artist: 'Snakeify Studio', album: 'Low Tide', artworkColor: '#294B5D', theme: 'midnight', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 9.796, audioAsset: 'audio/demo-10.wav', artworkAsset: 'artwork/demo-10.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-11', title: 'Warm Static', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#704337', theme: 'crimson', mood: 'Warm', gameplayProfile: 'flow', durationSeconds: 9.412, audioAsset: 'audio/demo-11.wav', artworkAsset: 'artwork/demo-11.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-12', title: 'Paper Lanterns', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#764D3C', theme: 'sunset', mood: 'Ambient', gameplayProfile: 'steady', durationSeconds: 10.213, audioAsset: 'audio/demo-12.wav', artworkAsset: 'artwork/demo-12.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-13', title: 'Still Room', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#245746', theme: 'emerald', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 11.163, audioAsset: 'audio/demo-13.wav', artworkAsset: 'artwork/demo-13.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-14', title: 'Long Way Home', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#293B60', theme: 'midnight', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 11.707, audioAsset: 'audio/demo-14.wav', artworkAsset: 'artwork/demo-14.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-15', title: 'Bright Side Street', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#6A513A', theme: 'sunset', mood: 'Energy', gameplayProfile: 'sprint', durationSeconds: 8.276, audioAsset: 'audio/demo-15.wav', artworkAsset: 'artwork/demo-15.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-16', title: 'Good Company', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#704337', theme: 'crimson', mood: 'Energy', gameplayProfile: 'sprint', durationSeconds: 8.571, audioAsset: 'audio/demo-16.wav', artworkAsset: 'artwork/demo-16.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-17', title: 'Neonless', artist: 'Snakeify Studio', album: 'Low Tide', artworkColor: '#1F5660', theme: 'ocean', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 9.600, audioAsset: 'audio/demo-17.wav', artworkAsset: 'artwork/demo-17.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-18', title: 'Velvet Steps', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#3D385C', theme: 'violet', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 10.909, audioAsset: 'audio/demo-18.wav', artworkAsset: 'artwork/demo-18.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-19', title: 'Easy Does It', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#31534A', theme: 'emerald', mood: 'Warm', gameplayProfile: 'steady', durationSeconds: 9.057, audioAsset: 'audio/demo-19.wav', artworkAsset: 'artwork/demo-19.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
  { id: 'demo-20', title: 'Last Train Slowly', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#354268', theme: 'midnight', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 12.000, audioAsset: 'audio/demo-20.wav', artworkAsset: 'artwork/demo-20.png', attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Original synthesized Snakeify loop' } },
];

export function filterTracks(tracks: TrackMetadata[], query: string, mood: MusicMood | 'All'): TrackMetadata[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return tracks.filter((track) => {
    const matchesMood = mood === 'All' || track.mood === mood;
    const searchable = `${track.title} ${track.artist} ${track.album}`.toLocaleLowerCase();
    return matchesMood && (!normalizedQuery || searchable.includes(normalizedQuery));
  });
}
