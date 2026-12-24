import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const fonts = [
  ['Elegant', 'ELEGANT', '400', 'normal', 'otf'],
  ['SC Invitation', 'sc-invitation', '400', 'normal', 'woff2'],
  ['Pinyon Script', 'pinyon-latin-400-normal', '400', 'normal', 'woff2'],
  ['Bodoni Moda', 'bodoni-moda-latin-400-normal', '400', 'normal'],
  ['Bodoni Moda', 'bodoni-moda-latin-600-normal', '600', 'normal'],
  ['Cormorant Garamond', 'cormorant-garamond-latin-500-normal', '500', 'normal'],
  ['Cormorant Garamond', 'cormorant-garamond-latin-600-normal', '600', 'normal'],
  ['Cinzel', 'cinzel-latin-700-normal', '700', 'normal'],
  ['Great Vibes', 'great-vibes-latin-400-normal', '400', 'normal'],
  ['DM Sans', 'dm-sans-latin-500-normal', '500', 'normal'],
  ['Cormorant Garamond', 'cormorant-garamond-latin-600-italic', '600', 'italic'],
  ['Cormorant Garamond', 'cormorant-garamond-latin-400-normal', '400', 'normal'],
  ['Cinzel', 'cinzel-latin-500-normal', '500', 'normal'],
  ['Italiana', 'italiana-latin-400-normal', '400', 'normal'],
  ['Cormorant Garamond', 'cormorant-garamond-latin-400-italic', '400', 'italic'],
]

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      keyframes: {
        tickIn: {
          '0%': { transform: 'translate3d(0,-70%,0)', opacity: '0' },
          '100%': { transform: 'translate3d(0,0,0)', opacity: '1' },
        },
        tickOut: {
          '0%': { transform: 'translate3d(0,0,0)', opacity: '1' },
          '100%': { transform: 'translate3d(0,70%,0)', opacity: '0' },
        },
      },
      animation: {
        'tick-in': 'tickIn .38s cubic-bezier(.22,1,.36,1)',
        'tick-out': 'tickOut .38s cubic-bezier(.22,1,.36,1)',
      },
      fontFamily: {
        lettering: ['"SC Invitation"'],
        calligraphy: ['"Pinyon Script"', '"Great Vibes"', 'cursive'],
        date: ['"Bodoni Moda"', 'Georgia', 'serif'],
        roman: ['Cinzel', 'Georgia', 'serif'],
        vows: ['"Great Vibes"', 'cursive'],
        label: ['"DM Sans"', 'Arial', 'sans-serif'],
        display: ['Elegant', 'Italiana', 'Georgia', 'serif'],
        script: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      for (const [family, file, weight, style, ext = 'woff2'] of fonts) {
        addBase({
          '@font-face': {
            fontFamily: family,
            src: `url('/invitation-27/fonts/${file}.${ext}') format('${ext === 'otf' ? 'opentype' : ext === 'ttf' ? 'truetype' : 'woff2'}')`,
            fontWeight: weight,
            fontStyle: style,
            fontDisplay: 'swap',
          },
        })
      }
    }),
  ],
} satisfies Config
