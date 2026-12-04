import { useRef } from "react";
import { gsap, useGSAP, NO_REDUCED_MOTION } from "@/lib/gsap";

const statement =
  "Vi tror inte att fler system automatiskt betyder en smartare verksamhet.";

export default function AboutStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        // Orden tänds i takt med scrollen
        gsap.from("[data-word]", {
          opacity: 0.12,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: true },
        });

        gsap.from("[data-fade]", {
          opacity: 0,
          y: 24,
          duration: 0.6,
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-details]", start: "top 85%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="var-historia" className="flex min-h-[100svh] items-center bg-white px-5 py-24 text-[#171C25] md:px-8">
      <div className="mx-auto w-full max-w-[1240px]">
        <h2 data-statement className="m-0 text-[clamp(40px,6.4vw,100px)] font-semibold leading-[1.02] tracking-[-0.06em]">
          {statement.split(" ").map((word, index) => (
            <span key={index}>
              <span data-word>{word}</span>{" "}
            </span>
          ))}
        </h2>

        <div data-details className="mt-16 grid gap-8 border-t border-[#171C25]/15 pt-8 md:grid-cols-3">
          <p data-fade className="m-0 text-[20px] font-medium leading-8 tracking-[-0.02em]">
            Oberoende rådgivning, personlig relation och teknik som ska fungera
            i vardagen.
          </p>
          <p data-fade className="m-0 text-[16px] leading-8 text-[#556070]">
            Vår roll är att förstå verksamheten först. Därefter kan vi hjälpa
            till att välja, koppla ihop och utveckla lösningar som faktiskt
            skapar värde.
          </p>
          <p data-fade className="m-0 text-[16px] leading-8 text-[#556070]">
            Det gäller oavsett om behovet handlar om företagstelefoni, AI,
            mobilitet eller att helt enkelt få bättre hjälp när något behöver
            förändras.
          </p>
        </div>
      </div>
    </section>
  );
}