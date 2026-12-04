import { useRef } from "react";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

const questions = [
  {
    question: "Vad påverkar priset på företagstelefoni?",
    answer:
      "Totalkostnaden beror bland annat på antal användare, surfmängd, växelfunktioner och eventuella integrationer. Kontrollera även startavgifter, hårdvara, support och prisjusteringar. När ni jämför offerter bör alla leverantörer räkna på samma behov och avtalsperiod.",
  },
  {
    question: "Behöver ett mindre företag en telefonväxel?",
    answer:
      "Det beror mer på hur ni hanterar samtal än på hur många ni är. En växel kan vara användbar om flera personer ska svara på samma nummer, om samtal behöver fördelas eller om ni vill styra samtal efter öppettider. Har ni få samtal och inget gemensamt svarsbehov kan en enklare lösning räcka.",
  },
  {
    question: "Vad är skillnaden mellan mobilabonnemang och mobilväxel?",
    answer:
      "Mobilabonnemanget ger användaren tillgång till mobilnätet för samtal, sms och surf. En mobilväxel samlar företagets samtalshantering och kan exempelvis ge gemensamma nummer, svarsgrupper, samtalsköer och hänvisningar. Vilka funktioner som ingår beror på vald lösning.",
  },
  {
    question: "Hur kontrollerar vi att täckningen fungerar för oss?",
    answer:
      "Utgå från de platser där medarbetarna faktiskt arbetar, exempelvis kontoret, kundernas lokaler och vanliga resvägar. Täckningskartor ger en första bild, men lokala förhållanden och byggnader kan påverka signalen. Fråga om möjlighet att testa täckningen innan ni tecknar ett längre avtal.",
  },
  {
    question: "Kan telefonin anpassas när vi blir fler medarbetare?",
    answer:
      "Många lösningar gör det möjligt att lägga till användare och funktioner. Kontrollera även vad som gäller om ni behöver minska antalet abonnemang eller licenser. Flexibiliteten beror på avtalet, och nya användare kan få egna bindningstider.",
  },
  {
    question: "Vad bör vi kontrollera när det gäller support?",
    answer:
      "Ta reda på vem ni kontaktar vid problem, vilka öppettider som gäller och vilken hjälp som ingår. Fråga också vem som ansvarar när ett problem berör både operatör, växel och integrationer. En tydlig ansvarsfördelning gör det enklare att få rätt hjälp.",
  },
  // GISSNING: de två sista frågorna är nya, stäm av svaren
  {
    question: "Vad bör en telefonpolicy innehålla?",
    answer:
      "Beskriv vem som får vilken telefon, hur privat användning hanteras, vad som gäller om telefonen går sönder eller försvinner och hur den lämnas tillbaka när någon slutar. Bestäm också vem som ansvarar för att listan över telefoner och abonnemang hålls aktuell.",
  },
  {
    question: "Vad behöver vi tänka på inför en ny hemsida?",
    answer:
      "Börja med vad besökaren ska kunna göra, till exempel förstå vad ni erbjuder och enkelt kontakta er. Fundera också på vem som tar fram texter och bilder, vem som äger domänen och hur ändringar ska hanteras efter lanseringen.",
  },
];

export default function ServicesFAQ() {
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
      aria-labelledby="services-faq-heading"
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
            id="services-faq-heading"
            data-faq-head
            className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-[var(--midnight)] sm:text-4xl"
          >
            Rätt lösning börjar
            <br />
            <span className="text-[var(--signal-blue)]">
              med rätt frågor.
            </span>
          </h2>

          <p data-faq-head className="mt-6 max-w-sm text-base leading-7 text-[var(--muted)]">
            Kostnader, funktioner och flexibilitet. Här reder vi ut några
            vanliga funderingar om telefoni, telefonpolicy och hemsidor.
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