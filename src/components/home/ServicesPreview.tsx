import { useRef } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

const solutions = [
  {
    title: "Växel & företagstelefoni",
    text: "Vi väljer växelplattform och operatör efter er verksamhet, oavsett telefonoperatör.",
    href: "/tjanster#telefoni",
    visual: "phone",
    accent: "#0B72FE",
  },
  {
    title: "Telefonpark & telefonpolicy",
    text: "Överblick över företagets telefoner och abonnemang, och tydliga regler för hur de används, byts ut och återlämnas.",
    href: "/tjanster#telefonpark",
    visual: "devices",
    accent: "#2D6C9F",
  },
  {
    title: "Transkribering",
    text: "Samtal till anteckningar. Samtal skrivs ut automatiskt, så ni slipper anteckna och kan söka i det som sagts.",
    href: "/tjanster#transkribering",
    visual: "transcript",
    accent: "#148C96",
  },
  {
    title: "Körjournaler",
    text: "En elektronisk körjournal sköter rapporteringen åt er, så inget krångel och inga försvunna dokument.",
    href: "/tjanster#korjournal",
    visual: "route",
    accent: "#536CC8",
  },
  {
    title: "Hemsidor",
    text: "Vi bygger hemsidor som är tydliga, snabba och fungerar lika bra i mobilen som på datorn.",
    href: "/tjanster#hemsidor",
    visual: "web",
    accent: "#6A5FC1",
  },
  {
    title: "Support",
    text: "Personlig support och löpande förvaltning. Ni ringer en person som redan känner er lösning.",
    href: "/tjanster#support",
    visual: "support",
    accent: "#168878",
  },
] as const;

type Visual = (typeof solutions)[number]["visual"];
type AccentStyle = CSSProperties & { "--service-accent": string };

