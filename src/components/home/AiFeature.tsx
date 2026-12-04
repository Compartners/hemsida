import { useRef } from "react";
import { gsap, useGSAP, NO_REDUCED_MOTION } from "@/lib/gsap";

const steps = [
  { title: "Abonnemanget", text: "Beställt och aktiverat före första dagen." },
  { title: "Telefonen", text: "Vald enligt er telefonpolicy och redo att använda." },
  { title: "Växeln", text: "Anknytning och svarsgrupper är på plats." },
  { title: "Supporten", text: "Vet inte den nya vem man ringer? Oss." },
];

export default function NewEmployee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 35%", scrub: 0.4 },
          })
          .from("[data-title]", { yPercent: 110, duration: 1, stagger: 0.3 });

        // Varje steg får sin linje och tänds i tur och ordning
        const wide = () => window.innerWidth >= 768;

        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: step,
                start: () => `top ${98 - (wide() ? i * 6 : 0)}%`,
                end: () => `+=${window.innerHeight * (wide() ? 0.1 : 0.22)}`,
                invalidateOnRefresh: true,
                scrub: 0.4,
              },
            })
            .from(step.querySelector("[data-line]"), { scaleX: 0, transformOrigin: "left center" })
            .from(step.querySelector("[data-text]"), { opacity: 0.15, y: 14 }, 0.2);
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="new-employee-title" className="flex min-h-[100svh] bg-white p-5 text-white">
      <div className="flex flex-1 flex-col justify-between gap-16 rounded-lg bg-[#111724] px-5 py-16 md:px-12 md:py-20">
        <div>
          <h2
            id="new-employee-title"
            className="m-0 text-[clamp(36px,6.4vw,96px)] font-semibold leading-[1.02] tracking-[-0.055em]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-title className="block">En ny börjar på måndag.</span>
            </span>
            <span className="block overflow-hidden">
              <span data-title className="block bg-gradient-to-r from-[#0B72FE] via-[#12B4F0] to-[#2CCEC2] bg-clip-text pb-[0.12em] text-transparent">
                Vi ordnar telefonin.
              </span>
            </span>
          </h2>
          <p className="mb-0 mt-6 max-w-[520px] text-[17px] leading-8 text-white/60">
            Ni berättar vem som börjar och när. Vi ser till att det praktiska är klart.
          </p>
        </div>

        <ol className="m-0 grid list-none gap-x-8 p-0 md:grid-cols-4">
          {steps.map(({ title, text }) => (
            <li key={title} data-step className="relative">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/10" />
              <span aria-hidden="true" data-line className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0B72FE] to-[#2CCEC2]" />
              <div data-text className="py-8">
                <h3 className="m-0 text-[clamp(22px,2.2vw,32px)] font-semibold tracking-[-0.035em]">{title}</h3>
                <p className="mb-0 mt-3 max-w-[280px] text-[15px] leading-7 text-white/60">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}