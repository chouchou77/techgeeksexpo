/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080B12',
        panel: '#0D1320',
        neon: '#42FF9A',
        electric: '#38BDF8',
        violet: '#A78BFA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Cairo', 'sans-serif'],
        arabic: ['Cairo', '"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      boxShadow: {
        'neon-sm': '0 0 20px rgba(66, 255, 154, 0.18)',
        neon: '0 0 35px rgba(66, 255, 154, 0.28)',
        'neon-lg': '0 0 70px rgba(66, 255, 154, 0.22)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.42)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 12s ease-in-out infinite reverse',
        'pulse-glow': 'pulseGlow 2.8s ease-in-out infinite',
        'scan': 'scan 8s linear infinite',
        'drift': 'drift 22s linear infinite',
        'spin-slow': 'spin 16s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 22px rgba(66,255,154,0.22)' },
          '50%': { boxShadow: '0 0 46px rgba(66,255,154,0.5)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        drift: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '120px 240px' },
        },
      },
    },
  },
  plugins: [],
}
