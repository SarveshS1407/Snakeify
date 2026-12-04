import type { MusicTheme, TrackMetadata } from '../music/catalogue.ts';

export type MusicThemeTokens = {
  id: MusicTheme;
  background: string;
  surface: string;
  surfaceElevated: string;
  board: string;
  border: string;
  primary: string;
  primarySoft: string;
  textPrimary: string;
  textSecondary: string;
  food: string;
  snakeHead: string;
  snakeBody: string;
  ambientGlow: string;
};

export const musicThemes: Record<MusicTheme, MusicThemeTokens> = {
  emerald: {
    id: 'emerald', background: '#090D0A', surface: '#111812', surfaceElevated: '#17221A', board: '#101811', border: '#26372B',
    primary: '#1ED760', primarySoft: '#A5F3B9', textPrimary: '#FFFFFF', textSecondary: '#9CA99F', food: '#FF9B71', snakeHead: '#C8FFD5', snakeBody: '#1ED760', ambientGlow: '#123C23',
  },
  midnight: {
    id: 'midnight', background: '#090B12', surface: '#111522', surfaceElevated: '#181E2D', board: '#0F1420', border: '#29334B',
    primary: '#8EA9FF', primarySoft: '#CBD7FF', textPrimary: '#F8FAFF', textSecondary: '#9BA7C0', food: '#FFC078', snakeHead: '#DFE7FF', snakeBody: '#7695F5', ambientGlow: '#202B55',
  },
  sunset: {
    id: 'sunset', background: '#120D0B', surface: '#1B1411', surfaceElevated: '#261A15', board: '#17110F', border: '#423027',
    primary: '#FF9A70', primarySoft: '#FFD0B8', textPrimary: '#FFF9F6', textSecondary: '#BBA59A', food: '#FFE08A', snakeHead: '#FFE2D5', snakeBody: '#F08058', ambientGlow: '#593023',
  },
  violet: {
    id: 'violet', background: '#100C15', surface: '#191321', surfaceElevated: '#221A2E', board: '#15101D', border: '#3A2C4D',
    primary: '#BE9BFF', primarySoft: '#E0CCFF', textPrimary: '#FCF9FF', textSecondary: '#B1A2C1', food: '#FF9BC1', snakeHead: '#EBDDFF', snakeBody: '#A77AF0', ambientGlow: '#382456',
  },
  ocean: {
    id: 'ocean', background: '#081113', surface: '#101A1D', surfaceElevated: '#172427', board: '#0D181B', border: '#244044',
    primary: '#58CFD2', primarySoft: '#B4F4F1', textPrimary: '#F5FFFF', textSecondary: '#95B2B4', food: '#FFB881', snakeHead: '#D7FFFC', snakeBody: '#35B8BF', ambientGlow: '#12464A',
  },
  crimson: {
    id: 'crimson', background: '#130B0C', surface: '#1C1214', surfaceElevated: '#281719', board: '#180F11', border: '#47282C',
    primary: '#FF7885', primarySoft: '#FFC2C8', textPrimary: '#FFF8F8', textSecondary: '#B99EA1', food: '#FFD184', snakeHead: '#FFE0E2', snakeBody: '#E95D70', ambientGlow: '#5C202B',
  },
  aurora: {
    id: 'aurora', background: '#07120F', surface: '#10221D', surfaceElevated: '#183129', board: '#0C1A16', border: '#2A5142',
    primary: '#55E0B0', primarySoft: '#C2FFE8', textPrimary: '#F7FFFB', textSecondary: '#9ABFAF', food: '#FFD27A', snakeHead: '#D3FFF1', snakeBody: '#35C597', ambientGlow: '#14573D',
  },
  starlight: {
    id: 'starlight', background: '#0C0B16', surface: '#171426', surfaceElevated: '#211D37', board: '#131123', border: '#3C355C',
    primary: '#BFA8FF', primarySoft: '#E5DAFF', textPrimary: '#FCFAFF', textSecondary: '#ADA4C9', food: '#FFAECA', snakeHead: '#F1E8FF', snakeBody: '#A68BFF', ambientGlow: '#35245B',
  },
};

export function getMusicTheme(theme: MusicTheme): MusicThemeTokens {
  return musicThemes[theme];
}

export function getTrackTheme(track: Pick<TrackMetadata, 'theme'>): MusicThemeTokens {
  return getMusicTheme(track.theme);
}

export type ThemeSnakeSkin = 'classic-green' | 'emerald-glow' | 'shadow' | 'aurora-skin' | 'coral-skin' | 'prism-skin';

export function getSnakeColors(theme: MusicThemeTokens, skin: ThemeSnakeSkin): { head: string; body: string } {
  if (skin === 'shadow') return { head: '#D0D7D2', body: '#828B85' };
  if (skin === 'aurora-skin') return { head: '#D3FFF1', body: '#35C597' };
  if (skin === 'coral-skin') return { head: '#FFE5D8', body: '#F47D5A' };
  if (skin === 'prism-skin') return { head: '#F4D8FF', body: '#A886F7' };
  if (skin === 'emerald-glow') return { head: theme.snakeHead, body: theme.snakeBody };
  return { head: theme.primarySoft, body: theme.primary };
}
