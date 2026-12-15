import { useLayoutEffect, useRef } from "react";
import { useEffects } from "../contexts/EffectsContext";

// 1도 인쇄처럼 잉크 한 색과 종이 한 색만으로 이미지를 디더링해 캔버스에 그린다.
// 프레임마다 문턱값을 흔들어 망점이 살아 움직이는 느낌을 낸다.
//
// mode
//   random  프레임마다 무작위 문턱값 (필름 그레인처럼 지글거림)
//   bayer   8×8 Bayer 행렬을 한 칸씩 밀어 패턴이 흐른다
//   bayer4  4×4 Bayer 행렬. 격자 무늬는 제자리에 두고 밝기만 살짝 흔들어 경계가 반짝인다
//   diffuse Floyd–Steinberg 오차 확산에 작은 흔들림을 더한다 (점묘 판화 느낌)
//
// reveal
//   fade    부모 .group 에 마우스를 올리면 원본이 서서히 드러난다
//   peel    마우스가 들어온 지점부터 망점이 한 점씩 벗겨지며 원본이 드러나고,
//           나가면 나간 지점부터 다시 망점으로 덮인다. 넘어가는 경계에는 강조색이
//           잠깐 찍히고, 퍼지는 속도가 영역마다 달라 매번 다른 곳에서 끝난다
//   burn    종이가 타듯 드러난다. 불길보다 앞서 종이가 갈색으로 그을리고, 노랑→주황→빨강
//           불씨가 깜빡이며 지나간 뒤 검게 탄 테두리가 부스러져 구멍이 난다. 불길의
//           가장자리는 여러 겹의 노이즈로 잘게 갈라진다
//   none    드러나지 않는다

const BAYER8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

// 벗겨짐 타이밍(ms)
//   PEEL_MS   가장 늦은 픽셀이 넘어가기 시작하는 시각
//   EDGE_MS   한 픽셀이 강조색으로 머무는 시간. 이 띠가 경계를 또렷하게 보여 준다
//   SPEED_VAR 영역마다 퍼지는 속도 차이 (0이면 균일한 원, 클수록 들쭉날쭉)
//   GRAIN     픽셀 하나하나의 무작위 지연 (전체 시간 대비)
const PEEL_MS = 750;
const EDGE_MS = 120;
const SPEED_VAR = 0.75;
const GRAIN = 0.08;

// 거친 격자에 무작위 값을 두고 부드럽게 이어 붙인 값 노이즈. 퍼지는 속도가
// 픽셀마다가 아니라 덩어리마다 달라서, 매번 다른 곳이 마지막까지 남는다
function blobNoise(w, h, cells = 5) {
  const gx = cells + 1;
  const gy = Math.max(2, Math.round((cells * h) / w)) + 1;
  const grid = Float32Array.from({ length: gx * gy }, () => Math.random());
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const fy = (y / h) * (gy - 1);
    const y0 = Math.floor(fy);
    const ty = fy - y0;
    const sy = ty * ty * (3 - 2 * ty);
    for (let x = 0; x < w; x++) {
      const fx = (x / w) * (gx - 1);
      const x0 = Math.floor(fx);
      const tx = fx - x0;
      const sx = tx * tx * (3 - 2 * tx);
      const a = grid[y0 * gx + x0];
      const b = grid[y0 * gx + x0 + 1];
      const c = grid[(y0 + 1) * gx + x0];
      const d = grid[(y0 + 1) * gx + x0 + 1];
      out[y * w + x] = (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
    }
  }
  return out;
}

// 여러 크기의 값 노이즈를 겹친 것(fBm). 큰 덩어리와 잘게 갈라진 가장자리가 함께 생긴다
function fbm(w, h, octaves = [[3, 0.5], [7, 0.25], [15, 0.15], [31, 0.1]]) {
  const out = new Float32Array(w * h);
  for (const [cells, weight] of octaves) {
    const layer = blobNoise(w, h, cells);
    for (let i = 0; i < out.length; i++) out[i] += layer[i] * weight;
  }
  return out;
}

