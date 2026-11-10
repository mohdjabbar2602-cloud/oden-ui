/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        oden: {
          // New Editorial Brand Palette
          ivory: "#FAF9F6",       // Primary background
          stone: "#E9E6DF",       // Secondary background
          stoneLight: "#F2EFE9",  // Subtle tertiary background
          charcoal: "#17232D",    // Primary text & headlines
          slate: "#68747A",       // Secondary text
          petrol: "#66847F",      // Brand accent
          petrolHover: "#546E6A", // Brand accent hover
          petrolTint: "#EFF4F2",  // Light accent tint
          petrolDark: "#3D524F",  // Deep accent
          graphite: "#202A30",    // Dark sections & footer
          graphiteDark: "#172025",// Deepest graphite
          graphiteCard: "#27343C",// Dark surface card
          border: "#DCDDD8",      // Soft neutral borders
          borderDark: "#34424B",  // Borders on dark surfaces
          white: "#FFFFFF",       // Clean card canvas
        },
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-sora)", "sans-serif"],
      },
      borderRadius: {
        'lg': '10px',
        'xl': '14px',
        '2xl': '18px',
        '3xl': '22px',
        'hero': '24px',
        'panel': '16px',
        'btn': '10px',
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(23, 35, 45, 0.04), 0 1px 2px -1px rgba(23, 35, 45, 0.04)',
        'elevated': '0 8px 24px -6px rgba(23, 35, 45, 0.06), 0 2px 6px -2px rgba(23, 35, 45, 0.03)',
        'editorial': '0 20px 48px -12px rgba(23, 35, 45, 0.09), 0 1px 2px 0 rgba(23, 35, 45, 0.03)',
        'petrol-glow': '0 0 35px -8px rgba(102, 132, 127, 0.35)',
        'dark-panel': '0 20px 40px -15px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
