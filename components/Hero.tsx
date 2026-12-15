"use client";

import { useEffect, useRef, useState } from "react";
import { WordSpans } from "./Words";

type Pt = [number, number];

/** Spreads n points evenly along a polyline. */
function poly(p: Pt[], n: number): Pt[] {
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    seg.push(l);
    total += l;
  }
  return Array.from({ length: n }, (_, k) => {
    let d = (k / n) * total;
    let i = 0;
    while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
    const t = d / seg[i];
    return [p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t];
  });
}

const sigmoid = (x: number) => 70 - 140 / (1 + Math.exp(-x / 26));

// Shape A: an app window with a sidebar, a card and two text lines.
const APP: Pt[] = [
  ...poly([[-130, -90], [130, -90], [130, 90], [-130, 90], [-130, -90]], 190),
  ...poly([[-130, -62], [130, -62]], 56),
  ...poly([[-62, -62], [-62, 90]], 34),
  ...poly([[-38, -36], [108, -36], [108, 16], [-38, 16], [-38, -36]], 84),
  ...poly([[-38, 40], [78, 40]], 30),
  ...poly([[-38, 64], [38, 64]], 26),
];

// Shape B: axes, a fitted curve and a scatter of samples around it.
const CHART: Pt[] = [...poly([[-130, -90], [-130, 90], [130, 90]], 120)];
for (let i = 0; i < 120; i++) {
  const x = -118 + i * 1.98;
  CHART.push([x, sigmoid(x)]);
}
for (let i = 0; i < 180; i++) {
  const x = -116 + ((i * 67) % 180) * 1.3;
  CHART.push([x, Math.min(82, Math.max(-88, sigmoid(x) + Math.sin(i * 12.9) * 34))]);
}

// Shape C: a play button.
const PLAY: Pt[] = [
  ...Array.from({ length: 260 }, (_, i): Pt => [Math.cos((i / 260) * 6.2832) * 92, Math.sin((i / 260) * 6.2832) * 92]),
  ...poly([[-26, -44], [48, 0], [-26, 44], [-26, -44]], 160),
];

const SHAPES = [APP, CHART, PLAY];
const MODES = [
  { tab: "Build", head: "I build the product.", sub: "Product design and full stack code" },
  { tab: "Predict", head: "I teach it to predict.", sub: "Data science and engineering" },
  { tab: "Animate", head: "I make it move.", sub: "Motion graphics and film" },
];
const LINKS = ["Build", "Predict", "Animate", "Vlogs", "Contact"];

export default function Hero() {
  const [cur, setCur] = useState(0);
  const [hold, setHold] = useState(false);
  const curRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    curRef.current = cur;
  }, [cur]);

  // Canvas: dots ease toward the active shape and push away from the pointer.
  useEffect(() => {
    const cv = canvasRef.current!;
    const cx = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = APP.map((_, i) => ({ x: Math.sin(i * 7.3) * 170, y: Math.cos(i * 3.1) * 120 }));
    let W = 0, H = 0, k = 1, mx = 1e4, my = 1e4, vis = true, raf = 0;

    const draw = () => {
      cx.clearRect(0, 0, W, H);
      cx.fillStyle = "#f4f4f0";
      for (const d of dots) {
        cx.beginPath();
        cx.arc(W / 2 + d.x * k, H / 2 + d.y * k, Math.max(1.5, k * 1.25), 0, 7);
        cx.fill();
      }
    };
    const size = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * r;
      cv.height = H * r;
      cx.setTransform(r, 0, 0, r, 0, 0);
      k = Math.min(W / 275, H / 200);
      draw();
    };
    const step = () => {
      const target = SHAPES[curRef.current];
      dots.forEach((d, j) => {
        let [x, y] = target[j];
        if (still) {
          d.x = x;
          d.y = y;
          return;
        }
        const dx = x - mx, dy = y - my, q = Math.hypot(dx, dy);
        if (q < 34) {
          const f = (34 - q) / (q || 1);
          x += dx * f;
          y += dy * f;
        }
        const e = 0.05 + (j % 7) * 0.012;
        d.x += (x - d.x) * e;
        d.y += (y - d.y) * e;
      });
      draw();
    };
    const loop = () => {
      if (vis) step();
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
    io.observe(cv);
    cv.onpointermove = (e) => {
      const r = cv.getBoundingClientRect();
      mx = (e.clientX - r.left - W / 2) / k;
      my = (e.clientY - r.top - H / 2) / k;
    };
    cv.onpointerleave = () => (mx = my = 1e4);
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // Cycle through the three modes until the visitor picks one.
  useEffect(() => {
    if (hold || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setCur((c) => (c + 1) % 3), 4200);
    return () => clearInterval(t);
  }, [hold]);

  const mode = MODES[cur];

  return (
    <header id="top">
      <nav>
        <b>Dileep</b>
        <span>
          {LINKS.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>
              {l}
            </a>
          ))}
        </span>
      </nav>
      <div className="hero">
        <h1 key={cur} className="go">
          <WordSpans text={mode.head} />
        </h1>
        <canvas
          ref={canvasRef}
          id="cv"
          role="img"
          aria-label="Dots that rearrange into an app window, a data chart and a play button"
        />
      </div>
      <div className="tabs">
        {MODES.map((m, i) => (
          <button
            key={m.tab}
            className={i === cur ? "on" : undefined}
            aria-pressed={i === cur}
            onClick={() => {
              setHold(true);
              setCur(i);
            }}
          >
            {m.tab}
          </button>
        ))}
        <p>{mode.sub}</p>
      </div>
    </header>
  );
}
