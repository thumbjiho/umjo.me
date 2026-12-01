import { Link } from "react-router-dom";

// 날짜 · 제목 한 줄. 선 없이, 올려놓으면 옅은 면이 깔린다(SourDonut 메뉴 줄과 같은 결)
const rowClass =
  "-mx-3 flex items-baseline gap-4 rounded-[var(--r-s)] px-3 py-2.5 text-fg no-underline transition-colors duration-200 hover:bg-surface-hover max-sm:flex-col max-sm:gap-0.5";

function Row({ date, title }) {
  return (
    <>
      <span className="min-w-[5.5rem] whitespace-nowrap text-[length:var(--text-2)] tabular-nums text-fg-faint max-sm:min-w-0">{date}</span>
      <span className="text-[length:var(--text-4)]">{title}</span>
    </>
  );
}

export default function ItemList({ items }) {
  return (
    <div className="flex flex-col gap-0.5">
      {items.map(({ date, title, href }, i) =>
        href.startsWith("http") || href === "#" ? (
          <a key={href + i} href={href} target="_blank" rel="noopener noreferrer" className={rowClass}>
            <Row date={date} title={title} />
          </a>
        ) : (
          <Link key={href + i} to={href} className={rowClass}>
            <Row date={date} title={title} />
          </Link>
        ),
      )}
    </div>
  );
}
