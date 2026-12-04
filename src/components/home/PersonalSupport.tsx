import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

import teamPhoto from "@/assets/team.jpg";

const points = [
  "Personlig kontakt",
  "Svar samma dag", // behåll bara om det är sant
  "Löpande förvaltning",
];

const PersonalSupport = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap
          .timeline({
            defaults: { ease: motion.ease },
            scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
          })
          .from("[data-photo]", { clipPath: "inset(0% 100% 0% 0%)", duration: 1, ease: "power2.inOut" })
          .from("[data-fade]", { autoAlpha: 0, y: 20, duration: 0.5, stagger: 0.1 }, 0.25)
          .from("[data-line]", { scaleX: 0, transformOrigin: "left center", duration: 0.5, stagger: 0.1 }, 0.55);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="support-title" className="flex min-h-[100svh] bg-white p-5 text-[#171C25]">
      <div className="grid flex-1 overflow-hidden rounded-lg bg-gray-100 lg:grid-cols-2">
        {/* Bilden går kant i kant */}
        <div data-photo className="relative min-h-[320px] md:min-h-[440px]">
          <img src={teamPhoto} alt="Compartners team" className="absolute inset-0 h-full w-full object-cover" />
        </div>

        <div className="flex flex-col justify-center px-6 py-14 md:px-12 lg:px-16">
          <h2
            id="support-title"
            data-fade
            className="m-0 text-balance text-[clamp(38px,4.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.055em]"
          >
            En partner som faktiskt <span className="text-[#6B7788]">svarar när ni ringer.</span>
          </h2>

          <p data-fade className="mb-0 mt-6 max-w-[500px] text-[16px] leading-8 text-[#556070]">
            Bra teknik hjälper inte om supporten försvinner när något går fel.
            Ni får en kontakt som redan känner er verksamhet.
          </p>

          <ul className="m-0 mt-10 max-w-[500px] list-none p-0">
            {points.map((point) => (
              <li key={point} className="relative py-4">
                <span aria-hidden="true" data-line className="absolute inset-x-0 top-0 h-px bg-[#171C25]/15" />
                <span data-fade className="block text-[20px] font-medium tracking-[-0.02em]">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <a data-fade href="#kontakt" className="group mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0B72FE]">
            Prata med oss
            <ArrowRight size={17} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PersonalSupport;