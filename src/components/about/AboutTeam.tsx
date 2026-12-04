import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

import hovdingen from "../../assets/om-oss-bild.jpg";

const contacts = [
  { label: "Ring oss", value: "010-210 27 00", href: "tel:0102102700" },
  { label: "Mejla oss", value: "info@compartners.se", href: "mailto:info@compartners.se" },
];

export default function AboutTeam() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap.fromTo(
          "[data-photo]",
          { clipPath: "inset(14% 14% 14% 14%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 10%", scrub: 0.4 },
          },
        );

        gsap
          .timeline({
            defaults: { ease: motion.ease },
            scrollTrigger: { trigger: root.current, start: "top 55%", once: true },
          })
          .from("[data-fade]", { autoAlpha: 0, y: 24, duration: 0.6, stagger: 0.1 })
          .from("[data-line]", { scaleX: 0, transformOrigin: "left center", duration: 0.6, stagger: 0.1 }, 0.3);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="flex min-h-[100svh] bg-white p-5 text-[#171C25]">
      <div className="grid flex-1 overflow-hidden rounded-lg bg-gray-100 lg:grid-cols-2">
        <figure data-photo className="m-0 flex min-h-[420px] flex-col bg-[#E8EDF0]">
          <div className="relative flex-1">
            <img src={hovdingen} alt="Hovdingen" className="absolute inset-0 h-full w-full object-contain" />
          </div>
          <figcaption className="px-6 py-5 text-sm font-medium">
            Personliga relationer börjar med riktiga människor.
          </figcaption>
        </figure>

        <div className="flex flex-col justify-center px-6 py-14 md:px-12 lg:px-16">
          <h2 data-fade className="m-0 text-balance text-[clamp(38px,4.4vw,66px)] font-semibold leading-[1.02] tracking-[-0.055em]">
            Teknik är en del av jobbet. <span className="text-[#6B7788]">Relationer är resten.</span>
          </h2>

          <p data-fade className="mb-0 mt-6 max-w-[520px] text-[16px] leading-8 text-[#556070]">
            Vi vill att det ska vara tydligt vem du pratar med och enkelt att få
            hjälp. Därför bygger vi relationer som fortsätter långt efter att en
            lösning har installerats.
          </p>

          <div className="mt-12">
            {contacts.map((contact) => (
              <div key={contact.href} className="relative">
                <span aria-hidden="true" data-line className="absolute inset-x-0 top-0 h-px bg-[#171C25]/15" />
                <a data-fade href={contact.href} className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="block text-sm text-[#556070]">{contact.label}</span>
                    <span className="block break-all text-[clamp(20px,2.4vw,32px)] font-semibold tracking-[-0.035em] group-hover:text-[#0B72FE]">
                      {contact.value}
                    </span>
                  </span>
                  <ArrowRight size={22} strokeWidth={1.6} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}