import { Link, useNavigate } from "react-router-dom";
import { openProject, isPlainClick } from "../lib/projectTransition";
import DitherImage from "./DitherImage";
import { useTheme } from "../contexts/ThemeContext";

// 썸네일: 검정 바탕에 밝은 잉크 한 색으로 4×4 베이어 디더링. 마우스를 올리면 그 지점부터
// 색 없이 한 점씩 고르게 벗겨지며 원본이 드러난다. 무작위 지점 한 곳에서도 함께 퍼진다
const INK_LIGHT = "#e6dfcc";
const INK_DARK = "#0b0b0b";

// 테마에 따라 잉크와 종이를 맞바꾼다. 다크 모드: 검정 종이에 밝은 잉크(밝기가 뒤집힌 음화),
// 라이트 모드: 밝은 종이에 검정 잉크(원래 밝기 그대로).
// 사람 사진처럼 음화가 어색한 이미지는 { invert: false } 로 테마와 상관없이 늘 밝은 종이에 찍는다
export function useThumbDither({ invert = true } = {}) {
  const { theme } = useTheme();
  return theme === "light" || !invert
    ? { ...THUMB_DITHER, ink: INK_DARK, paper: INK_LIGHT }
    : { ...THUMB_DITHER, ink: INK_LIGHT, paper: INK_DARK };
}

const THUMB_DITHER = {
  mode: "bayer4",
  pixel: 2, // 망점 한 칸의 CSS 픽셀. 4×4 격자 무늬가 보이도록 조금 키웠다
  reveal: "peel",
  accent: null,
  speedVar: 0.7, // 영역마다 퍼지는 속도 차이. 0이면 원형으로 고르게, 클수록 들쭉날쭉
  grain: 0.2, // 벗겨지는 경계 띠의 폭. 클수록 넓게 흩어진다
  peelMs: 700,
  extraSeed: true,
};

const tones = {
  green: "bg-[#dff3e5] dark:bg-[#243a2b]",
  blue: "bg-[#e1ebf7] dark:bg-[#24313f]",
  orange: "bg-[#f4e7d8] dark:bg-[#3e3025]",
};

function PlaceholderPreview({ tone }) {
  return (
    <div className={`aspect-[16/10] overflow-hidden rounded-[var(--r-m)] p-5 ${tones[tone]}`}>
      <div className="h-full overflow-hidden rounded-[var(--r-m)] border border-black/10 bg-white/80 shadow-sm dark:border-white/10 dark:bg-[#1b1b1b]/90">
        <div className="flex items-center gap-1.5 border-b border-black/10 px-3 py-2 dark:border-white/10">
          <span className="size-1.5 rounded-full bg-black/20 dark:bg-white/20" />
          <span className="size-1.5 rounded-full bg-black/20 dark:bg-white/20" />
          <span className="size-1.5 rounded-full bg-black/20 dark:bg-white/20" />
        </div>
        <div className="grid h-full grid-cols-[30%_1fr] gap-3 p-3">
          <div className="rounded-sm bg-black/[0.06] dark:bg-white/[0.07]" />
          <div className="space-y-2 pt-1">
            <div className="h-2 w-3/5 rounded-full bg-black/20 dark:bg-white/20" />
            <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10" />
            <div className="h-1.5 w-4/5 rounded-full bg-black/10 dark:bg-white/10" />
            <div className="mt-4 h-8 rounded-sm bg-black/[0.06] dark:bg-white/[0.07]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MahjongPreview() {
  const tiles = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];

  return (
    <div className="flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-[var(--r-m)] border border-stone-200 bg-stone-50 px-4 shadow-sm">
      <p className="mb-5 text-[0.72rem] font-semibold text-stone-700">대기패 계산기</p>
      <div className="flex gap-1">
        {tiles.map((tile, index) => (
          <span
            key={tile}
            className={`flex h-9 w-6 items-center justify-center rounded-sm border bg-white text-[0.65rem] font-semibold shadow-sm ${
              index === 4
                ? "border-rose-300 text-rose-600"
                : "border-stone-200 text-stone-700"
            }`}
          >
            {tile}
          </span>
        ))}
      </div>
      <div className="mt-5 rounded-full bg-emerald-500 px-4 py-1.5 text-[0.58rem] font-medium text-white">
        대기패 계산하기
      </div>
    </div>
  );
}

export function ProjectPreview({ project }) {
  const dither = useThumbDither();
  if (project.image) {
    return (
      <div className="aspect-[16/10] overflow-hidden rounded-[var(--r-m)] border border-rule bg-black shadow-sm">
        <DitherImage src={project.image} alt={`${project.title} 미리보기`} {...dither} />
      </div>
    );
  }

  if (project.preview === "mahjong") {
    return <MahjongPreview />;
  }

  return <PlaceholderPreview tone={project.tone} />;
}

// 열 수별 격자. 4열은 태블릿에서 3열, 휴대폰에서 2열로 줄어든다
const GRID = {
  2: "grid-cols-2 gap-x-5 gap-y-8 max-sm:grid-cols-1",
  4: "grid-cols-4 gap-x-4 gap-y-7 max-lg:grid-cols-3 max-sm:grid-cols-2 max-sm:gap-x-3",
};

export default function ProjectGrid({ projects, columns = 2 }) {
  const dense = columns === 4;
  const navigate = useNavigate();
  return (
    <div className={`grid ${GRID[columns] || GRID[2]}`}>
      {projects.map((project) => (
        // 카드는 바깥 사이트가 아니라 상세 페이지로 간다. 바깥 링크들은 상세 페이지에 모은다
        <Link
          key={project.slug}
          to={`/projects/${project.slug}`}
          data-project={project.slug}
          onClick={(e) => {
            if (!isPlainClick(e)) return;
            e.preventDefault();
            openProject(navigate, `/projects/${project.slug}`, e.currentTarget);
          }}
          className="group block cursor-pointer no-underline"
        >
          <div data-vt="media" className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
            <ProjectPreview project={project} />
          </div>
          <div className="mt-3">
            <div className="flex items-baseline justify-between gap-3">
              <h3 data-vt="title" className="text-[0.95rem] font-medium text-fg">
                {project.title}
              </h3>
              <span className="shrink-0 text-[0.78rem] text-fg-dim tabular-nums">
                {project.date}
              </span>
            </div>
            <p className={`mt-1 leading-relaxed text-fg-dim ${dense ? "line-clamp-2 text-[0.8rem]" : "text-[0.85rem]"}`}>
              {project.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
