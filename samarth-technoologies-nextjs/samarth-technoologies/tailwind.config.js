/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0E1B1A",        // near-black teal-charcoal background
        paper: "#F6F2E8",      // warm certificate-paper background
        teal: {
          DEFAULT: "#0F4C46",
          deep: "#0A3530",
          light: "#176B62",
        },
        brass: {
          DEFAULT: "#C28F3D",
          light: "#E0B262",
          dark: "#9A6E2A",
        },
        rust: "#B5482A",
        slate: {
          ink: "#27312F",
          mid: "#5B6664",
          line: "#DAD3C2",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-plex)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
      },
      boxShadow: {
        seal: "0 1px 0 rgba(194,143,61,0.4), 0 10px 30px -12px rgba(14,27,26,0.45)",
      },
    },
  },
  plugins: [],
};
