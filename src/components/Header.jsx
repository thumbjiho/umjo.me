import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IconButton } from "sourdonut/react";
import { useTheme } from "../contexts/ThemeContext";
import { useEffects } from "../contexts/EffectsContext";
import LiveLogo from "./LiveLogo";

const navLinks = [
  { to: "/", label: "홈" },
  { to: "/writing", label: "블로그" },
  { to: "/projects", label: "프로젝트" },
  { to: "/gears", label: "장비" },
  // 매체(/watching)는 잠시 메뉴에서 숨긴다. 페이지와 주소는 그대로 있다
  { to: "/about", label: "소개" },
];

// 체스보드(디더) 아이콘. 켜져 있으면 칸이 칠해지고, 꺼져 있으면 빈 격자만 남는다
function CheckerIcon({ on }) {
  return (
    <svg className="sd-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      {on ? (
        <path fill="currentColor" stroke="none" d="M3.5 3.5h5.67v5.67H3.5zM14.83 3.5h5.67v5.67h-5.67zM9.17 9.17h5.66v5.66H9.17zM3.5 14.83h5.67v5.67H3.5zM14.83 14.83h5.67v5.67h-5.67z" />
      ) : (
        <path strokeWidth="1" d="M9.17 3.5v17M14.83 3.5v17M3.5 9.17h17M3.5 14.83h17" />
      )}
    </svg>
  );
}

// 햄버거(줄 세 개) / 닫기(X). Lucide 와 같은 선 굵기
function MenuIcon({ open }) {
  return (
    <svg className="sd-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

// 이름 · 페이지 · 효과 · 테마. 좁은 화면(sm 미만)에서는 페이지 링크가 햄버거 메뉴 안으로 들어간다. 페이지 이름은 흐리게, 지금 페이지만 밝게(SourDonut 카탈로그 머리줄과 같은 결)
export default function Header() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { effects, toggleEffects } = useEffects();
  const [open, setOpen] = useState(false);

  // 페이지를 옮기면 닫고, 열려 있을 때 Esc 로도 닫는다
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // 홈("/")은 정확히 같을 때만, 나머지는 하위 주소까지 지금 페이지로 본다
  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));
  const linkClass = (to) =>
    `no-underline transition-colors duration-200 hover:text-fg ${isActive(to) ? "text-fg font-medium" : "text-fg-dim"}`;

  return (
    // 항상 위에 붙어 있다. 바탕은 화면 폭 전체로 깔고(before), 아래 내용이 살짝 비치게 흐린다
    <nav className="sticky top-0 z-40 mb-11 flex items-center gap-5 py-5 before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] before:backdrop-blur-md before:content-[''] max-sm:mb-8 max-sm:gap-3 max-sm:py-4">
      {/* 로고: 마크 + 두 줄 글자, ABC Areal. 문구는 흐리게, umjo.me 만 굵고 밝게 */}
      <Link
        to="/"
        aria-label="umjo.me 홈"
        className="mr-auto flex select-none items-center gap-2.5 font-['ABC_Areal',var(--font)] text-[length:var(--text-3)] leading-[1.15] tracking-[-0.005em] text-fg-dim no-underline"
      >
        {/* 메인 로고 마크(파비콘과 같은 2×2 건물). 마우스 방향·거리에 따라 시점과 화각이 바뀐다. 글자색을 따른다 */}
        <LiveLogo className="h-[2.1em] w-[2.1em] shrink-0 text-fg" />
        <span>
          made with love
          <br />
          by <span className="font-bold text-fg">umjo.me</span>
        </span>
      </Link>
      {/* 넓은 화면: 페이지 링크를 한 줄로 */}
      <div className="flex items-center gap-5 max-sm:hidden">
        {navLinks.map(({ to, label }) => (
          <Link key={to} to={to} aria-current={isActive(to) ? "page" : undefined} className={`text-[length:var(--text-3)] ${linkClass(to)}`}>
            {label}
          </Link>
        ))}
      </div>
      {/* 디더·테마 버튼은 한 묶음으로 붙여 둔다(버튼 자체 여백만 남긴다) */}
      <div className="flex items-center gap-1">
        {/* 디더 효과 토글. 아이콘이 지금 상태를 보여 준다(켜짐 = 칠한 체스보드) */}
        <button
          type="button"
          className="sd-iconbtn"
          aria-label="디더 효과"
          aria-pressed={effects}
          title={effects ? "디더 끄기" : "디더 켜기"}
          onClick={toggleEffects}
        >
          <CheckerIcon on={effects} />
        </button>
        <IconButton icon={theme === "dark" ? "sun" : "moon"} label={theme === "dark" ? "밝게 보기" : "어둡게 보기"} onClick={toggleTheme} />
        {/* 좁은 화면: 햄버거 버튼 */}
        <button
          type="button"
          className="sd-iconbtn sm:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>
      </div>
      {/* 좁은 화면: 헤더 바로 아래로 펼쳐지는 메뉴. 바탕은 헤더와 같이 화면 폭 전체 */}
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full flex flex-col pb-4 before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:border-b before:border-rule before:bg-[color-mix(in_srgb,var(--bg)_95%,transparent)] before:backdrop-blur-md before:content-[''] sm:hidden"
        >
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} aria-current={isActive(to) ? "page" : undefined} className={`py-2.5 text-[length:var(--text-5)] ${linkClass(to)}`}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
