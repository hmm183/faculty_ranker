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
        gray: {
          100: '#F3F4F6',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },

        // ─── Crisp Editorial Palette (Zero gradients, zero blue/purple) ───
        paper:    '#EFECE5',     // warm limestone canvas — crisp white cards stand out
        card:     '#FFFFFF',     // pure white card surface
        'card-alt': '#F7F5F0',   // subtle footer strip inside cards
        obsidian: '#151412',     // deep warm charcoal-black anchor (navbar, footer, active states)
        'obsidian-light': '#24221E',
        line:     '#D4CEC2',     // visible warm stone divider
        'line-subtle': '#E6E1D6',
        ink:      '#151412',     // crisp primary text
        muted:    '#4E4940',     // high-contrast secondary text
        subtle:   '#787166',     // readable tertiary text

        // Accent: punchy burnt terracotta / vermilion
        terra: {
          DEFAULT: '#C8431F',
          dark:    '#A63314',
          bright:  '#E0532C',
          light:   '#FBEAE5',
        },

        // Score indicators: vivid & legible, never washed out
        score: {
          good:       '#0F5329',
          'good-bg':  '#D1FADF',
          'good-bar': '#15803D',
          'good-ring':'#86EFAC',
          mid:        '#78350F',
          'mid-bg':   '#FEF0C7',
          'mid-bar':  '#D97706',
          'mid-ring': '#FCD34D',
          low:        '#881313',
          'low-bg':   '#FEE2E2',
          'low-bar':  '#DC2626',
          'low-ring': '#FCA5A5',
          none:       '#6B655B',
          'none-bg':  '#EDE9E0',
          'none-bar': '#D4CEC2',
          'none-ring':'#D4CEC2',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(21, 20, 18, 0.06), 0 2px 6px rgba(21, 20, 18, 0.04)',
        'card-hover': '0 10px 24px -4px rgba(21, 20, 18, 0.12), 0 2px 6px rgba(21, 20, 18, 0.06)',
      },
      borderRadius: {
        card: '0.75rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
