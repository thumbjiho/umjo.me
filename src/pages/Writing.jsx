import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Chip, Search } from "sourdonut/react";
import ItemList from "../components/ItemList";
import { postItems } from "../data/posts";

const writingItems = postItems();

// 분류(칩의 첫 태그) 목록. 글이 많은 분류부터
const categories = Object.entries(
  writingItems.reduce((acc, it) => {
    const c = it.tags?.[0];
    if (c) acc[c] = (acc[c] || 0) + 1;
    return acc;
  }, {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([c]) => c);

// 블로그 목록. 맨 위에 검색과 분류 필터를 두고, 고른 값은 주소(?tag=…&q=…)에 남겨 그대로 공유·뒤로가기가 된다
export default function Writing() {
  const [params, setParams] = useSearchParams();
  const tag = params.get("tag") || "";
  const q = params.get("q") || "";

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const items = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return writingItems.filter((it) => {
      if (tag && it.tags?.[0] !== tag) return false;
      if (!words.length) return true;
      const hay = [it.title, it.excerpt, ...(it.tags || [])].join(" ").toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [tag, q]);

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="site-title">블로그</h1>
        <Search value={q} onChange={(v) => set("q", v)} placeholder="글 검색" width={220} />
      </div>

      {/* 분류 필터. 같은 칩을 다시 누르면 전체로 돌아간다 */}
      <div className="sd-chips mb-8" role="group" aria-label="분류">
        <Chip on={!tag} onClick={() => set("tag", "")}>
          전체
        </Chip>
        {categories.map((c) => (
          <Chip key={c} on={tag === c} onClick={() => set("tag", tag === c ? "" : c)}>
            {c}
          </Chip>
        ))}
      </div>

      {items.length ? (
        <ItemList items={items} />
      ) : (
        <p className="py-10 text-[length:var(--text-3)] text-fg-dim">
          맞는 글이 없습니다.{" "}
          <button type="button" className="sd-link" onClick={() => setParams({}, { replace: true })}>
            조건 지우기
          </button>
        </p>
      )}
    </>
  );
}
