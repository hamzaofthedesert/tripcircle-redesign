/**
 * Golden Hour Luxury — Design System Tokens
 * "If Airbnb and a high-end travel magazine had a filthy, beautiful baby."
 */

export const Colors = {
  night: '#0F0F0F',
  night900: '#0A0A0A',
  night800: '#141414',
  night700: '#1A1A1A',

  gold: '#D97706',
  gold400: '#F59E0B',
  gold300: '#FBBF24',
  gold200: '#FDE68A',

  coral: '#F43F5E',
  coral400: '#FB7185',
  coral300: '#FDA4AF',

  moss: '#166534',
  moss400: '#22C55E',
  moss300: '#4ADE80',

  // Glass surfaces
  glass: 'rgba(255,255,255,0.06)',
  glassStrong: 'rgba(255,255,255,0.10)',
  glassBorder: 'rgba(255,255,255,0.08)',

  text: {
    primary: '#F5F0E8',    // warm white
    secondary: '#A8A29E',  // warm gray
    tertiary: '#78716C',   // muted warm gray
  },
} as const;

export const Typography = {
  display: {
    fontSize: 36,
    fontWeight: '800' as const,
    letterSpacing: -1,
    fontFamily: 'System',  // Satoshi / Neue Montreal when available
  },
  heading: {
    fontSize: 24,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    fontFamily: 'System',
  },
  title: {
    fontSize: 18,
    fontWeight: '600' as const,
    fontFamily: 'System',
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    fontFamily: 'System',
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    letterSpacing: 1,
    fontFamily: 'System',
  },
  serif: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Shadows = {
  glow: {
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;
