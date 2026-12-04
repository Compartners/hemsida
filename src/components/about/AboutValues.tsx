import { useRef } from "react";
import { gsap, useGSAP, NO_REDUCED_MOTION } from "@/lib/gsap";

const values = [
  { title: "Koppla ihop", text: "Vi börjar med att förstå människor, arbetssätt, system och behov." },
  { title: "Förenkla", text: "Vi minskar onödig komplexitet och samlar det som hör ihop." },
  { title: "Förstärk", text: "När grunden fungerar använder vi teknik, data och AI för att skapa mer effekt." },
];

export default function AboutValues() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        // Varje rad fylls i när den scrollas fram
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: row, start: "top 90%", end: "top 55%", scrub: 0.4 },
            })
            .from(row.querySelector("[data-line]"), { scaleX: 0, transformOrigin: "left center" })
            .from(row.querySelector("[data-title]"), { opacity: 0.12, x: -32 }, 0)
            .from(row.querySelector("[data-text]"), { opacity: 0, y: 20 }, 0.3);
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="flex min-h-[100svh] items-center bg-white px-5 py-24 text-[#171C25] md:px-8">
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="m-0 text-[clamp(36px,4.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.055em]">
            En enkel princip
            <br />
            genom hela resan.
          </h2>
          <p className="m-0 max-w-[480px] text-[16px] leading-8 text-[#556070]">
            Vi försöker inte börja med den mest avancerade lösningen. Vi börjar
            med det som behöver fungera bättre.
          </p>
        </div>

        <ol className="m-0 mt-16 list-none p-0">
          {values.map((value) => (
            <li key={value.title} data-row className="relative grid gap-3 py-9 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-10">
              <span aria-hidden="true" data-line className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#0B72FE] via-[#12B4F0] to-[#2CCEC2]" />
              <h3 data-title className="m-0 text-[clamp(42px,7vw,104px)] font-semibold leading-none tracking-[-0.062em]">
                {value.title}
              </h3>
              <p data-text className="m-0 max-w-[400px] text-[17px] leading-8 text-[#556070]">
                {value.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}