// Dekorativa linjeillustrationer. Inga bildfiler eller extra beroenden.
function ServiceIllustration({ kind }: { kind: Visual }) {
  return (
    <svg
      viewBox="0 0 200 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="-ml-1 h-[105px] w-[175px] max-w-full text-[color:var(--service-accent)] transition-transform duration-[450ms] ease-[ease] min-[641px]:h-[120px] min-[641px]:w-[200px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[3px] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {kind === "phone" && (
          <>
            <path  d="M43 77C20 41 70 14 125 24s71 53 26 68" strokeDasharray="2 7" opacity=".22" />
            <rect x="68" y="21" width="52" height="79" rx="14" fill="#fff" />
            <path d="M86 29h16M89 91h10" opacity=".35" />
            <path  d="m82 45 6-3 6 10-5 4c3 6 5 8 11 11l4-5 10 6-3 6c-2 5-12 1-19-6S77 47 82 45Z" />
            <g className="transition-opacity duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-50 motion-reduce:transition-none">
              <path d="M130 44c7 5 7 15 0 20" opacity=".6" />
              <path d="M140 35c13 10 13 28 0 38" opacity=".3" />
            </g>
            <circle cx="47" cy="76" r="5" fill="currentColor" stroke="white" strokeWidth="3" />
          </>
        )}
        {kind === "devices" && (
          <>
            <path d="M32 104h136" opacity=".09" />
            <g className="transition-transform duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-1 motion-reduce:transform-none motion-reduce:transition-none">
              <rect x="44" y="37" width="36" height="60" rx="9" fill="#fff" opacity=".45" />
            </g>
            <g className="transition-transform duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none">
              <rect x="120" y="37" width="36" height="60" rx="9" fill="#fff" opacity=".45" />
            </g>
            <rect x="74" y="22" width="52" height="79" rx="12" fill="#fff" />
            <path d="M92 30h16" opacity=".35" />
            <path d="M100 45l15 6v11c0 10-6 17-15 21-9-4-15-11-15-21V51Z" />
            <path d="m93 63 5 5 10-10" />
          </>
        )}
        {kind === "web" && (
          <>
            <rect x="40" y="22" width="118" height="80" rx="10" fill="#fff" />
            <path d="M40 40h118" opacity=".35" />
            <path d="M51 31h.1M59 31h.1M67 31h.1" strokeWidth="3" />
            <path d="M54 55h42" />
            <path d="M54 66h32" opacity=".55" />
            <rect x="54" y="77" width="28" height="11" rx="5.5" />
            <rect x="108" y="52" width="36" height="36" rx="7" opacity=".35" />
            <g className="transition-transform duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-1.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none">
              <path d="m132 78 30 11-13 5-6 13Z" fill="#fff" />
            </g>
          </>
        )}
        {kind === "transcript" && (
          <>
            <rect x="94" y="19" width="61" height="83" rx="12" fill="#fff" />
            <path className="[stroke-dasharray:40] [stroke-dashoffset:0] transition-[stroke-dashoffset] duration-700 [@media(hover:hover)_and_(pointer:fine)]:group-hover:[stroke-dashoffset:-40] motion-reduce:transition-none" d="M108 39h30" />
            <path className="[stroke-dasharray:40] [stroke-dashoffset:0] transition-[stroke-dashoffset] duration-700 delay-[120ms] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[stroke-dashoffset:-40] motion-reduce:transition-none" d="M108 51h30" opacity=".55" />
            <path className="[stroke-dasharray:40] [stroke-dashoffset:0] transition-[stroke-dashoffset] duration-700 delay-[240ms] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[stroke-dashoffset:-40] motion-reduce:transition-none" d="M108 63h20" opacity=".35" />
            <path className="transition-opacity duration-500 delay-[360ms] [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-60 motion-reduce:transition-none" d="m110 81 5 5 12-12" />
            <rect x="34" y="43" width="74" height="38" rx="19" fill="#fff" />
            {[45, 54, 63, 72, 81, 90, 99].map((x, i) => (
              <path key={x} className="origin-center [transform-box:fill-box] transition-transform duration-[650ms] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-y-[0.4] motion-reduce:transform-none motion-reduce:transition-none" d={`M${x} ${62 - [4, 9, 6, 12, 7, 9, 3][i]}v${[8, 18, 12, 24, 14, 18, 6][i]}`} />
            ))}
          </>
        )}
        {kind === "route" && (
          <>
            <path d="M42 91h116M42 101h116" opacity=".09" />
            <path className="transition-[stroke-dashoffset] duration-[1800ms] ease-linear [@media(hover:hover)_and_(pointer:fine)]:group-hover:[stroke-dashoffset:-36] motion-reduce:transition-none" d="M46 81V53c0-9 7-16 16-16h18c9 0 16 7 16 16v13c0 9 7 16 16 16h21c10 0 18-8 18-18V43" strokeDasharray="3 6" opacity=".6" />
            <circle cx="46" cy="81" r="6" fill="#fff" />
            <path  d="M163 34c0 10-12 21-12 21s-12-11-12-21a12 12 0 0 1 24 0Z" fill="#fff" />
            <circle cx="151" cy="34" r="4" />
            <g className="transition-transform duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none">
              <path d="m67 70 5-12h25l7 12 5 4v13H62V74l5-4Z" fill="#fff" />
              <path d="M69 71h32M78 59l-2 12M92 59l4 12M69 79h5m23 0h5" opacity=".55" />
              <path d="M69 87v5m33-5v5" strokeWidth="4" />
            </g>
          </>
        )}
        {kind === "support" && (
          <>
            <circle  cx="91" cy="59" r="40" strokeDasharray="2 7" opacity=".2" />
            <path d="M66 63V53a25 25 0 0 1 50 0v10" strokeWidth="2" />
            <rect x="60" y="53" width="13" height="26" rx="6" fill="#fff" />
            <rect x="109" y="53" width="13" height="26" rx="6" fill="#fff" />
            <path  d="M116 79v3c0 7-6 12-13 12H93" />
            <rect x="84" y="90" width="16" height="7" rx="3.5" fill="currentColor" stroke="none" />
            <g className="transition-transform duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none">
              <path d="M130 25h24a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8h-16l-9 7v-8a8 8 0 0 1-7-8V33a8 8 0 0 1 8-8Z" fill="#fff" />
              <path d="m133 39 5 5 11-11" />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}

export default function ServicesPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap.from("[data-sp-head]", {
          autoAlpha: 0,
          y: 24,
          duration: 0.6,
          ease: motion.ease,
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
        });

        // Korten göms först och tonas sedan in i grupper när de scrollas fram
        gsap.set("[data-sp-card]", { autoAlpha: 0, y: 32 });
        ScrollTrigger.batch("[data-sp-card]", {
          start: "top 90%",
          once: true,
          onEnter: (cards) =>
            gsap.to(cards, {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              ease: motion.ease,
              stagger: 0.12,
              overwrite: true,
            }),
        });

        gsap.from("[data-sp-cta]", {
          autoAlpha: 0,
          y: 16,
          duration: 0.5,
          ease: motion.ease,
          scrollTrigger: { trigger: "[data-sp-cta]", start: "top 95%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="tjanster"
      aria-labelledby="services-preview-title"
className="bg-white text-[#171C25]"
    >
      <div className="relative isolate m-5 min-h-max overflow-x-clip rounded-lg bg-gray-100/50 p-8">

      <div className="mx-auto w-full max-w-[1240px] px-5 min-[641px]:px-8">
        <div data-sp-head>
          <h2 id="services-preview-title" className="m-0 text-[clamp(42px,5.3vw,68px)] font-semibold leading-[1.04] tracking-[-0.055em]">
            Flera tjänster.<br /><span className="text-black">En kontakt.</span>
          </h2>
          <p className="mb-0 mt-4 text-base leading-7">
            Smarta lösningar för arbetsdagen. Med människor bakom som känner er verksamhet.
          </p>
        </div>

        <div className="mt-[30px] grid grid-cols-1 gap-x-[clamp(32px,6vw,96px)] min-[641px]:mt-11 min-[641px]:grid-cols-2">
          {solutions.map((solution) => (
            <div key={solution.title} data-sp-card>
              <Link
                to={solution.href}
                className="group relative flex h-full flex-col pb-10 pt-8 text-inherit no-underline focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#0B72FE]"
                style={{ "--service-accent": solution.accent } as AccentStyle}
              >
                {/* Tunn linje överst; accentlinjen växer fram över den vid hover/fokus */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#171C25]/15" />
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[var(--service-accent)] transition-transform duration-[350ms] ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />

                <ServiceIllustration kind={solution.visual} />

                <h3 className="m-0 mt-6 text-[clamp(24px,2.5vw,29px)] font-semibold leading-[1.15] tracking-[-0.04em]">{solution.title}</h3>
                <p className="mb-0 mt-[13px] max-w-[440px] text-[15px] leading-[1.8] text-[#556070]">{solution.text}</p>

                <span className="mt-auto inline-flex items-center gap-3 pt-7 text-[13px] font-semibold">
                  Utforska lösningen
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" className="transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" />
                </span>
              </Link>
            </div>
          ))}
        </div>

        <div data-sp-cta className="mt-8 flex justify-center">
          <Link to="/tjanster" className="inline-flex min-h-[50px] items-center justify-center gap-4 rounded-full bg-[#171C25] px-6 text-[13px] font-semibold text-white no-underline transition-[background-color,transform] duration-[250ms] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#2D3A4B] focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#0B72FE] motion-reduce:transform-none motion-reduce:transition-none">
            Utforska alla tjänster<ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      </div>
    </section>
  );
}