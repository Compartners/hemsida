import { useRef } from "react";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

type ValueType = "independent" | "personal" | "simple";

type Value = {
  number: string;
  title: string;
  text: string;
  type: ValueType;
};

const values: Value[] = [
  {
    number: "01",
    title: "Oberoende",
    text: "Vi är inte knutna till någon leverantör. Vi rekommenderar det som passar er verksamhet, inte det som passar oss bäst.",
    type: "independent",
  },
  {
    number: "02",
    title: "Personligt",
    text: "En fast kontaktperson som lär känna er verksamhet. Ni ringer en person, inte ett supportnummer.",
    type: "personal",
  },
  {
    number: "03",
    title: "Enkelt",
    text: "Ett avtal, en faktura, en kontakt. Vi samlar delarna och tar ansvar för att det fungerar i vardagen.",
    type: "simple",
  },
];

const SignalGraphic = ({ type }: { type: ValueType }) => (
  <svg
    viewBox="0 0 320 110"
    fill="none"
    data-why-graphic={type}
    className="block h-auto w-[320px] max-w-full shrink-0 overflow-visible text-[13px]"
    aria-hidden="true"
    focusable="false"
  >
    {/* Oberoende: markeringen provar alternativen och stannar på det som passar */}
    {type === "independent" && (
      <>
        <path d="M14 37.5h292M14 72.5h292" stroke="#E3E7EC" />
        <g fill="#8A94A3">
          <text x="14" y="25">Leverantör A</text>
          <text x="14" y="95">Leverantör C</text>
        </g>
        <text data-why-chosen x="14" y="60" fill="#171C25" fontWeight="600">
          Leverantör B
        </text>
        <path data-why-pick d="M8 42H2v26h6M124 42h6v26h-6" stroke="#0B72FE" strokeWidth="2" />
        <text data-why-fit x="306" y="60" textAnchor="end" fill="#0B72FE">
          passar er
        </text>
      </>
    )}

    {/* Personligt: kön stryks, linjen dras direkt till kontakten */}
    {type === "personal" && (
      <>
        <text x="0" y="16" fill="#8A94A3">
          Ni är nummer 14 i kön
        </text>
        <path data-why-strike data-why-draw d="M0 11.5h136" pathLength="1" strokeDasharray="1" strokeDashoffset="0" stroke="#8A94A3" />

        <circle cx="22" cy="62" r="22" fill="#171C25" />
        <text x="22" y="66.5" textAnchor="middle" fill="#FFFFFF">Ni</text>

        <path data-why-link data-why-draw d="M52 62h200" pathLength="1" strokeDasharray="1" strokeDashoffset="0" stroke="#3BBBA0" strokeWidth="2" />

        <g data-why-contact>
          <circle cx="282" cy="62" r="22" fill="#E4F5F1" stroke="#3BBBA0" />
          <g stroke="#171C25" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="282" cy="55" r="6" />
            <path d="M271 74c1-13 21-13 22 0" />
          </g>
          <text x="282" y="103" textAnchor="middle" fill="#171C25">Er kontakt</text>
        </g>
      </>
    )}

    {/* Enkelt: tre delar möts i en */}
    {type === "simple" && (
      <>
        <g fill="#171C25">
          <text x="0" y="20">Avtal</text>
          <text x="0" y="59">Faktura</text>
          <text x="0" y="98">Kontakt</text>
        </g>
        <g stroke="#9AA5B4" strokeWidth="1.5">
          {["M62 16C127 16 117 55 177 55", "M62 55H177", "M62 94C127 94 117 55 177 55"].map((d) => (
            <path key={d} data-why-merge data-why-draw d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="0" />
          ))}
        </g>
        <circle data-why-node cx="177" cy="55" r="5" fill="#0B72FE" />
        <text data-why-brand x="192" y="61" fill="#0B72FE" fontSize="18" fontWeight="600">
          Compartners
        </text>
      </>
    )}
  </svg>
);

