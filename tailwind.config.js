/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#090910',
        'midnight-alt': '#0E0D18',
        surface: '#171525',
        line: '#2A2640',
        fuchsia: '#F20ABF',
        lavender: '#B56AF5',
        lilac: '#DCCBFF',
        ink: '#F4F1FA',
        'ink-muted': '#A8A2BF',
        subtle: '#8C86A3',
        amber: '#FFB347',
        'amber-soft': '#FFC46B',
        'status-green': '#6EE7B7',
        'status-amber': '#FCD34D',
        'map-dot': '#B49BD8',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        shell: '1180px',
      },
      letterSpacing: {
        label: '0.16em',
      },
      boxShadow: {
        window:
          '0 30px 80px -30px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(42, 38, 64, 0.4)',
        glow: '0 18px 60px -20px rgba(181, 106, 245, 0.28)',
        'glow-soft': '0 0 32px rgba(181, 106, 245, 0.14)',
        'glow-fuchsia': '0 10px 34px rgba(242, 10, 191, 0.3)',
        amber: '0 0 60px rgba(255, 179, 71, 0.22)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'status-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.82)' },
        },
        'slow-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
      },
      animation: {
        'status-pulse': 'status-pulse 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
