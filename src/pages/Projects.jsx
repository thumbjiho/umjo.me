import { useState } from "react";
import { flushSync } from "react-dom";
import { Segmented } from "sourdonut/react";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../data/projects";

const STORE_KEY = "umjo:project-columns";
// Lucide columns-2 / columns-4 모양. 글자 대신 아이콘만 보이고, 읽기 프로그램에는 "2열" "4열" 로 읽힌다
function ColumnsIcon({ cols }) {
  const lines = cols === 2 ? ["M12 3v18"] : ["M7.5 3v18", "M12 3v18", "M16.5 3v18"];
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      {lines.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const OPTIONS = [2, 4].map((n) => ({
  value: n,
  label: (
    <>
      <ColumnsIcon cols={n} />
      <span className="sr-only">{n}열</span>
    </>
  ),
}));

function savedColumns() {
  try {
    return Number(localStorage.getItem(STORE_KEY)) === 4 ? 4 : 2;
  } catch {
    return 2;
  }
}

// 카드마다 잠깐 이름을 붙여, 열 수가 바뀔 때 카드들이 새 자리로 미끄러져 가게 한다
function withCardTransition(update) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) return update();
  const cards = [...document.querySelectorAll("[data-project]")];
  cards.forEach((el) => el.style.setProperty("view-transition-name", `card-${el.dataset.project}`));
  const t = document.startViewTransition(() => flushSync(update));
  t.finished.finally(() => cards.forEach((el) => el.style.removeProperty("view-transition-name")));
}

export default function Projects() {
  const [columns, setColumns] = useState(savedColumns);

  const change = (value) => {
    if (value === columns) return;
    try {
      localStorage.setItem(STORE_KEY, String(value));
    } catch {}
    withCardTransition(() => setColumns(value));
  };

  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <h1 className="site-title">프로젝트</h1>
        <Segmented label="한 줄에 보이는 프로젝트 수" options={OPTIONS} value={columns} onChange={change} />
      </div>
      <ProjectGrid projects={projects} columns={columns} />
    </>
  );
}
