import type { ViewStyle } from 'react-native';

export const colors = {
  background: '#090B09',
  surface: '#121712',
  surfaceElevated: '#171D18',
  primary: '#1ED760',
  primarySoft: '#A5F3B9',
  textPrimary: '#FFFFFF',
  textSecondary: '#929A92',
  border: '#252D26',
  danger: '#FF7B72',
  food: '#FF9B71',
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  screenTop: 56,
} as const;

export const radii = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
} as const;

export const typography = {
  micro: 9,
  caption: 11,
  body: 14,
  title: 28,
  display: 54,
  weightRegular: '400',
  weightMedium: '500',
  weightSemibold: '600',
  weightBold: '700',
  weightHeavy: '800',
} as const;

export const animation = {
  fast: 140,
  standard: 220,
  screen: 320,
} as const;

export const layout = {
  screenPadding: spacing.xl,
  controlMinimum: 48,
  headerHeight: 44,
} as const;

export const elevation: { card: ViewStyle } = {
  card: {
    shadowColor: '#000000',
    shadowOpacity: 0.22,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
};
