import { useRef } from "react";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

const questions = [
  {
    question: "Vad hjälper Compartners företag med?",
    answer:
      "Vi hjälper företag med företagstelefoni, mobilitet, växellösningar och AI samt personlig support. Tillsammans går vi igenom era behov och hittar en lösning som passar hur ni arbetar.",
  },
  {
    question: "Vi ska välja företagstelefoni – var börjar vi?",
    answer:
      "Börja med att kartlägga era nuvarande kostnader, bindningstider och antal användare. Fundera sedan på vad som fungerar bra och vad ni saknar. Behöver ni exempelvis samtalsköer, växel i mobilen eller stöd för arbete på olika platser? Vi hjälper er att gå igenom behoven och jämföra lämpliga alternativ.",
  },
  {
    question: "Behöver vårt företag finnas i Eskilstuna?",
    answer:
      "Vi har vår bas i Eskilstuna. Om ert företag finns på en annan ort är ni välkomna att kontakta oss, så går vi igenom hur vi kan hjälpa er och hur rådgivning, installation och support kan ordnas för just er verksamhet.",
  },
  {
    question: "Kan vi behålla våra telefonnummer när vi byter?",
    answer:
      "I de flesta fall går det att flytta med befintliga telefonnummer. Innan ett byte behöver vi kontrollera vem som står på numren samt vilka avtalsvillkor och bindningstider som gäller. Vi hjälper er att reda ut förutsättningarna och planera nummerflytten.",
  },
  {
    question: "Kan vi byta telefoni om vi har bindningstid kvar?",
    answer:
      "Det beror på ert nuvarande avtal. Ett byte kan innebära att kostnader finns kvar hos den tidigare leverantören. Börja därför med att kontrollera bindningstid, uppsägningstid och eventuella avslutsavgifter. Vi hjälper er att se över alternativen innan ni fattar ett beslut.",
  },
  {
    question: "Hur kommer vi igång med ComPartners?",
    answer:
      "Kontakta oss och berätta kort om ert företag och vad ni vill förbättra. Vi går tillsammans igenom er nuvarande lösning, era behov och möjliga nästa steg. Har ni ett befintligt avtal eller en faktura tillgänglig kan det underlätta genomgången.",
  },
];

export default function FAQ() {
  const root = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap
          .timeline({
            defaults: { ease: motion.ease },
            scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
          })
          .from("[data-faq-head]", { autoAlpha: 0, y: 24, duration: 0.6, stagger: 0.1 })
          .from("[data-faq-line]", { scaleX: 0, transformOrigin: "left center", duration: 0.6, stagger: 0.08 }, 0.2)
          // Bara opacity och förflyttning, så frågorna går att nå med tangentbordet direkt
          .from("[data-faq-question]", { opacity: 0, y: 16, duration: 0.5, stagger: 0.08 }, 0.3);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  // Svaret fälls ut mjukt när en fråga öppnas
  const handleToggle = contextSafe((details: HTMLDetailsElement) => {
    if (!details.open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      details.querySelector("[data-faq-answer]"),
      { height: 0, opacity: 0 },
      { height: "auto", opacity: 1, duration: 0.4, ease: motion.ease, overwrite: true },
    );
  });

  return (
    <section
      ref={root}
      aria-labelledby="faq-heading"
      className="relative isolate overflow-clip flex min-h-[100svh] items-center bg-[var(--fog)] px-6 py-20 sm:py-28 lg:px-8"
    >
      {/* Diskret färg i bakgrunden */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[var(--ai-teal)] opacity-[0.07] blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="faq-heading"
            data-faq-head
            className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-[var(--midnight)] sm:text-4xl"
          >
            Lite mer klarhet.
            <br />
            <span className="text-[var(--signal-blue)]">
              Inför nästa steg.
            </span>
          </h2>

          <p data-faq-head className="mt-6 max-w-sm text-base leading-7 text-[var(--muted)]">
            Funderar ni på att byta telefoni eller se över er nuvarande
            lösning? Här svarar vi på några vanliga frågor.
          </p>
        </div>

        <div>
          {/* Linjen ligger utanför <details>, annars göms den när frågan är stängd */}
          {questions.map(({ question, answer }) => (
            <div key={question} className="relative">
              <span aria-hidden="true" data-faq-line className="absolute inset-x-0 top-0 h-px bg-[var(--line)]" />
              <details className="group" onToggle={(event) => handleToggle(event.currentTarget)}>
              <summary data-faq-question className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--signal-blue)] [&::-webkit-details-marker]:hidden">
                <h3 className="m-0 text-lg font-semibold leading-6 text-[var(--midnight)]">
                  {question}
                </h3>

                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center text-[var(--muted)] transition-colors duration-200 group-open:text-[var(--signal-blue)]"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M4 10h12"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 4v12"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      className="origin-center transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none"
                    />
                  </svg>
                </span>
              </summary>

              <div data-faq-answer className="overflow-hidden">
                <p className="m-0 max-w-prose pb-6 text-sm leading-7 text-[var(--muted)] sm:text-base">
                  {answer}
                </p>
              </div>
              </details>
            </div>
          ))}
          <span aria-hidden="true" data-faq-line className="block h-px bg-[var(--line)]" />
        </div>
      </div>
    </section>
  );
}