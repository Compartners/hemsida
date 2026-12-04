import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

export default function AboutHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap
          .timeline({ defaults: { ease: motion.ease } })
          .from("[data-title]", { yPercent: 110, duration: 0.9, stagger: 0.12 })
          .from("[data-fade]", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, 0.4);

        gsap.to("[data-content]", {
          yPercent: -12,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="flex min-h-[100svh] items-end overflow-hidden bg-[#111724] pb-14 pt-32 text-white">
      <div data-content className="mx-auto w-full max-w-[1320px] px-5 md:px-8">
        <h1 className="m-0 text-[clamp(42px,8.2vw,128px)] font-semibold leading-[0.98] tracking-[-0.065em]">
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-title className="block">Teknik blir enklare</span>
          </span>
          <span className="block overflow-hidden">
            <span data-title className="block pb-[0.12em] bg-gradient-to-r from-[#0B72FE] via-[#12B4F0] to-[#2CCEC2] bg-clip-text text-transparent">
              när någon tar ansvar.
            </span>
          </span>
        </h1>

        <div data-fade className="mt-12 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="m-0 max-w-[620px] text-[17px] leading-8 text-white/60 md:text-[19px]">
            Vi hjälper företag att få telefoni, smart teknik och support att
            fungera som en sammanhängande del av verksamheten, inte som ännu
            fler system att hantera.
          </p>

          <div className="flex flex-wrap items-center gap-7">
            <a href="#var-historia" className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black">
              Lär känna oss
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
            </a>
            <Link to="/tjanster" className="group inline-flex items-center gap-2 text-sm font-semibold text-white">
              Våra tjänster
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}