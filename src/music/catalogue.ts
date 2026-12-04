export type MusicMood = 'Ambient' | 'Focus' | 'Energy' | 'Warm' | 'Night';
export type MusicTheme = 'emerald' | 'midnight' | 'sunset' | 'violet' | 'ocean' | 'crimson';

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
  audioAsset: null;
  attribution: {
    creator: 'Snakeify Studio';
    metadata: 'Original Snakeify demo metadata';
    recording: 'Not included';
  };
};

export const musicCatalogue: TrackMetadata[] = [
  { id: 'demo-01', title: 'Soft Current', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#245746', theme: 'emerald', mood: 'Ambient', gameplayProfile: 'flow', durationSeconds: 184, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-02', title: 'Glass Garden', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#31534A', theme: 'emerald', mood: 'Ambient', gameplayProfile: 'steady', durationSeconds: 201, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-03', title: 'Blue Hour Walk', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#293B60', theme: 'midnight', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 195, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-04', title: 'Slow Orbit', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#354268', theme: 'midnight', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 212, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-05', title: 'Small Hours', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#3D385C', theme: 'violet', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 176, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-06', title: 'Open Window', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#6A513A', theme: 'sunset', mood: 'Warm', gameplayProfile: 'steady', durationSeconds: 189, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-07', title: 'First Light', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#746044', theme: 'sunset', mood: 'Warm', gameplayProfile: 'flow', durationSeconds: 205, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-08', title: 'Clear Lines', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#275C63', theme: 'ocean', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 193, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-09', title: 'Tidal Memory', artist: 'Snakeify Studio', album: 'Low Tide', artworkColor: '#1F5660', theme: 'ocean', mood: 'Ambient', gameplayProfile: 'flow', durationSeconds: 222, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-10', title: 'Low Tide', artist: 'Snakeify Studio', album: 'Low Tide', artworkColor: '#294B5D', theme: 'midnight', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 186, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-11', title: 'Warm Static', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#704337', theme: 'crimson', mood: 'Warm', gameplayProfile: 'flow', durationSeconds: 198, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-12', title: 'Paper Lanterns', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#764D3C', theme: 'sunset', mood: 'Ambient', gameplayProfile: 'steady', durationSeconds: 209, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-13', title: 'Still Room', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#245746', theme: 'emerald', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 191, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-14', title: 'Long Way Home', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#293B60', theme: 'midnight', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 217, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-15', title: 'Bright Side Street', artist: 'Snakeify Studio', album: 'Daylight Notes', artworkColor: '#6A513A', theme: 'sunset', mood: 'Energy', gameplayProfile: 'sprint', durationSeconds: 179, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-16', title: 'Good Company', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#704337', theme: 'crimson', mood: 'Energy', gameplayProfile: 'sprint', durationSeconds: 203, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-17', title: 'Neonless', artist: 'Snakeify Studio', album: 'Low Tide', artworkColor: '#1F5660', theme: 'ocean', mood: 'Focus', gameplayProfile: 'steady', durationSeconds: 188, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-18', title: 'Velvet Steps', artist: 'Snakeify Studio', album: 'After the Lights', artworkColor: '#3D385C', theme: 'violet', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 196, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-19', title: 'Easy Does It', artist: 'Snakeify Studio', album: 'Quiet Motion', artworkColor: '#31534A', theme: 'emerald', mood: 'Warm', gameplayProfile: 'steady', durationSeconds: 181, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
  { id: 'demo-20', title: 'Last Train Slowly', artist: 'Snakeify Studio', album: 'Soft Signal', artworkColor: '#354268', theme: 'midnight', mood: 'Night', gameplayProfile: 'flow', durationSeconds: 214, audioAsset: null, attribution: { creator: 'Snakeify Studio', metadata: 'Original Snakeify demo metadata', recording: 'Not included' } },
];

export function filterTracks(tracks: TrackMetadata[], query: string, mood: MusicMood | 'All'): TrackMetadata[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return tracks.filter((track) => {
    const matchesMood = mood === 'All' || track.mood === mood;
    const searchable = `${track.title} ${track.artist} ${track.album}`.toLocaleLowerCase();
    return matchesMood && (!normalizedQuery || searchable.includes(normalizedQuery));
  });
}
