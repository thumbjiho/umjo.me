/** @type {import('tailwindcss').Config} */
// 값은 SourDonut 토큰(sourdonut/tokens.css)에서 온다. 여기서는 Tailwind 이름만 잇는다
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        fg: "var(--fg)",
        "fg-dim": "var(--fg-dim)",
        "fg-faint": "var(--fg-faint)",
        bg: "var(--bg)",
        rule: "var(--line)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
      },
      fontFamily: {
        serif: ["var(--font)"],
        sans: ["var(--font)"],
      },
      maxWidth: {
        site: "620px",
      },
    },
  },
  plugins: [],
};
