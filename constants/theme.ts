import { Platform } from 'react-native';

export const colors = {
  navy900: '#050810',
  navy800: '#0A0E1A',
  navy700: '#0F1628',
  navy600: '#151D35',
  navy500: '#1C2744',
  gold: '#D4AF37',
  goldLight: '#F5D76E',
  goldGlow: 'rgba(212, 175, 55, 0.35)',
  goldMuted: 'rgba(212, 175, 55, 0.15)',
  sunrise: '#FF8C42',
  sunset: '#FF6B35',
  noon: '#FFE4A0',
  moon: '#E8EEF7',
  moonGlow: 'rgba(200, 220, 255, 0.25)',
  text: '#F5F7FA',
  textMuted: '#8B95A8',
  textDim: '#5C6678',
  success: '#34D399',
  danger: '#F87171',
  warning: '#FBBF24',
  glass: 'rgba(255, 255, 255, 0.06)',
  glassBorder: 'rgba(255, 255, 255, 0.12)',
  glassHighlight: 'rgba(255, 255, 255, 0.08)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const typography = {
  hero: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.5 },
  h1: { fontSize: 24, fontWeight: '700' as const },
  h2: { fontSize: 20, fontWeight: '600' as const },
  h3: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
  micro: { fontSize: 11, fontWeight: '500' as const },
};

export const shadows = {
  glow: Platform.select({
    web: { boxShadow: '0 0 12px rgba(212, 175, 55, 0.4)' },
    default: {
      shadowColor: colors.gold,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 8,
    },
  })!,
  card: Platform.select({
    web: { boxShadow: '0 8px 16px rgba(0, 0, 0, 0.35)' },
    default: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.35,
      shadowRadius: 16,
      elevation: 6,
    },
  })!,
};