import { Link } from "react-router-dom";
import DitherImage from "./DitherImage";
import { useThumbDither } from "./ProjectGrid";

// 블로그 글 목록 한 줄: 썸네일 · 제목과 본문 앞부분 · 날짜(오른쪽 끝). 모두 위쪽에 맞춘다.
// 선 없이, 올려놓으면 옅은 면이 깔린다(SourDonut 메뉴 줄과 같은 결).
// 휴대폰에서는 날짜가 제목 위로 올라가고, 썸네일은 같은 16:10 비율로 조금 작아진다
const rowClass =
  "group -mx-3 flex items-start gap-6 rounded-[var(--r-m)] px-3 py-3 text-fg no-underline transition-colors duration-200 hover:bg-surface-hover max-sm:gap-4";

// 썸네일 자리. 프로젝트 카드와 같은 디더를 입히고, 줄에 마우스를 올리면 벗겨진다.
// image 가 없으면 빈 판만 깔아 자리를 지킨다
function Thumb({ image }) {
  const dither = useThumbDither();
  return (
    <span className="block aspect-[16/10] w-48 shrink-0 overflow-hidden rounded-[var(--r-s)] border border-rule bg-surface-hover max-sm:w-44">
      {image && <DitherImage src={image} alt="" {...dither} />}
    </span>
  );
}

// 부제 아래 작은 칩. 썸네일 아래 끝에 맞춘다(글이 길면 글 뒤에 이어진다). 첫 칩(카테고리)은 진하게, 나머지(관련 프로젝트)는 흐리게
function Tags({ tags }) {
  if (!tags?.length) return null;
  return (
    <span className="mt-auto flex flex-wrap gap-1.5 pt-2.5">
      {tags.map((t, i) => (
        <span
          key={t}
          className={`rounded-[var(--r-s)] bg-[var(--fill)] px-2 py-0.5 text-[length:var(--text-2)] leading-[1.4] ${i === 0 ? "text-fg" : "text-fg-dim"}`}
        >
          {t}
        </span>
      ))}
    </span>
  );
}

function Row({ date, title, excerpt, image, tags }) {
  return (
    <>
      <Thumb image={image} />
      {/* 데스크톱: 제목 → 부제 → 칩, 날짜는 오른쪽 끝. 모바일: 날짜 → 제목 → 부제 → 칩 */}
      <span className="flex min-w-0 flex-1 flex-col self-stretch">
        <span className="mb-1 hidden text-[length:var(--text-2)] tabular-nums text-fg-faint max-sm:block">{date}</span>
        <span className="block text-[length:var(--text-5)] font-semibold leading-snug tracking-[-0.01em]">{title}</span>
        {excerpt && (
          <span className="mt-1.5 block text-[length:var(--text-3)] leading-relaxed text-fg-dim max-sm:line-clamp-2">{excerpt}</span>
        )}
        <Tags tags={tags} />
      </span>
      <span className="shrink-0 whitespace-nowrap text-[length:var(--text-2)] tabular-nums text-fg-faint max-sm:hidden">{date}</span>
    </>
  );
}

export default function ItemList({ items }) {
  return (
    <div className="flex flex-col gap-1">
      {items.map((item, i) =>
        item.href.startsWith("http") || item.href === "#" ? (
          <a key={item.href + i} href={item.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
            <Row {...item} />
          </a>
        ) : (
          <Link key={item.href + i} to={item.href} className={rowClass}>
            <Row {...item} />
          </Link>
        ),
      )}
    </div>
  );
}
