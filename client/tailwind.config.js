/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      colors: {
        // Admin screens keep their dark palette
        primary: {
          dark: '#1E1E2D',
          light: '#2D2D42',
        },
        accent: {
          purple: '#8B5CF6',
        },
        gray: {
          100: '#F3F4F6',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },

        // ─── New public palette ───
        paper:  '#FAFAF7',       // warm off-white
        card:   '#FFFFFF',       // pure white for cards
        line:   '#E8E5DE',       // warm neutral divider
        ink:    '#1A1A1A',       // near-black
        muted:  '#7A756B',       // warm gray caption text
        subtle: '#B5B0A5',      // even lighter muted

        // Accent: earthy terracotta — no blue/purple anywhere
        terra: {
          DEFAULT: '#C2512A',
          dark:    '#A23E1D',
          light:   '#F5E6DF',
        },
        // Score badges
        score: {
          good:     '#2D6A4F',
          'good-bg':'#D8F3DC',
          mid:      '#B08C1A',
          'mid-bg': '#FFF3CD',
          low:      '#A4312C',
          'low-bg': '#FDDEDE',
          none:     '#9CA3AF',
          'none-bg':'#F3F4F6',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        card: '0.5rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
