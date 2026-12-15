/**
 * Single source of truth for Acadza DOST 2.0 brand tokens.
 * Values were sampled by eye from live acadza.com and are mirrored into tailwind.config.ts.
 */
export const THEME = {
  colors: {
    canvas: '#FCFCFC',
    bodyText: '#121212',
    mutedText: '#5B6472',
    navBg: '#FFFBEE',
    heroMint: '#EAFBF2',
    featureAqua: '#E1FFFA',
    cardSurface: '#FFFFFF',
    cardBorder: '#E6EBF1',
    tableRowTint: '#F8FBFE',
    tableOthersHeader: '#F3F3F3',
    orange: '#E1671B',
    orangeHover: '#C95A14',
    orangeTint: '#FDEBDD',
    blueCta: '#1148F5',
    blueCtaHover: '#0B38C4',
    logoNavy: '#1F2747',
    successGreen: '#22C55E',
    failRed: '#EF4444',
    outcomes: {
      correct: '#10B981',
      correctTint: '#ECFDF5',
      incorrect: '#EF4444',
      incorrectTint: '#FEF2F2',
      unattempted: '#64748B',
      unattemptedTint: '#F1F5F9',
      trapViolet: '#7C3AED',
      trapCrimson: '#DC2626',
      trapTint: '#F5F3FF',
    },
  },
  fonts: {
    sans: ['Nunito', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
    wordmark: ['Montserrat', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
  },
  radii: {
    button: '0.5rem', // rounded-lg
    card: '1rem',     // rounded-2xl
  },
} as const;

export type ThemeTokens = typeof THEME;
