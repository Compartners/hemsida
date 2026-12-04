import { Fragment, useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ContactSection from "@/components/contact/ContactSection";
import Seo from "@/components/SEO";
import ServicesFAQ from "../components/ServicesFAQ";

type Service = {
  id: ServiceKind;
  label: string;
  title: string;
  text: string;
  points: string[];
  dark?: boolean;
};

const services: Service[] = [
  {
    id: "telefoni",
    label: "Växel & telefoni",
    title: "Växel och telefoni, oavsett operatör.",
    text: "Vi använder flera olika växelplattformar och väljer den som passar er, inte den vi råkar sälja. Operatören väljer vi tillsammans utifrån hur ni arbetar.",
    points: [
      "Mobila växlar",
      "Flera växelplattformar, vi väljer den som passar",
      "Företagsabonnemang oavsett operatör",
      "En kontakt genom hela processen",
    ],
  },
  {
    // GISSNING: kontrollera texten och punkterna mot vad ni levererar
    id: "telefonpark",
    label: "Telefonpark & policy",
    title: "Ordning på företagets telefoner.",
    text: "Överblick över telefoner och abonnemang, och tydliga regler för hur de används, byts ut och återlämnas.",
    points: [
      "Överblick över telefoner och abonnemang",
      "Telefonpolicy anpassad efter er",
      "Plan för byten och nyanställningar",
      "Rutiner för återlämning",
    ],
    dark: true,
  },
  {
    // GISSNING: kontrollera texten och punkterna mot vad ni levererar
    id: "transkribering",
    label: "Transkribering",
    title: "Samtal som blir text.",
    text: "Slipp anteckna under samtalen. Vi skriver ut det som sagts, så att ni kan söka, dela och följa upp.",
    points: [
      "Samtal skrivs ut automatiskt",
      "Sökbart i efterhand",
      "Sammanfattning av det som sagts",
      "Tydligare nästa steg efter samtalet",
    ],
  },
  {
    id: "korjournal",
    label: "Körjournaler",
    title: "Körjournal utan pappersarbete.",
    text: "En elektronisk körjournal sköter rapporteringen åt er. Inga försvunna dokument, inget krångel.",
    points: [
      "Elektronisk körjournal",
      "Rapportering som sköter sig själv",
      "Slut på pappersblad och försvunna dokument",
      "Personlig kontakt vid frågor",
    ],
    dark: true,
  },
  {
    // GISSNING: kontrollera texten och punkterna mot vad ni levererar
    id: "hemsidor",
    label: "Hemsidor",
    title: "Hemsidor som är lätta att använda.",
    text: "Vi bygger hemsidor som är tydliga, snabba och fungerar lika bra i mobilen som på datorn.",
    points: [
      "Design utifrån er verksamhet",
      "Anpassad för mobil och dator",
      "Tydliga vägar till kontakt",
      "Hjälp med ändringar efter lansering",
    ],
  },
  {
    id: "support",
    label: "Support",
    title: "Bara ett samtal bort.",
    text: "När något ska ändras eller inte fungerar ska ni inte börja om. Er kontaktperson känner redan lösningen och verksamheten.",
    points: [
      "Personlig kontakt",
      "Hjälp vid förändringar och frågor",
      "Löpande förvaltning",
      "Support som känner er lösning",
    ],
    dark: true,
  },
];

const drawLine = { scaleX: 0, transformOrigin: "left center", duration: 0.6 };

function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        gsap
          .timeline({ defaults: { ease: motion.ease } })
          .from("[data-hero]", { opacity: 0, y: 40, duration: 0.7, stagger: 0.12 })
          .from("[data-line]", { ...drawLine, stagger: 0.06 }, 0.3)
          .from("[data-link]", { opacity: 0, y: 12, duration: 0.4, stagger: 0.06 }, 0.4);

        // Rubriken glider isär när man börjar scrolla
        const scroll = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-drift='left']", { xPercent: -8, ease: "none", scrollTrigger: scroll });
        gsap.to("[data-drift='right']", { xPercent: 8, ease: "none", scrollTrigger: scroll });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#111724] pb-10 pt-32 text-white">
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 md:px-8">
        <h1 className="m-0 text-[clamp(46px,9.5vw,148px)] font-semibold leading-[0.94] tracking-[-0.065em]">
          <span data-drift="left" className="block">
            <span data-hero className="block">Flera tjänster.</span>
          </span>
          <span data-drift="right" className="block text-right">
            <span data-hero className="inline-block bg-gradient-to-r from-[#0B72FE] via-[#12B4F0] to-[#2CCEC2] bg-clip-text pr-[0.06em] text-transparent">
              En kontakt.
            </span>
          </span>
        </h1>

        <div data-hero className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="m-0 max-w-[440px] text-[17px] leading-8 text-white/60">
            Oberoende av operatör, med en fast kontaktperson som känner er verksamhet.
          </p>
          <a href="#kontakt" className="group inline-flex min-h-[52px] w-fit items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black">
            Prata med en företagsrådgivare
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Tjänsterna är både översikt och navigering */}
      <nav aria-label="Tjänster" className="mx-auto mt-12 w-full max-w-[1320px] px-5 md:px-8">
        <ul className="m-0 grid list-none grid-cols-2 gap-x-6 p-0 lg:grid-cols-6">
          {services.map((service, index) => (
            <li key={service.id} className="relative">
              <span aria-hidden="true" data-line className="absolute inset-x-0 top-0 h-px bg-white/20" />
              <a data-link href={`#${service.id}`} className="block py-4 text-[15px] font-medium hover:text-[#2CCEC2]">
                <span className="mb-1 block text-xs tabular-nums text-white/40">0{index + 1}</span>
                {service.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

function ServiceSection({ service, index }: { service: Service; index: number }) {
  const anchor = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const { id, title, text, points, dark = false } = service;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        const q = gsap.utils.selector(panel);
        const shapes = q<SVGElement>("[data-art] :is(path, rect, circle)");
        shapes.forEach((shape) => shape.setAttribute("pathLength", "1"));

        // Allt följer scrollen. Triggern är ankaret, eftersom panelen själv är sticky.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: anchor.current, start: "top 80%", end: "top 5%", scrub: 0.4 },
          })
          .from(q("[data-head]"), { opacity: 0, y: 60, duration: 0.4, stagger: 0.1 }, 0)
          .fromTo(
            shapes,
            { strokeDasharray: "1 1", strokeDashoffset: 1, fillOpacity: 0 },
            { strokeDashoffset: 0, duration: 0.6, stagger: { amount: 0.35 } },
            0.1,
          )
          .to(shapes, { fillOpacity: 1, duration: 0.2 }, 0.8)
          .from(q("[data-line]"), { ...drawLine, duration: 0.3, stagger: 0.07 }, 0.45)
          .from(q("[data-point]"), { opacity: 0, y: 16, duration: 0.2, stagger: 0.07 }, 0.55);
      });

      return () => mm.revert();
    },
    { scope: panel },
  );

  const line = dark ? "bg-white/15" : "bg-[#171C25]/15";
  const muted = dark ? "text-white/60" : "text-[#556070]";

  return (
    <Fragment>
      {/* Länkarna pekar hit. En sticky panel går inte att scrolla tillbaka till. */}
      <div ref={anchor} id={id} aria-hidden="true" />

      {/* Panelerna staplas bara när skärmen är hög nog för innehållet */}
      <section
        ref={panel}
        aria-labelledby={`${id}-title`}
        className="flex min-h-[100svh] bg-white p-3 md:p-5 [@media(min-width:1024px)_and_(min-height:760px)]:sticky [@media(min-width:1024px)_and_(min-height:760px)]:top-0 [@media(min-width:1024px)_and_(min-height:760px)]:h-[100svh]"
      >
        <div className={`flex flex-1 flex-col overflow-hidden rounded-lg px-5 py-12 md:px-10 lg:py-14 ${dark ? "bg-[#111724] text-white" : "bg-gray-100 text-[#171C25]"}`}>
          <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col">
            <div className={`flex justify-between text-sm tabular-nums ${muted}`}>
              <span>{service.label}</span>
              <span>0{index + 1} / 0{services.length}</span>
            </div>

            <div className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <h2 id={`${id}-title`} data-head className="m-0 text-balance text-[clamp(40px,6vw,96px)] font-semibold leading-[0.96] tracking-[-0.062em]">
                  {title}
                </h2>
                <p data-head className={`mb-0 mt-7 max-w-[540px] text-[16px] leading-8 md:text-[18px] ${muted}`}>
                  {text}
                </p>
              </div>
              <div data-art className="min-w-0">
                <ServiceIllustration kind={id} dark={dark} />
              </div>
            </div>

            <ul className="m-0 grid list-none gap-x-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {points.map((point) => (
                <li key={point} className="relative py-4">
                  <span aria-hidden="true" data-line className={`absolute inset-x-0 top-0 h-px ${line}`} />
                  <span data-point className="block text-[16px] font-medium leading-6">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Fragment>
  );
}

