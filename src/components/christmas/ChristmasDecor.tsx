import { useEffect, useRef, useState } from "react";
import "./christmas.css";
import {
  Confetti,
  FallingGift,
  GiveawayDialog,
  useGiftDrops,
} from "./GiftDrop";

/* =========================================================
   JULTEMA

   Visas automatiskt 1 december – 6 januari.
   Allt är rent dekorativt: pointer-events: none och aria-hidden.
   Snö och tomte stängs av vid prefers-reduced-motion.
   ========================================================= */

export function isChristmasSeason(date = new Date()) {
  const month = date.getMonth(); // 0 = jan, 11 = dec
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/* ---------------------------------------------------------
   Fallande snö (canvas)
   --------------------------------------------------------- */

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
};

function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const makeFlake = (randomY: boolean): Flake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: 1 + Math.random() * 2.6,
      speed: 25 + Math.random() * 45,
      drift: 10 + Math.random() * 25,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.55 + Math.random() * 0.45,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(110, (width * height) / 14000));
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.phase += dt;
        f.y += f.speed * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;

        if (f.y > height + 10) Object.assign(f, makeFlake(false));
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.opacity})`;
        ctx.fill();
        // Svag blå kant så snön syns även mot vita sektioner
        ctx.strokeStyle = `rgba(140,170,205,${f.opacity * 0.45})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }

      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="xmas-snow" aria-hidden="true" />;
}

/* ---------------------------------------------------------
   Julkulor som hänger från sidans överkant
   --------------------------------------------------------- */

type Bauble = {
  side: "left" | "right";
  offset: string;
  length: number;
  size: number;
  color: "red" | "green" | "gold";
  delay: number;
};

const BAUBLES: Bauble[] = [
  { side: "left", offset: "1.2%", length: 120, size: 30, color: "red", delay: 0 },
  { side: "left", offset: "3.6%", length: 175, size: 24, color: "green", delay: 0.8 },
  { side: "right", offset: "1.4%", length: 150, size: 34, color: "green", delay: 0.4 },
  { side: "right", offset: "4.2%", length: 205, size: 28, color: "red", delay: 1.3 },
  { side: "right", offset: "7%", length: 130, size: 22, color: "gold", delay: 0.2 },
  { side: "right", offset: "9.6%", length: 185, size: 30, color: "red", delay: 1.7 },
  { side: "right", offset: "12.4%", length: 140, size: 24, color: "green", delay: 0.9 },
];

const BAUBLE_COLORS = {
  red: { light: "#ff6b74", base: "#d61f2f", dark: "#8c0f1b" },
  green: { light: "#5fd88f", base: "#1d8a4b", dark: "#0d4f29" },
  gold: { light: "#ffe28a", base: "#e0a92a", dark: "#9a6a0c" },
};

