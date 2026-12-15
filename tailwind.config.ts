import type { Config } from 'tailwindcss';
import { THEME } from './src/theme';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: THEME.colors.canvas,
        ink: THEME.colors.bodyText,
        muted: THEME.colors.mutedText,
        'nav-cream': THEME.colors.navBg,
        'hero-mint': THEME.colors.heroMint,
        'feature-aqua': THEME.colors.featureAqua,
        'card-border': THEME.colors.cardBorder,
        'table-row': THEME.colors.tableRowTint,
        'table-gray': THEME.colors.tableOthersHeader,
        brand: {
          orange: THEME.colors.orange,
          'orange-hover': THEME.colors.orangeHover,
          'orange-tint': THEME.colors.orangeTint,
          blue: THEME.colors.blueCta,
          'blue-hover': THEME.colors.blueCtaHover,
          navy: THEME.colors.logoNavy,
        },
        status: {
          success: THEME.colors.successGreen,
          fail: THEME.colors.failRed,
        },
        viz: {
          correct: THEME.colors.outcomes.correct,
          'correct-tint': THEME.colors.outcomes.correctTint,
          incorrect: THEME.colors.outcomes.incorrect,
          'incorrect-tint': THEME.colors.outcomes.incorrectTint,
          unattempted: THEME.colors.outcomes.unattempted,
          'unattempted-tint': THEME.colors.outcomes.unattemptedTint,
          'trap-violet': THEME.colors.outcomes.trapViolet,
          'trap-crimson': THEME.colors.outcomes.trapCrimson,
          'trap-tint': THEME.colors.outcomes.trapTint,
        },
      },
      fontFamily: {
        sans: [...THEME.fonts.sans],
        wordmark: [...THEME.fonts.wordmark],
        mono: [...THEME.fonts.mono],
      },
    },
  },
  plugins: [],
};

export default config;
