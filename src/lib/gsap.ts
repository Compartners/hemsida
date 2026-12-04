import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Registreras en gång så att alla komponenter delar samma instans.
gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Rörelsetider enligt profilen: interaktioner 150–250 ms, intoning 400–700 ms. */
export const motion = {
  interaction: 0.2,
  fade: 0.55,
  ease: "power3.out",
} as const;

export const NO_REDUCED_MOTION = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };

// Webbtypsnitt ändrar textens höjd när de laddats: räkna om scroll-positionerna.
if (typeof document !== "undefined" && document.fonts) {
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}