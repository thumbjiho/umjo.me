import { Link, useLocation } from "react-router-dom";
import { IconButton } from "sourdonut/react";
import { useTheme } from "../contexts/ThemeContext";

const navLinks = [
  { to: "/writing", label: "블로그" },
  { to: "/projects", label: "프로젝트" },
  { to: "/gears", label: "장비" },
  { to: "/watching", label: "매체" },
  { to: "/about", label: "소개" },
];

// 이름 · 페이지 · 테마. 페이지 이름은 흐리게, 지금 페이지만 밝게(SourDonut 카탈로그 머리줄과 같은 결)
export default function Header() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="flex items-center gap-5 mb-16 max-sm:mb-12 max-sm:gap-3">
      <Link to="/" className="mr-auto text-[length:var(--text-4)] font-medium tracking-[-0.01em] text-fg no-underline">
        umjo.me
      </Link>
      {navLinks.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          aria-current={pathname.startsWith(to) ? "page" : undefined}
          className={`text-[length:var(--text-3)] no-underline transition-colors duration-200 hover:text-fg ${
            pathname.startsWith(to) ? "text-fg font-medium" : "text-fg-dim"
          }`}
        >
          {label}
        </Link>
      ))}
      <IconButton icon={theme === "dark" ? "sun" : "moon"} label={theme === "dark" ? "밝게 보기" : "어둡게 보기"} onClick={toggleTheme} />
    </nav>
  );
}
