import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, NO_REDUCED_MOTION } from "@/lib/gsap";

// Alla trådar slutar rakt, mitt i var sin tredjedel (x = 100, 300, 500)
const threads = [
  {
    label: "Människorna",
    color: "#0B72FE",
    d: "M230 0C230 70 390 110 390 200C390 270 270 280 260 220C250 160 340 150 330 230C320 320 100 330 100 450V600",
  },
  {
    label: "Arbetssätten",
    color: "#12B4F0",
    d: "M300 0C300 80 200 100 210 180C220 270 400 260 390 330C380 390 300 370 300 450V600",
  },
  {
    label: "Systemen",
    color: "#2CCEC2",
    d: "M370 0C370 80 200 100 220 200C240 290 350 140 380 190C420 260 500 330 500 450V600",
  },
];

// Räknar om banorna (ritade i 600x600) till pixlar. Då slipper vi töja SVG:n,
// och varje tråd kan ritas längs sin egen bana.
const scalePath = (d: string, width: number, height: number) =>
  d.replace(/([MCV])([^MCV]+)/g, (_, command: string, args: string) => {
    const numbers = args.trim().split(/\s+/).map(Number);
    const scaled = numbers.map((n, i) =>
      command !== "V" && i % 2 === 0 ? (n * width) / 600 : (n * height) / 600,
    );
    return command + scaled.join(" ");
  });

export default function MethodSection() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 600, height: 600 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setSize({ width, height });
    });
    observer.observe(canvas.current!);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        // Sektionen ligger kvar medan trådarna reds ut neråt
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=160%",
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
            },
          })
          // Rubriken kommer fram ett ord i taget (opacity, så skärmläsare hittar den)
          .from("[data-word]", { opacity: 0, y: 24, duration: 0.15, stagger: 0.15 })
          // Varje tråd ritas längs sin egen bana, lite förskjutna
          .addLabel("threads")
          .from(
            "[data-thread]",
            { attr: { "stroke-dashoffset": 1 }, duration: 1, ease: "none", stagger: 0.25 },
            "threads",
          )
          // Namnet tonas in när dess tråd är framme
          .from("[data-label]", { autoAlpha: 0, y: 10, duration: 0.15, stagger: 0.25 }, "threads+=0.9")
          .from("[data-body]", { autoAlpha: 0, y: 12, duration: 0.2 }, ">")
          // En kort paus innan sidan scrollar vidare
          .to({}, { duration: 0.2 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="method-title"
      className="flex h-[100svh] min-h-[620px] bg-white p-5 text-white"
    >
      <div className="relative isolate flex min-w-0 flex-1 flex-col items-center overflow-hidden rounded-lg bg-[#050607] px-5 pb-10 pt-[11vh] text-center md:px-8 md:pb-14">
        {/* Mjukt bakgrundsljus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[30%] -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#12B4F0]/10 blur-[130px]"
        />

        <h2
          id="method-title"
          className="m-0 text-[clamp(38px,min(7vw,9vh),88px)] font-semibold leading-[0.98] tracking-[-0.06em]"
        >
          <span data-word className="inline-block">Koppla ihop.</span>{" "}
          <br className="sm:hidden" />
          <span data-word className="inline-block">Förenkla.</span>
          <br />
          <span data-word className="inline-block bg-gradient-to-r from-[#0B72FE] via-[#12B4F0] to-[#2CCEC2] bg-clip-text text-transparent">
            Förstärk.
          </span>
        </h2>

        {/* Trådarna tar den höjd som blir över */}
        <div className="mt-6 flex min-h-0 w-full max-w-[720px] flex-1 flex-col">
          <div ref={canvas} className="relative min-h-0 flex-1">
            <svg
              viewBox={`0 0 ${size.width} ${size.height}`}
              fill="none"
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
              focusable="false"
            >
              {threads.map(({ label, color, d }) => (
                <path
                  key={label}
                  data-thread
                  d={scalePath(d, size.width, size.height)}
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={0}
                  stroke={color}
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>

          <ul className="m-0 grid list-none grid-cols-3 p-0 pt-4">
            {threads.map(({ label }) => (
              <li key={label} data-label className="text-[14px] font-medium text-[#F2F5F8] sm:text-lg">
                {label}
              </li>
            ))}
          </ul>
        </div>

        <p data-body className="mb-0 mt-6 max-w-[520px] text-sm leading-7 text-white/55 md:text-base">
          Vi lär känna er verksamhet och tar reda på vad som fungerar, vad som
          skaver och vad ni behöver framåt. Sedan formar vi lösningen
          tillsammans.
        </p>
      </div>
    </section>
  );
}