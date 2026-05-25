import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1C1C1E',
        ink2: '#2a2a2d',
        paper: '#F5F0E8',
        paper2: '#EDE8DF',
        orange: '#FF4D00',
        orange2: '#ff6620',
        lgray: '#c8c8cc',
      },
      fontFamily: {
        jakarta: ['var(--font-jakarta)', 'sans-serif'],
        fraunces: ['var(--font-fraunces)', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter: '-0.03em',
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        blink: 'blink 2s ease-in-out infinite',
        waf: 'waf 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        waf: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
