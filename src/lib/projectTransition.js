import { flushSync } from "react-dom";

// 카드 ↔ 상세 페이지 오브젝트 매칭 전환 (View Transitions API).
// 카드의 썸네일·제목과 상세 페이지의 히어로 이미지·큰 제목에 같은 이름을 붙이면,
// 브라우저가 두 화면을 찍어 같은 이름끼리 자리와 크기를 이어 준다.
// 지원하지 않는 브라우저나 동작 줄이기 설정에서는 그냥 페이지를 바꾼다.
export const VT_MEDIA = "project-media";
export const VT_TITLE = "project-title";

function canAnimate() {
  return (
    typeof document !== "undefined" &&
    "startViewTransition" in document &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// 카드 안에서 data-vt="media" / data-vt="title" 로 표시한 요소에 이름을 붙이거나 뗀다
function nameCard(card, on) {
  if (!card) return;
  card.querySelector('[data-vt="media"]')?.style.setProperty("view-transition-name", on ? VT_MEDIA : "");
  card.querySelector('[data-vt="title"]')?.style.setProperty("view-transition-name", on ? VT_TITLE : "");
}

// 카드 → 상세. card 는 누른 카드 요소
export function openProject(navigate, to, card) {
  const go = () => {
    flushSync(() => navigate(to));
    window.scrollTo(0, 0);
  };
  if (!canAnimate()) return go();
  nameCard(card, true);
  const t = document.startViewTransition(go);
  t.finished.finally(() => nameCard(card, false));
}

// 상세 → 목록. 새 화면에서 slug 카드를 찾아 이름을 붙이고 그 카드가 보이게 스크롤한다
export function closeProject(navigate, to, slug) {
  let card = null;
  const go = () => {
    flushSync(() => navigate(to));
    card = document.querySelector(`[data-project="${slug}"]`);
    if (card) card.scrollIntoView({ block: "center" });
    else window.scrollTo(0, 0);
    if (canAnimate()) nameCard(card, true);
  };
  if (!canAnimate()) return go();
  const t = document.startViewTransition(go);
  t.finished.finally(() => nameCard(card, false));
}

// 새 탭으로 열기 같은 보조 클릭은 브라우저에 맡긴다
export function isPlainClick(e) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}
