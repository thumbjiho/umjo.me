// 링크 뒤에 붙는 화살표. 글자 화살표(↗ ↓)는 쓰지 않는다.
// Lucide arrow-up-right 와 그것을 돌린 아래 화살표 (둘 다 24 격자의 7–17, viewBox 5–19)를 글자의 절반 남짓 크기로,
// 대문자 높이 가운데에 맞춘다. 끝과 이음은 둥글게, 선은 약 1px (ccw.umjo.me 와 같은 모양)
function ArrowSvg({ d, className = "" }) {
  return (
    <svg
      viewBox="5 5 14 14"
      aria-hidden="true"
      className={`ml-[0.3em] inline-block h-[0.62em] w-[0.62em] align-[0.05em] text-fg-dim opacity-70 transition-opacity group-hover:opacity-100 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

// 바깥으로 나가는 링크
export function OutArrow(props) {
  return <ArrowSvg d="M7 17 17 7M7 7h10v10" {...props} />;
}

// 내려받는 링크. 오른쪽 위 화살표를 그대로 돌린 비율(몸통 : 날개 = 1 : 0.71)로,
// 같은 7–17 상자 안에 그려 크기·굵기가 맞고 끝이 잘리지 않는다
export function DownArrow(props) {
  return <ArrowSvg d="M12 7v10M7 12l5 5 5-5" {...props} />;
}
