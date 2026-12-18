/** Tailwind v3 — the design tokens live here.
 *  Colours and fonts point at the CSS variables in src/styles/theme.css,
 *  so light/dark and Arabic/English all come from one place.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        paper2: 'var(--paper-2)',
        ink: 'var(--ink)',
        ink72: 'var(--ink-72)',
        ink50: 'var(--ink-50)',
        muted: 'var(--muted)',
        rule: 'var(--rule)',
        rulesoft: 'var(--rule-soft)',
        accent: 'var(--accent)',
        teal: 'var(--teal)',
      },
      fontFamily: {
        serif: ['var(--serif)'],
        sans: ['var(--sans)'],
        ar: ['var(--ar)'],
      },
      spacing: {
        frame: 'var(--frame)',
        rail: 'var(--rail)',
        topbar: 'var(--top)',
        bottombar: 'var(--bottom)',
      },
      transitionTimingFunction: { ease: 'cubic-bezier(0.22, 0.61, 0.24, 1)' },
      maxWidth: { text: '54ch' },
    },
  },
  plugins: [],
}
