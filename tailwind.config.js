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
        // 데스크톱에서는 넓게 써서 프로젝트 썸네일을 크게 보여 준다
        "site-wide": "1200px",
        // 글 본문은 데스크톱에서도 원래 사이트 폭(620 - 좌우 여백)으로 읽힌다
        prose: "572px",
      },
    },
  },
  plugins: [],
};
