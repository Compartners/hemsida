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
];

export default function ServicesFAQ() {
  return (
    <section
      aria-labelledby="services-faq-heading"
      className="relative isolate overflow-hidden bg-[var(--fog)] px-6 py-20 sm:py-28 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[var(--ai-teal)] opacity-[0.07] blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--ai-teal)]"
            />
          </div>

          <h2
            id="services-faq-heading"
            className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-[var(--midnight)] sm:text-4xl"
          >
            Rätt lösning börjar
            <br />
            <span className="text-[var(--signal-blue)]">
              med rätt frågor.
            </span>
          </h2>

          <p className="mt-6 max-w-sm text-base leading-7 text-[var(--muted)]">
            Kostnader, funktioner och flexibilitet. Här reder vi ut
            några vanliga funderingar inför valet av företagstelefoni.
          </p>
        </div>

        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-2xl border border-[var(--line)] bg-white transition-colors duration-200 open:border-[var(--signal-blue)]/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-2xl px-5 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--signal-blue)] sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-semibold leading-6 text-[var(--midnight)]">
                  {question}
                </h3>

                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--fog)] text-[var(--muted)] transition-colors duration-200 group-open:bg-[var(--signal-blue)] group-open:text-white"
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

              <div className="px-5 pb-6 sm:px-6">
                <p className="max-w-prose text-sm leading-7 text-[var(--muted)] sm:text-base">
                  {answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}