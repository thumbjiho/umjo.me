import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "sourdonut/react";
import Section from "./Section";
import ItemList from "./ItemList";
import { posts, findPost, postItems } from "../data/posts";

// 공유(상자 위로 나가는 화살표) / 체크 아이콘(Lucide 와 같은 선 굵기)
function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

// 링크 공유. 휴대폰처럼 공유 시트가 있는 기기에서는 시트를 열고, 아니면 주소를 복사한 뒤 잠깐 "복사됨" 을 보인다
function ShareButton({ title }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share && window.matchMedia("(hover: none)").matches) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* 사용자가 닫음 */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("이 주소를 복사하세요", url);
    }
  };

  return (
    <button type="button" className="sd-btn is-s shrink-0" onClick={share} aria-live="polite">
      {copied ? <CheckIcon /> : <ShareIcon />}
      {copied ? "복사됨" : "공유"}
    </button>
  );
}

// 더 읽기: 같은 분류의 글을 먼저, 모자라면 최근 글로 채워 3개. 작성 중인 글과 지금 글은 뺀다
function morePosts(slug, n = 3) {
  const cur = findPost(slug);
  const pool = posts.filter((p) => p.slug !== slug && !p.draft);
  const same = cur?.category ? pool.filter((p) => p.category === cur.category) : [];
  const rest = pool.filter((p) => !same.includes(p));
  return [...same, ...rest].slice(0, n);
}

export default function PostLayout({ title, date, children }) {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/writing\//, "").replace(/\/$/, "");
  const more = postItems(morePosts(slug));

  return (
    <>
      <article className="max-w-prose">
        {/* 블로그로 돌아가기. 제목 위. 평소엔 바탕 없이, 누르는 영역은 알약 크기이고 호버하면 바탕이 드러난다 */}
        <Link to="/writing" className="-ml-3.5 mb-6 flex min-h-[40px] w-fit items-center gap-1.5 rounded-full px-3.5 text-[length:var(--text-3)] text-fg-dim no-underline transition-colors hover:bg-surface-hover hover:text-fg focus-visible:bg-surface-hover focus-visible:text-fg">
          <Icon name="back" />
          블로그
        </Link>
        <header className="mb-10">
          <h1 className="site-title mb-3">{title}</h1>
          {/* 날짜 · 링크 공유 */}
          <div className="flex items-center justify-between gap-4">
            <time className="text-[length:var(--text-2)] text-fg-faint tabular-nums">{date}</time>
            <ShareButton title={title} />
          </div>
        </header>

        <div className="blog-content">{children}</div>
      </article>

      {/* 맨 아래: 다른 글 */}
      {more.length > 0 && (
        <div className="mt-20 border-t border-rule pt-10">
          <Section title="더 읽기" more={{ to: "/writing", label: "전체보기" }}>
            <ItemList items={more} />
          </Section>
        </div>
      )}
    </>
  );
}