// 불타는 종이 타이밍(ms)과 색
const BURN_MS = 1100; // 가장 늦은 픽셀에 불이 붙는 시각
const SCORCH_MS = 280; // 불이 닿기 전 그을리는 시간
const EMBER_MS = 120; // 불씨로 빛나는 시간
const CHAR_MS = 170; // 검게 탄 테두리가 부스러지는 시간
const RESTORE_MS = 550; // 마우스가 나간 뒤 다시 인쇄되는 데 걸리는 시간
const SCORCH = "#9a6a35";
const SCORCH_DEEP = "#4b2c15";
const EMBERS = ["#fff4c2", "#ffd84a", "#ff9a1f", "#ff5a1a", "#c8250f"];
const CHAR = "#160d07";

function hexToABGR(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (255 << 24) | (b << 16) | (g << 8) | r;
}

// 한 번 받은 이미지는 페이지를 오가도 다시 기다리지 않게 모듈에 붙잡아 둔다
const loaded = new Map();

export default function DitherImage({
  src,
  alt = "",
  mode = "diffuse",
  ink = "#1a1712",
  paper = "#e6dfcc",
  pixel = 1.5, // 망점 한 칸의 CSS 픽셀 크기
  fps = 12,
  contrast = 1.15,
  reveal = "peel",
  accent = "#ff4f1f", // 벗겨지는 경계에 잠깐 찍히는 강조색. null 이면 색 띠 없이 바로 넘어간다
  speedVar = SPEED_VAR, // peel: 영역마다 퍼지는 속도 차이. 0이면 고른 원
  grain = GRAIN, // peel: 픽셀 하나하나의 무작위 지연
  peelMs = PEEL_MS, // peel: 다 벗겨지는 데 걸리는 시간
  extraSeed = false, // peel: 마우스 지점 말고 무작위 지점 한 곳에서도 같이 퍼진다
  mono = false, // 벗겨졌을 때(그리고 효과를 껐을 때) 드러나는 원본도 흑백으로
  className = "",
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const { effects } = useEffects(); // 효과를 끄면 디더 없이 원본만 보인다

  // 레이아웃 직후 바로 그려서, 받아 둔 이미지는 첫 화면부터 망점으로 보인다
  useLayoutEffect(() => {
    if (!effects) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inkC = hexToABGR(ink);
    const paperC = hexToABGR(paper);
    const accentC = accent ? hexToABGR(accent) : 0;
    const hoverTarget = wrap.closest(".group") || wrap;
    const scorchC = hexToABGR(SCORCH);
    const scorchDeepC = hexToABGR(SCORCH_DEEP);
    const emberC = EMBERS.map(hexToABGR);
    const charC = hexToABGR(CHAR);

    let img = null;
    let lum = null; // 0(검정)–1(흰색)
    let w = 0;
    let h = 0;
    let imageData = null;
    let buf = null; // 화면에 그릴 픽셀
    let dots = null; // 디더링 결과 (잉크=1, 종이=0)
    let err = null;
    let jitter = null; // 픽셀마다 고정된 무작위 값 0–1
    // 픽셀 상태: 0 덮임(망점) · 1 경계(강조색) · 2 벗겨짐(원본)
    let state = null;
    let due = null; // 다음 상태로 넘어가는 시각
    let edgeEnd = null; // 경계 상태가 끝나는 시각
    // burn: 픽셀마다 불이 붙는 시각(Infinity 면 멀쩡함)과 다시 인쇄되는 시각
    let burnAt = null;
    let restoreAt = null;
    let burning = false;
    let raf = 0;
    let lastDither = 0;
    let visible = false;

    // 벗겨짐 방향: 1 벗기는 중, -1 덮는 중, 0 멈춤
    let peelDir = 0;
    let ox = 0;
    let oy = 0;

    function prepare() {
      if (!img) return;
      const rect = wrap.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width / pixel));
      h = Math.max(1, Math.round(rect.height / pixel));
      canvas.width = w;
      canvas.height = h;
      // object-fit: cover 처럼 가운데를 잘라 그린다
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      const px = ctx.getImageData(0, 0, w, h).data;
      const n = w * h;
      lum = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        lum[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
      }
      // 자동 레벨: 밝기 하위·상위 2%를 0과 1로 늘려 옅은 이미지도 형체가 살게 한다
      const sorted = Float32Array.from(lum).sort();
      const lo = sorted[Math.floor(n * 0.02)];
      const hi = sorted[Math.floor(n * 0.98)];
      const range = Math.max(0.08, hi - lo);
      for (let i = 0; i < n; i++) {
        const l = (lum[i] - lo) / range;
        lum[i] = Math.min(1, Math.max(0, (l - 0.5) * contrast + 0.5));
      }
      imageData = ctx.createImageData(w, h);
      buf = new Uint32Array(imageData.data.buffer);
      dots = new Uint8Array(n);
      err = new Float32Array(n);
      jitter = new Float32Array(n);
      for (let i = 0; i < n; i++) jitter[i] = Math.random();
      if (!state || state.length !== n) {
        state = new Uint8Array(n);
        due = new Float64Array(n);
        edgeEnd = new Float64Array(n);
        burnAt = new Float64Array(n).fill(Infinity);
        restoreAt = new Float64Array(n).fill(Infinity);
      }
      dither();
      compose();
      // 첫 망점이 그려진 뒤에야 원본을 깐다. 그 전에는 종이색만 보여 원본이 먼저 번쩍이지 않는다
      if (imgRef.current) imgRef.current.style.visibility = "";
    }

    function dither() {
      const n = w * h;
      if (mode === "bayer") {
        const f = Math.floor(performance.now() / (1000 / fps));
        const bx = f & 7;
        const by = (f >> 3) & 7;
        for (let y = 0; y < h; y++) {
          const row = ((y + by) & 7) * 8;
          for (let x = 0; x < w; x++) {
            const i = y * w + x;
            dots[i] = lum[i] < BAYER8[row + ((x + bx) & 7)] ? 1 : 0;
          }
        }
      } else if (mode === "bayer4") {
        for (let y = 0; y < h; y++) {
          const row = (y & 3) * 4;
          for (let x = 0; x < w; x++) {
            const i = y * w + x;
            // 흔들림은 중간 밝기에서만. 완전 흰색·검정 바탕에 잡티가 생기지 않게 한다
            const l = lum[i];
            dots[i] = l + (Math.random() - 0.5) * 0.12 * l * (1 - l) * 4 < BAYER4[row + (x & 3)] ? 1 : 0;
          }
        }
      } else if (mode === "diffuse") {
        for (let i = 0; i < n; i++) err[i] = lum[i] + (Math.random() - 0.5) * 0.12;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = y * w + x;
            const v = err[i];
            const on = v < 0.5;
            dots[i] = on ? 1 : 0;
            const e = v - (on ? 0 : 1);
            if (x + 1 < w) err[i + 1] += (e * 7) / 16;
            if (y + 1 < h) {
              if (x > 0) err[i + w - 1] += (e * 3) / 16;
              err[i + w] += (e * 5) / 16;
              if (x + 1 < w) err[i + w + 1] += e / 16;
            }
          }
        }
      } else {
        for (let i = 0; i < n; i++) dots[i] = lum[i] < Math.random() ? 1 : 0;
      }
    }

    function compose() {
      if (reveal === "burn") return composeBurn(performance.now());
      const n = w * h;
      for (let i = 0; i < n; i++) {
        const st = state[i];
        if (st === 0) buf[i] = dots[i] ? inkC : paperC;
        else if (st === 2) buf[i] = 0;
        // 경계: 강조색 점이 부서지듯 흩어져 그 틈으로 원본이 비친다
        else buf[i] = accentC && jitter[i] > 0.3 ? accentC : 0;
      }
      ctx.putImageData(imageData, 0, 0);
    }

    // (ox, oy) 에서 시작해 픽셀마다 넘어갈 시각을 정한다. 거리 / 영역별 속도 + 픽셀별 지연.
    // 가장 늦은 픽셀이 PEEL_MS 에 맞도록 늘이거나 줄인다
    function schedule(now) {
      const n = w * h;
      const speed = blobNoise(w, h);
      const diag = Math.hypot(w, h);
      // 마우스 지점 말고 무작위 지점 한 곳에서도 동시에 퍼진다. 마우스 지점과 너무 가깝지 않은 곳을 고른다
      let rx = 0;
      let ry = 0;
      for (let k = 0; k < 8; k++) {
        rx = Math.random() * w;
        ry = Math.random() * h;
        if (Math.hypot(rx - ox, ry - oy) > diag * 0.35) break;
      }
      let max = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const d = (extraSeed ? Math.min(Math.hypot(x - ox, y - oy), Math.hypot(x - rx, y - ry)) : Math.hypot(x - ox, y - oy)) / diag;
          const v = 1 - speedVar / 2 + speed[i] * speedVar;
          const t = d / v + jitter[i] * grain;
          due[i] = t;
          if (t > max) max = t;
        }
      }
      const k = reduced ? 0 : peelMs / max;
      for (let i = 0; i < n; i++) due[i] = now + due[i] * k;
    }

    function stepPeel(now) {
      const n = w * h;
      const edge = reduced || !accentC ? 0 : EDGE_MS;
      const from = peelDir > 0 ? 0 : 2;
      const to = peelDir > 0 ? 2 : 0;
      let busy = false;
      for (let i = 0; i < n; i++) {
        const st = state[i];
        if (st === from) {
          if (now >= due[i]) {
            state[i] = 1;
            edgeEnd[i] = now + edge;
          } else busy = true;
        }
        if (state[i] === 1) {
          if (now >= edgeEnd[i]) state[i] = to;
          else busy = true;
        }
      }
      if (!busy) {
        const done = peelDir;
        peelDir = 0;
        settle(done, now);
      }
    }

    // 한 번 시작한 벗겨짐·덮임은 끝까지 간다. 그동안 들어온 마우스 입력은 무시하고,
    // 끝난 뒤 마우스가 이미 나갔거나(벗겨짐 후) 다시 들어와 있으면(덮임 후) 그 마지막 위치에서 반대로 이어간다
    let hovered = false;
    let lastX = 0;
    let lastY = 0;
    function settle(done, now) {
      if (done > 0 && !hovered) begin(-1, lastX, lastY, now);
      else if (done < 0 && hovered) begin(1, lastX, lastY, now);
    }
    function begin(dir, x, y, now) {
      ox = x;
      oy = y;
      peelDir = dir;
      schedule(now);
      start();
    }

    // (ox, oy) 에서 퍼지는 순서 0–1. 거리를 영역마다 다른 속도로 나누고, 잘게 갈라진
    // 노이즈를 더해 불길의 가장자리를 들쭉날쭉하게 만든다
    function spreadOrder() {
      const n = w * h;
      const speed = fbm(w, h);
      const fine = fbm(w, h, [[24, 0.6], [48, 0.4]]);
      const diag = Math.hypot(w, h);
      const order = new Float32Array(n);
      let max = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const d = Math.hypot(x - ox, y - oy) / diag;
          const v = 0.3 + speed[i] * 1.4;
          const t = Math.max(0, d / v + (fine[i] - 0.5) * 0.18);
          order[i] = t;
          if (t > max) max = t;
        }
      }
      for (let i = 0; i < n; i++) order[i] /= max || 1;
      return order;
    }

    function igniteFrom(now) {
      const n = w * h;
      const order = spreadOrder();
      for (let i = 0; i < n; i++) {
        if (burnAt[i] === Infinity) burnAt[i] = now + (reduced ? -1e6 : order[i] * BURN_MS);
        restoreAt[i] = Infinity; // 다시 인쇄되던 자리는 탄 채로 둔다
      }
      burning = true;
    }

    function restoreFrom(now) {
      const n = w * h;
      const order = spreadOrder();
      for (let i = 0; i < n; i++) {
        if (burnAt[i] === Infinity) continue;
        // 아직 불이 닿지 않은 곳은 그을림만 걷히고 그대로 남는다
        if (burnAt[i] > now) burnAt[i] = Infinity;
        else restoreAt[i] = now + (reduced ? 0 : order[i] * RESTORE_MS);
      }
      burning = true;
    }

    function composeBurn(now) {
      const n = w * h;
      let busy = false;
      for (let i = 0; i < n; i++) {
        let tb = burnAt[i];
        if (tb !== Infinity && now >= restoreAt[i]) {
          burnAt[i] = tb = Infinity;
          restoreAt[i] = Infinity;
        }
        const ink = dots[i];
        if (tb === Infinity) {
          buf[i] = ink ? inkC : paperC;
          continue;
        }
        if (restoreAt[i] !== Infinity) busy = true;
        const a = now - tb;
        if (a < -SCORCH_MS) {
          buf[i] = ink ? inkC : paperC;
          busy = true;
        } else if (a < 0) {
          // 그을림: 불이 가까울수록 종이 자리가 갈색 점으로, 더 가까우면 짙은 갈색으로
          const s = 1 + a / SCORCH_MS;
          const r = Math.random();
          buf[i] = ink ? inkC : r < s * s * 0.9 ? (r < s * s * s * 0.5 ? scorchDeepC : scorchC) : paperC;
          busy = true;
        } else if (a < EMBER_MS) {
          // 불씨: 막 붙은 곳은 밝은 노랑, 식을수록 빨강. 무작위로 깜빡인다
          const e = a / EMBER_MS + (Math.random() - 0.5) * 0.5;
          buf[i] = emberC[Math.max(0, Math.min(4, Math.floor(e * 5)))];
          busy = true;
        } else if (a < EMBER_MS + CHAR_MS) {
          // 탄 테두리: 검게 남았다가 점점 부스러져 구멍이 된다
          const c = (a - EMBER_MS) / CHAR_MS;
          buf[i] = jitter[i] > c ? (Math.random() < 0.06 ? emberC[4] : charC) : 0;
          busy = true;
        } else {
          buf[i] = 0;
        }
      }
      ctx.putImageData(imageData, 0, 0);
      burning = busy;
    }

    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (!lum) return;
      let dirty = false;
      if (!reduced && now - lastDither >= 1000 / fps) {
        lastDither = now;
        dither();
        dirty = true;
      }
      if (peelDir) {
        stepPeel(now);
        dirty = true;
      }
      if (burning) dirty = true;
      if (dirty) compose();
    }

    function start() {
      if (raf || !visible) return;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    function pointAt(e) {
      const rect = wrap.getBoundingClientRect();
      ox = ((e.clientX - rect.left) / rect.width) * w;
      oy = ((e.clientY - rect.top) / rect.height) * h;
    }
    function onEnter(e) {
      if (!state) return;
      hovered = true;
      pointAt(e);
      lastX = ox;
      lastY = oy;
      if (peelDir) return; // 움직이는 중이면 끝날 때 settle 이 처리한다
      if (state[0] === 2 && state[state.length - 1] === 2) return; // 이미 다 벗겨져 있음
      begin(1, ox, oy, performance.now());
    }
    function onLeave(e) {
      if (!state) return;
      hovered = false;
      pointAt(e);
      lastX = ox;
      lastY = oy;
      if (peelDir) return;
      begin(-1, ox, oy, performance.now());
    }
    function onBurnEnter(e) {
      if (!burnAt) return;
      pointAt(e);
      igniteFrom(performance.now());
      start();
    }
    function onBurnLeave(e) {
      if (!burnAt) return;
      pointAt(e);
      restoreFrom(performance.now());
      start();
    }
    const enter = reveal === "peel" ? onEnter : reveal === "burn" ? onBurnEnter : null;
    const leave = reveal === "peel" ? onLeave : reveal === "burn" ? onBurnLeave : null;
    if (enter) {
      hoverTarget.addEventListener("pointerenter", enter);
      hoverTarget.addEventListener("pointerleave", leave);
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(wrap);

    const ro = new ResizeObserver(() => prepare());
    ro.observe(wrap);

    const ready = (el) => {
      img = el;
      prepare();
      start();
    };
    const cached = loaded.get(src);
    if (cached) ready(cached); // 이미 받아 둔 이미지는 기다리지 않고 바로 망점을 그린다
    else {
      const el = new Image();
      el.onload = () => {
        loaded.set(src, el);
        ready(el);
      };
      el.src = src;
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      if (enter) {
        hoverTarget.removeEventListener("pointerenter", enter);
        hoverTarget.removeEventListener("pointerleave", leave);
      }
    };
  }, [src, mode, ink, paper, pixel, fps, contrast, reveal, accent, speedVar, grain, peelMs, extraSeed, effects]);

  const fade = reveal === "fade";
  if (!effects) {
    return (
      <div className={`relative h-full w-full ${className}`}>
        <img src={src} alt={alt} className={`absolute inset-0 h-full w-full object-cover ${mono ? "grayscale" : ""}`} />
      </div>
    );
  }
  return (
    <div ref={wrapRef} className={`relative h-full w-full ${className}`} style={{ background: paper }}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        style={fade || reveal === "none" ? undefined : { visibility: "hidden" }}
        className={`absolute inset-0 h-full w-full object-cover ${mono ? "grayscale" : ""} ${
          fade ? "opacity-0 transition-opacity duration-300 group-hover:opacity-100" : reveal === "none" ? "opacity-0" : ""
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${fade ? "transition-opacity duration-300 group-hover:opacity-0" : ""}`}
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