const animateGraphic = (svg: SVGSVGElement) => {
  const q = gsap.utils.selector(svg);
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  const hidden = { attr: { "stroke-dashoffset": 1 } };

  switch (svg.dataset.whyGraphic as ValueType) {
    case "independent":
      tl.fromTo(q("[data-why-pick]"), { y: -35 }, { y: 35, duration: 0.8 })
        .to(q("[data-why-pick]"), { y: 0, duration: 0.5 }, "+=0.15")
        .from(q("[data-why-chosen]"), { attr: { fill: "#8A94A3" }, duration: 0.3 })
        .from(q("[data-why-fit]"), { autoAlpha: 0, x: -8, duration: 0.4 }, "<");
      break;
    case "personal":
      tl.from(q("[data-why-strike]"), { ...hidden, duration: 0.5 }, 0.4)
        .from(q("[data-why-link]"), { ...hidden, duration: 0.8 }, "+=0.2")
        .from(q("[data-why-contact]"), { autoAlpha: 0, duration: 0.4 }, "-=0.15");
      break;
    case "simple":
      tl.from(q("[data-why-merge]"), { ...hidden, duration: 0.9, stagger: 0.1 })
        .from(q("[data-why-node]"), { scale: 0, transformOrigin: "center", duration: 0.3 })
        .from(q("[data-why-brand]"), { autoAlpha: 0, x: -8, duration: 0.4 });
      break;
  }

  return tl;
};

const WhyCompartners = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap.from("[data-why-head]", {
          autoAlpha: 0,
          y: 24,
          duration: 0.6,
          ease: motion.ease,
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });

        // Varje rad: linjen ritas upp, texten tonas in och grafiken spelas en gång
        gsap.utils.toArray<HTMLElement>("[data-why-row]").forEach((row) => {
          const graphic = row.querySelector<SVGSVGElement>("[data-why-graphic]")!;

          gsap
            .timeline({
              defaults: { ease: motion.ease },
              scrollTrigger: { trigger: row, start: "top 80%", once: true },
            })
            .from(row.querySelector("[data-why-line]"), {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.6,
            })
            .from(
              row.querySelectorAll("[data-why-text]"),
              { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.08 },
              0.12,
            )
            .from(graphic, { autoAlpha: 0, duration: 0.4 }, 0.2)
            .add(animateGraphic(graphic), 0.3);
        });

        gsap.from("[data-why-endline]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.6,
          ease: motion.ease,
          scrollTrigger: { trigger: "[data-why-endline]", start: "top 95%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="varfor"
      aria-labelledby="why-compartners-title"
      className="bg-white text-[#171C25]"
    >
      <div className="m-5 min-h-max rounded-lg bg-gray-100 bg-cover bg-center bg-[url('/images/why-compartners-bg.jpg')]">
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-14 min-[761px]:px-8 md:py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          {/* Vänster: följer med medan raderna scrollar förbi */}
          <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-28">
            <h2
              id="why-compartners-title"
              data-why-head
              className="m-0 text-[clamp(36px,3.9vw,56px)] font-semibold leading-[1.04] tracking-[-0.055em]"
            >
              En partner för
              <br />
              <span className="text-[#6B7788]">er kommunikation.</span>
            </h2>

            <p
              data-why-head
              className="mb-0 mt-[22px] max-w-[440px] text-[16px] leading-[1.85] text-[#556070]"
            >
              Vi börjar inte i produkten. Vi börjar i er verksamhet: hur ni
              arbetar, vem som ringer vem och var det skaver idag.
            </p>
          </div>

          {/* Höger: tre öppna rader i stället för kort */}
          <div className="lg:col-span-7">
            <ol className="m-0 list-none p-0">
              {values.map((value) => (
                <li
                  key={value.number}
                  data-why-row
                  className="relative grid gap-8 py-10 min-[761px]:grid-cols-[minmax(0,1fr)_auto] min-[761px]:items-center min-[761px]:gap-10 min-[761px]:py-12"
                >
                  <span
                    aria-hidden="true"
                    data-why-line
                    className="absolute inset-x-0 top-0 h-px bg-[#171C25]/15"
                  />

                  <div className="min-w-0">
                    <span
                      data-why-text
                      className="block text-sm font-medium tabular-nums text-[#0B72FE]"
                    >
                      {value.number}
                    </span>

                    <h3
                      data-why-text
                      className="m-0 mt-3 text-[clamp(30px,3.2vw,42px)] font-semibold leading-[1.1] tracking-[-0.045em]"
                    >
                      {value.title}
                    </h3>

                    <p
                      data-why-text
                      className="mb-0 mt-4 max-w-[440px] text-[15px] leading-[1.85] text-[#556070]"
                    >
                      {value.text}
                    </p>
                  </div>

                  <SignalGraphic type={value.type} />
                </li>
              ))}
            </ol>

            <span
              aria-hidden="true"
              data-why-endline
              className="block h-px bg-[#171C25]/15"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyCompartners;