import { useEffect, useRef } from "react";

// 헤더 로고: Bird's Eye View 의 2×2 건물.
// 앞면(옥상)은 원래 로고 자리에 고정하고, 뒤쪽(벽이 땅에 닿는 바닥)만 움직인다.
// 기준은 로고가 아니라 화면(페이지) 가운데다. 마우스가 화면 가운데에서 어느 쪽에 있는지에 따라
// 바닥이 그 반대쪽으로 밀려 벽이 기울고(방향), 가장자리로 갈수록 바닥이 작아지며 벽이 길어진다(화각).
// 마우스가 화면 가운데에 있거나 창 밖으로 나가면 원래 모양으로 돌아온다.
// 쉬는 자세의 모양은 BEV 도구(birds-eye-view)의 투영(등거리 어안, 위에서 내려다봄)으로 한 번 계산해 둔다.

// 지금 로고 SVG 의 모양에서 거꾸로 계산한 값(등거리 어안, 간격 3.1 기준). 쉬는 자세가 원래 로고와 같아진다
const B = { radius: 3.1, width: 2.36, depth: 2.36, height: 7.09, lens: 1, fov: 82, camH: 17.64 };
// 2×2 건물 자리: (0,0) 이 카메라 바로 아래 건물, x 오른쪽, y 위쪽
const SPOTS = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 1],
];
const SHIFT = 14; // 바닥이 최대로 밀리는 거리(그림 단위, 로고 폭은 약 77)
const SHRINK = 0.35; // 바닥이 최대로 작아지는 비율

function lensR(th, k) {
  if (k > 0.001) return Math.tan(Math.min(th * k, 1.5)) / k;
  if (k < -0.001) return Math.sin(Math.min(th * -k, Math.PI / 2)) / -k;
  return th;
}

const SEG = 8;

// 쉬는 자세 투영: 옥상 테두리(고정)와, 벽마다 위·아래 테두리 점들
function restShapes() {
  const k = 1 - B.lens;
  const half = (B.fov * Math.PI) / 360;
  const scale = 100 / lensR(half, k);
  const proj = (x, y, z) => {
    const dz = B.camH - z,
      h = Math.hypot(x, y);
    if (h < 1e-9) return [0, 0];
    const r = lensR(Math.atan2(h, dz), k) * scale;
    return [(r * x) / h, (-r * y) / h];
  };
  const edge = (a, b, z) => {
    const o = [];
    for (let s = 0; s <= SEG; s++) {
      const u = s / SEG;
      o.push(proj(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z));
    }
    return o;
  };
  const hw = B.width / 2,
    hd = B.depth / 2;
  return SPOTS.map(([i, j]) => {
    const cx = i * B.radius,
      cy = j * B.radius;
    const q = [
      [cx - hd, cy - hw],
      [cx + hd, cy - hw],
      [cx + hd, cy + hw],
      [cx - hd, cy + hw],
    ];
    const walls = q.map((p0, e) => {
      const p1 = q[(e + 1) % 4];
      return { top: edge(p0, p1, B.height), base: edge(p0, p1, 0) };
    });
    const roof = walls.flatMap((w) => w.top.slice(0, SEG));
    return { roof, walls };
  });
}
const SHAPES = restShapes();

const pt = (p) => p[0].toFixed(2) + " " + p[1].toFixed(2);
// 겹치는 면끼리 구멍이 나지 않게(nonzero 채움) 모든 면을 같은 방향으로 감는다
const ring = (pts) => {
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i],
      b = pts[(i + 1) % pts.length];
    area += a[0] * b[1] - b[0] * a[1];
  }
  const list = area < 0 ? [...pts].reverse() : pts;
  return "M" + list.map(pt).join("L") + "Z";
};

// 옥상은 그대로, 바닥 점만 (줄이고 → 민다). 모두 같은 색으로 칠하므로 벽 네 면을 다 그려도 된다
function build(dx, dy, g) {
  const move = (p) => [p[0] * (1 - g) + dx, p[1] * (1 - g) + dy];
  let d = "";
  for (const b of SHAPES) {
    for (const w of b.walls) d += ring([...w.top, ...w.base.map(move).reverse()]);
    d += ring(b.roof);
  }
  return d;
}

// 쉬는 자세의 그림 범위로 viewBox 를 한 번 정한다(움직일 때는 밖으로 살짝 넘쳐도 보이게 둔다)
function restBox() {
  const nums = build(0, 0, 0).match(/-?[\d.]+/g).map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0),
    ys = nums.filter((_, i) => i % 2 === 1);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const s = Math.max(x1 - x0, y1 - y0);
  return `${((x0 + x1) / 2 - s / 2).toFixed(2)} ${((y0 + y1) / 2 - s / 2).toFixed(2)} ${s.toFixed(2)} ${s.toFixed(2)}`;
}
const VIEWBOX = restBox();
const REST_D = build(0, 0, 0);

export default function LiveLogo({ className = "" }) {
  const pathRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return; // 마우스가 없는 기기는 그대로
    const cur = { x: 0, y: 0, t: 0 },
      goal = { x: 0, y: 0, t: 0 };
    let raf = 0;

    const draw = () => {
      cur.x += (goal.x - cur.x) * 0.14;
      cur.y += (goal.y - cur.y) * 0.14;
      cur.t += (goal.t - cur.t) * 0.14;
      // 바닥은 마우스 반대쪽으로 밀린다(화면 좌표: 오른쪽 +x, 아래 +y)
      pathRef.current?.setAttribute("d", build(-cur.x * SHIFT, cur.y * SHIFT, cur.t * SHRINK));
      const moving = Math.abs(goal.x - cur.x) + Math.abs(goal.y - cur.y) + Math.abs(goal.t - cur.t) > 0.001;
      raf = moving ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onMove = (e) => {
      // 화면 가운데를 0, 가장자리를 ±1 로 둔 페이지 좌표
      const hw = window.innerWidth / 2,
        hh = window.innerHeight / 2;
      let nx = (e.clientX - hw) / hw,
        ny = (e.clientY - hh) / hh;
      const len = Math.hypot(nx, ny);
      if (len > 1) (nx /= len), (ny /= len);
      // 화면 아래쪽은 y 가 커지지만 장면의 y 는 위쪽이 + 라 뒤집는다
      goal.x = nx;
      goal.y = -ny;
      goal.t = Math.min(1, len);
      kick();
    };
    const onLeave = () => {
      goal.x = goal.y = goal.t = 0;
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg viewBox={VIEWBOX} aria-hidden="true" className={`overflow-visible fill-current ${className}`}>
      <path ref={pathRef} d={REST_D} />
    </svg>
  );
}