export default function Tjanster() {
  return (
    <>
      <style>{illustrationStyles}</style>
      <Navbar />

      <Seo
        title="Telefoni, transkribering, körjournaler & hemsidor | Compartners"
        description="Företagstelefoni oavsett operatör, telefonpark och telefonpolicy, transkribering, körjournaler, hemsidor och personlig support från Compartners."
        canonical="https://compartners.se/tjanster"
      />

      <main>
        <Hero />
        {/* Egen wrapper så att stapeln släpper innan FAQ */}
        <div>
          {services.map((service, index) => (
            <ServiceSection key={service.id} service={service} index={index} />
          ))}
        </div>
        <ServicesFAQ />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

// Stilar för illustrationerna. Rörelsen styrs av scrollen i ServiceSection.
const illustrationStyles = `
.cp-illustration{--cp-paper:#fff;--cp-ink:#33445a;--cp-line:#cedae4;--cp-blue:#0b72fe;--cp-teal:#19bbae;display:grid;place-items:center}
.cp-illustration--dark{--cp-paper:#142131;--cp-ink:#cedce9;--cp-line:#34495e;--cp-blue:#55a3ff;--cp-teal:#2ccec2}
.cp-illustration svg{display:block;width:100%;max-width:640px;max-height:46svh;height:auto;overflow:visible;stroke-width:1.5;stroke-linecap:butt;stroke-linejoin:round}
.cp-illustration .cp-halo{display:none}
.cp-illustration .cp-paper{fill:var(--cp-paper);stroke:var(--cp-ink)}
.cp-illustration .cp-ink{stroke:var(--cp-ink)}
.cp-illustration .cp-structure,.cp-illustration .cp-paper.cp-structure,.cp-illustration .cp-route-base{stroke:var(--cp-line)}
.cp-illustration .cp-accent,.cp-illustration .cp-paper.cp-accent,.cp-illustration .cp-route{stroke:var(--cp-blue)}
.cp-illustration .cp-flow,.cp-illustration .cp-check{stroke:var(--cp-teal)}
.cp-illustration .cp-badge{fill:var(--cp-paper);stroke:var(--cp-teal)}
.cp-illustration .cp-signal,.cp-illustration .cp-dots{fill:var(--cp-teal)}
.cp-illustration .cp-map{opacity:.55}
`;

export type ServiceKind = "telefoni" | "telefonpark" | "transkribering" | "korjournal" | "hemsidor" | "support";
type Props = { kind: ServiceKind; dark?: boolean; className?: string };

/** Decorative illustrations: service meaning is provided by the adjacent heading. */
export function ServiceIllustration({ kind, dark = false, className = "" }: Props) {
  return (
    <div aria-hidden="true" className={`cp-illustration ${dark ? "cp-illustration--dark" : ""} ${className}`}>
      {artwork[kind]}
    </div>
  );
}

const artwork: Record<ServiceKind, ReactNode> = {
  telefoni: (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle className="cp-halo" cx="210" cy="150" r="96"/>
  <g className="cp-structure"><path d="M108 150H170M250 150H278Q290 150 290 138V86H316M250 150H316M250 150H278Q290 150 290 162V214H316"/></g>
  <path className="cp-flow" pathLength={1} d="M108 150H170M250 150H278Q290 150 290 138V86H316"/>
  <rect className="cp-paper" x="62" y="120" width="46" height="60" rx="12"/>
  <g className="cp-ink"><path d="M78 132H92M80 168H90"/><path d="M171 129Q171 116 184 116H236Q249 116 249 129V171Q249 184 236 184H184Q171 184 171 171Z"/></g>
  <g className="cp-accent cp-handset"><path d="M196 133L202 131L209 143L204 147Q209 156 216 159L220 154L232 160L230 167Q214 175 199 154Q192 143 196 133Z"/></g>
  <g className="cp-destination"><circle className="cp-paper" cx="330" cy="86" r="19"/><g className="cp-accent"><circle cx="330" cy="82" r="5"/><path d="M321 95Q321 88 330 88Q339 88 339 95"/></g></g>
  <g className="cp-structure"><circle cx="330" cy="150" r="19"/><circle cx="330" cy="146" r="5"/><path d="M321 159Q321 152 330 152Q339 152 339 159"/><circle cx="330" cy="214" r="19"/><circle cx="330" cy="210" r="5"/><path d="M321 223Q321 216 330 216Q339 216 339 223"/></g>
  <circle className="cp-signal" cx="108" cy="150" r="3"/>
</svg>
  ),
  telefonpark: (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle className="cp-halo" cx="210" cy="150" r="96"/>
  <path className="cp-structure" d="M72 236H348"/>
  <g className="cp-structure"><rect className="cp-paper cp-structure" x="92" y="108" width="68" height="114" rx="15"/><rect className="cp-paper cp-structure" x="260" y="108" width="68" height="114" rx="15"/><path d="M116 120H136M284 120H304"/></g>
  <rect className="cp-paper" x="160" y="68" width="100" height="164" rx="20"/>
  <path className="cp-ink" d="M196 83H224"/>
  <path className="cp-accent" d="M210 112L240 123V148Q240 177 210 190Q180 177 180 148V123Z"/>
  <path className="cp-check" d="M197 149L206 158L224 140"/>
</svg>
  ),
  hemsidor: (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle className="cp-halo" cx="210" cy="150" r="96"/>
  <rect className="cp-paper" x="82" y="64" width="256" height="172" rx="18"/>
  <path className="cp-structure" d="M82 98H338"/>
  <g className="cp-dots"><circle cx="102" cy="81" r="3"/><circle cx="115" cy="81" r="3"/><circle cx="128" cy="81" r="3"/></g>
  <g className="cp-text-lines cp-ink"><path d="M108 128H190"/><path d="M108 144H170"/><path d="M108 168H182"/><path d="M108 181H158"/></g>
  <rect className="cp-accent" x="108" y="199" width="52" height="19" rx="9.5"/>
  <rect className="cp-structure" x="220" y="122" width="92" height="90" rx="12"/>
  <g className="cp-destination"><path className="cp-paper cp-accent" d="M278 188L326 206L305 214L295 235Z"/></g>
</svg>
  ),
  transkribering: (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle className="cp-halo" cx="210" cy="150" r="96"/>
  <path className="cp-structure" d="M72 150H179M202 150H231"/>
  <g className="cp-wave cp-accent"><path d="M89 140V160"/><path d="M102 129V171"/><path d="M115 111V189"/><path d="M128 125V175"/><path d="M141 136V164"/><path d="M154 119V181"/><path d="M167 138V162"/></g>
  <g className="cp-ink"><path d="M194 144L200 150L194 156"/></g>
  <path className="cp-paper" d="M246 86H300L326 112V207Q326 216 317 216H246Q237 216 237 207V95Q237 86 246 86Z"/>
  <path className="cp-structure" d="M300 86V106Q300 112 306 112H326"/>
  <g className="cp-text-lines cp-ink"><path d="M254 133H293"/><path d="M254 148H308"/><path d="M254 163H302"/><path d="M254 178H283"/></g>
  <g className="cp-confirm"><circle className="cp-badge" cx="318" cy="205" r="17"/><path className="cp-check" d="M311 205L316 210L325 200"/></g>
</svg>
  ),
  korjournal: (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle className="cp-halo" cx="210" cy="150" r="96"/>
  <g className="cp-map cp-structure"><path d="M62 101H146M192 101H360M62 202H121M172 202H360M112 66V122M112 165V234M300 66V126M300 176V234"/></g>
  <path className="cp-route-base" d="M91 173H150Q166 173 166 157V132Q166 116 182 116H247Q264 116 264 132V166Q264 182 280 182H329"/>
  <path className="cp-route" pathLength={1} d="M91 173H150Q166 173 166 157V132Q166 116 182 116H247Q264 116 264 132V166Q264 182 280 182H329"/>
  <circle className="cp-paper" cx="91" cy="173" r="7"/>
  <g className="cp-pin cp-accent"><path className="cp-paper" d="M329 181S345 166 345 155A16 16 0 0 0 313 155C313 166 329 181 329 181Z"/><circle cx="329" cy="155" r="5"/></g>
  <g className="cp-car"><rect className="cp-paper" x="188" y="94" width="48" height="43" rx="12"/><g className="cp-ink"><path d="M198 117L201 108H223L226 117V127H198V117ZM199 117H225M202 127V130M222 127V130"/><path d="M203 122H206M218 122H221"/></g></g>
  <g className="cp-confirm"><rect className="cp-paper" x="171" y="210" width="78" height="28" rx="14"/><path className="cp-check" d="M186 224L190 228L197 220"/><path className="cp-structure" d="M208 224H233"/></g>
</svg>
  ),
  support: (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle className="cp-halo" cx="210" cy="150" r="96"/>
  <g className="cp-headset cp-ink"><path d="M151 152V135A53 53 0 0 1 257 135V152"/><path d="M159 122A46 46 0 0 1 249 122"/><rect className="cp-paper" x="139" y="143" width="25" height="44" rx="11"/><rect className="cp-paper" x="244" y="143" width="25" height="44" rx="11"/><path d="M257 187V195Q257 210 241 210H218"/><rect className="cp-paper" x="201" y="204" width="23" height="12" rx="6"/></g>
  <path className="cp-accent" d="M151 156V174M257 156V174"/>
  <g className="cp-reply"><path className="cp-paper" d="M267 94H315Q325 94 325 104V131Q325 141 315 141H289L277 152V141H267Q257 141 257 131V104Q257 94 267 94Z"/><g className="cp-dots"><circle cx="278" cy="118" r="2.5"/><circle cx="291" cy="118" r="2.5"/><circle cx="304" cy="118" r="2.5"/></g></g>
  <g className="cp-confirm"><circle className="cp-badge" cx="204" cy="153" r="19"/><path className="cp-check" d="M196 153L202 159L213 147"/></g>
</svg>
  ),
};