function Baubles() {
  return (
    <div className="xmas-baubles" aria-hidden="true">
      {BAUBLES.map((b, i) => {
        const c = BAUBLE_COLORS[b.color];
        const id = `xmas-bauble-${i}`;
        return (
          <div
            key={i}
            className={`xmas-bauble ${b.side === "left" ? "xmas-bauble--left" : ""}`}
            style={{
              [b.side]: b.offset,
              animationDelay: `${-b.delay * 2}s`,
            }}
          >
            <svg
              width={b.size + 4}
              height={b.length + b.size + 8}
              viewBox={`0 0 ${b.size + 4} ${b.length + b.size + 8}`}
            >
              <defs>
                <radialGradient id={id} cx="35%" cy="35%" r="70%">
                  <stop offset="0%" stopColor={c.light} />
                  <stop offset="55%" stopColor={c.base} />
                  <stop offset="100%" stopColor={c.dark} />
                </radialGradient>
              </defs>
              {/* Snöre */}
              <line
                x1={(b.size + 4) / 2}
                y1={0}
                x2={(b.size + 4) / 2}
                y2={b.length}
                stroke="rgba(214,190,140,0.85)"
                strokeWidth={1.2}
              />
              {/* Hatt */}
              <rect
                x={(b.size + 4) / 2 - 4}
                y={b.length}
                width={8}
                height={6}
                rx={1.5}
                fill="#d9b45a"
              />
              {/* Kula */}
              <circle
                cx={(b.size + 4) / 2}
                cy={b.length + 5 + b.size / 2}
                r={b.size / 2}
                fill={`url(#${id})`}
              />
              {/* Glans */}
              <ellipse
                cx={(b.size + 4) / 2 - b.size * 0.17}
                cy={b.length + 5 + b.size * 0.32}
                rx={b.size * 0.1}
                ry={b.size * 0.16}
                fill="rgba(255,255,255,0.55)"
                transform={`rotate(25 ${(b.size + 4) / 2 - b.size * 0.17} ${b.length + 5 + b.size * 0.32})`}
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------
   Tomten i släden
   --------------------------------------------------------- */

function SantaSleigh() {
  const santaRef = useRef<HTMLDivElement>(null);
  const { gift, clearGift } = useGiftDrops(santaRef);
  const [confetti, setConfetti] = useState<{ x: number; y: number } | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
    {gift && (
      <FallingGift
        key={gift.id}
        gift={gift}
        onFound={(x, y) => {
          clearGift();
          setConfetti({ x, y });
          window.setTimeout(() => setDialogOpen(true), 700);
        }}
      />
    )}
    {confetti && (
      <Confetti x={confetti.x} y={confetti.y} onDone={() => setConfetti(null)} />
    )}
    <GiveawayDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    <div ref={santaRef} className="xmas-santa" aria-hidden="true">
      <div className="xmas-santa__bob">
        <svg width="240" height="100" viewBox="0 0 240 100">
          {/* Tömmar */}
          <path
            d="M84 44 Q130 38 178 50"
            fill="none"
            stroke="#5b3a1a"
            strokeWidth="1.5"
          />

          {/* Ren */}
          <g>
            {/* ben */}
            <g stroke="#6b4321" strokeWidth="3.5" strokeLinecap="round">
              <line x1="170" y1="60" x2="160" y2="76" />
              <line x1="176" y1="62" x2="172" y2="80" />
              <line x1="198" y1="60" x2="210" y2="74" />
              <line x1="203" y1="58" x2="218" y2="68" />
            </g>
            {/* svans */}
            <ellipse cx="162" cy="50" rx="5" ry="3" fill="#f4ead8" />
            {/* kropp */}
            <ellipse cx="186" cy="54" rx="24" ry="11" fill="#8b5a2b" />
            {/* hals */}
            <path d="M200 50 L210 34 L218 38 L208 56 Z" fill="#8b5a2b" />
            {/* huvud */}
            <ellipse cx="218" cy="33" rx="10" ry="7" fill="#8b5a2b" />
            {/* öra */}
            <ellipse cx="210" cy="27" rx="4" ry="2" fill="#6b4321" transform="rotate(-30 210 27)" />
            {/* horn */}
            <g stroke="#c9a46a" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M213 27 L208 12 M210 18 L203 14 M209 14 L212 8" />
              <path d="M219 26 L222 11 M221 17 L228 13 M222 12 L219 6" />
            </g>
            {/* öga */}
            <circle cx="221" cy="31" r="1.4" fill="#1b1b1b" />
            {/* röd nos */}
            <circle cx="228" cy="35" r="3.6" fill="#e3142a" />
            <circle cx="227" cy="34" r="1" fill="rgba(255,255,255,0.7)" />
          </g>

          {/* Säck */}
          <circle cx="40" cy="40" r="15" fill="#7a4b22" />
          <path d="M33 26 Q40 20 47 26" stroke="#5a3515" strokeWidth="3" fill="none" />
          <rect x="30" y="20" width="9" height="9" rx="1.5" fill="#1d8a4b" />
          <rect x="41" y="22" width="8" height="8" rx="1.5" fill="#e0a92a" />

          {/* Tomte */}
          <g>
            {/* kropp */}
            <circle cx="72" cy="42" r="15" fill="#d61f2f" />
            <rect x="58" y="44" width="28" height="4" fill="#1b1b1b" />
            <rect x="70" y="43.5" width="5" height="5" fill="#e0a92a" />
            {/* arm mot tömmarna */}
            <path d="M80 38 Q86 40 86 45" stroke="#d61f2f" strokeWidth="6" strokeLinecap="round" fill="none" />
            <circle cx="86" cy="45" r="3" fill="#1b1b1b" />
            {/* ansikte */}
            <circle cx="76" cy="23" r="8" fill="#f6d2b5" />
            {/* skägg */}
            <path d="M68 24 Q70 38 78 38 Q86 36 84 24 Q80 30 76 30 Q72 30 68 24 Z" fill="#ffffff" />
            <circle cx="79" cy="21" r="1.1" fill="#1b1b1b" />
            <circle cx="83" cy="24" r="1.8" fill="#f2a7a0" />
            {/* luva */}
            <path d="M67 19 Q72 4 86 6 L95 12 Q84 10 85 19 Z" fill="#d61f2f" />
            <circle cx="96" cy="13" r="3.4" fill="#ffffff" />
            <rect x="66" y="16" width="20" height="5" rx="2.5" fill="#ffffff" />
          </g>

          {/* Släde */}
          <path
            d="M16 50 L104 50 Q112 50 110 62 L104 74 L34 74 Q18 74 16 62 Z"
            fill="#c8102e"
          />
          <path
            d="M16 50 Q8 50 8 42 Q8 36 14 36"
            fill="none"
            stroke="#c8102e"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M22 58 L102 58" stroke="#e0a92a" strokeWidth="2" />
          {/* medar */}
          <g stroke="#e0a92a" strokeWidth="3" fill="none" strokeLinecap="round">
            <line x1="40" y1="74" x2="40" y2="84" />
            <line x1="92" y1="74" x2="92" y2="84" />
            <path d="M14 84 L112 84 Q124 84 122 74" />
          </g>
        </svg>
      </div>
    </div>
    </>
  );
}

/* ---------------------------------------------------------
   Samlad komponent
   --------------------------------------------------------- */

export default function ChristmasDecor() {
  const reducedMotion = usePrefersReducedMotion();
  const active = isChristmasSeason();

  useEffect(() => {
    if (!active) return;
    document.documentElement.classList.add("christmas");
    return () => document.documentElement.classList.remove("christmas");
  }, [active]);

  if (!active) return null;

  return (
    <>
      <Baubles />
      {!reducedMotion && <Snowfall />}
      {!reducedMotion && <SantaSleigh />}
    </>
  );
}
