import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle } from "lucide-react";
import { gsap, useGSAP, motion, NO_REDUCED_MOTION } from "@/lib/gsap";

type ContactFormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

const contacts = [
  { label: "Ring oss", value: "010-210 27 00", href: "tel:0102102700" },
  { label: "Mejla oss", value: "info@compartners.se", href: "mailto:info@compartners.se" },
  { label: "Support", value: "support@compartners.se", href: "mailto:support@compartners.se" },
];

const initialForm: ContactFormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        // Rubrikraderna och kontaktlinjerna följer scrollen
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 25%", scrub: 0.4 },
          })
          .from("[data-title]", { yPercent: 110, stagger: 0.2 })
          .from("[data-line]", { scaleX: 0, transformOrigin: "left center", stagger: 0.15 }, 0.2);

        // Resten tonas in en gång. Bara opacity, så fälten går att nå direkt.
        gsap.from("[data-fade]", {
          opacity: 0,
          y: 18,
          duration: 0.5,
          ease: motion.ease,
          stagger: 0.07,
          scrollTrigger: { trigger: root.current, start: "top 60%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const updateField = (
    field: keyof ContactFormData,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSubmitting(true);
    setHasError(false);

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Kunde inte skicka formuläret");
      }

      setIsSubmitted(true);
      setForm(initialForm);
    } catch (error) {
      console.error("Contact form error:", error);
      setHasError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={root}
      id="kontakt"
      aria-labelledby="contact-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#050607] py-24 text-white"
    >
      <div className="relative mx-auto grid w-full max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-16 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
        {/* Left */}
        <div>
          <h2 id="contact-title" className="m-0 text-[clamp(36px,9vw,64px)] font-semibold leading-[1.02] tracking-[-0.058em] lg:text-[clamp(40px,4.2vw,62px)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-title className="block">Börja med behovet.</span>
            </span>
            <span className="block overflow-hidden">
              <span data-title className="block bg-gradient-to-r from-[#0B72FE] via-[#12B4F0] to-[#2CCEC2] bg-clip-text pb-[0.12em] text-transparent">
                Inte produkten.
              </span>
            </span>
          </h2>

          <p data-fade className="mb-0 mt-6 max-w-[500px] text-[16px] leading-8 text-white/60">
            Berätta kort hur ni arbetar idag och vad ni vill förbättra. Vi
            återkommer och hjälper er reda ut vad nästa steg faktiskt behöver
            vara.
          </p>

          <div className="mt-12">
            {contacts.map((contact) => (
              <div key={contact.href} className="relative">
                <span aria-hidden="true" data-line className="absolute inset-x-0 top-0 h-px bg-white/15" />
                <a data-fade href={contact.href} className="group flex items-center justify-between gap-4 py-5">
                  <span className="min-w-0">
                    <span className="block text-sm text-white/50">{contact.label}</span>
                    <span className="block break-all text-[clamp(19px,2.1vw,28px)] font-medium tracking-[-0.03em] transition-colors group-hover:text-[#2CCEC2]">
                      {contact.value}
                    </span>
                  </span>
                  <ArrowUpRight size={22} strokeWidth={1.5} className="shrink-0 text-[#2CCEC2] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="min-w-0 self-center">
          {isSubmitted ? (
            <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
              <CheckCircle size={44} strokeWidth={1.4} className="text-[#2CCEC2]" />

              <h3 className="mt-6 text-[30px] font-semibold tracking-[-0.04em]">
                Tack!
              </h3>

              <p className="mt-3 max-w-[390px] leading-7 text-white/50">
                Vi har tagit emot ert meddelande och återkommer så snart
                vi kan.
              </p>

              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-7 text-sm font-semibold text-white"
              >
                Skicka ett nytt meddelande
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-7"
            >
              <div className="grid gap-7 sm:grid-cols-2">
                <Field label="Namn *">
                  <input
                    required
                    value={form.name}
                    onChange={(e) =>
                      updateField("name", e.target.value)
                    }
                    placeholder="Ditt namn"
                    className={inputClasses}
                  />
                </Field>

                <Field label="Företag">
                  <input
                    value={form.company}
                    onChange={(e) =>
                      updateField("company", e.target.value)
                    }
                    placeholder="Företagsnamn"
                    className={inputClasses}
                  />
                </Field>
              </div>

              <div className="grid gap-7 sm:grid-cols-2">
                <Field label="E-post *">
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      updateField("email", e.target.value)
                    }
                    placeholder="namn@foretag.se"
                    className={inputClasses}
                  />
                </Field>

                <Field label="Telefon">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      updateField("phone", e.target.value)
                    }
                    placeholder="070-000 00 00"
                    className={inputClasses}
                  />
                </Field>
              </div>

              <Field label="Vad vill ni ha hjälp med? *">
                <textarea
                  required
                  value={form.message}
                  onChange={(e) =>
                    updateField("message", e.target.value)
                  }
                  placeholder="Berätta kort om nuläget eller vad ni vill förbättra..."
                  rows={5}
                  className={`${inputClasses} !h-auto min-h-[130px] resize-none py-3`}
                />
              </Field>

              {hasError && (
                <p role="alert" className="m-0 text-sm leading-6 text-red-300">
                  Meddelandet kunde inte skickas. Försök igen, eller ring oss på 010-210 27 00.
                </p>
              )}

              <button
                data-fade
                type="submit"
                disabled={isSubmitting}
                className="
                  group mt-1 flex min-h-[52px] items-center
                  justify-center gap-2 rounded-full
                  bg-white
                  px-6 text-sm font-semibold text-black
                  transition-colors
                  hover:bg-[#DDF5F2]
                  disabled:cursor-not-allowed disabled:opacity-50
                "
              >
                {isSubmitting ? (
                  "Skickar..."
                ) : (
                  <>
                    Skicka förfrågan

                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-white/50">
                Genom att skicka formuläret godkänner ni att Compartners
                kontaktar er angående er förfrågan.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputClasses = `
  h-[52px]
  w-full
  border-0
  border-b
  border-white/20
  bg-transparent
  px-0
  text-[17px]
  text-white
  outline-none
  placeholder:text-white/35
  transition-colors
  focus:border-[#2CCEC2]
`;

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label data-fade className="block">
      <span className="mb-2 block text-sm font-medium text-white/75">
        {label}
      </span>

      {children}
    </label>
  );
}