import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";

import airpods from "@/assets/airpods.jpg";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/* =========================================================
   TOMTENS TAPPADE PAKET

   Varje gång tomten flyger förbi tappar han ett paket vid en
   slumpad tidpunkt. Paketet faller ner, ligger kvar en stund och
   försvinner sedan. Den som klickar på det får konfetti och kan
   anmäla sig till utlottningen (mejlas via /api/giveaway).
   ========================================================= */

const GIFT_LIFETIME_MS = 18_000;
const SANTA_CROSSING_MS = 13_500; // 30 % av xmas-fly (45 s)

type Gift = { id: number; x: number; y: number; fall: number };

/* ---------------------------------------------------------
   Paketet som faller
   --------------------------------------------------------- */

export function useGiftDrops(santaRef: RefObject<HTMLDivElement>) {
  const [gift, setGift] = useState<Gift | null>(null);

  useEffect(() => {
    const santa = santaRef.current;
    if (!santa) return;

    const timers: number[] = [];

    const scheduleDrop = (e: AnimationEvent) => {
      if (e.animationName !== "xmas-fly") return;

      // Släpp någonstans mellan 15 % och 75 % av färden över skärmen
      const delay = SANTA_CROSSING_MS * (0.15 + Math.random() * 0.6);

      timers.push(
        window.setTimeout(() => {
          const rect = santa.getBoundingClientRect();
          const scale = rect.width / 240;
          // Säcken sitter ca 40px in i SVG:n
          const x = rect.left + 30 * scale;
          const y = rect.top + 30 * scale;
          const landing = window.innerHeight * (0.68 + Math.random() * 0.14);

          setGift({ id: Date.now(), x, y, fall: Math.max(80, landing - y) });
        }, delay)
      );
    };

    santa.addEventListener("animationstart", scheduleDrop);
    santa.addEventListener("animationiteration", scheduleDrop);

    return () => {
      santa.removeEventListener("animationstart", scheduleDrop);
      santa.removeEventListener("animationiteration", scheduleDrop);
      timers.forEach(clearTimeout);
    };
  }, [santaRef]);

  useEffect(() => {
    if (!gift) return;
    const t = window.setTimeout(() => setGift(null), GIFT_LIFETIME_MS);
    return () => clearTimeout(t);
  }, [gift]);

  return { gift, clearGift: () => setGift(null) };
}

export function FallingGift({
  gift,
  onFound,
}: {
  gift: Gift;
  onFound: (x: number, y: number) => void;
}) {
  return (
    <button
      type="button"
      className="xmas-gift"
      aria-label="Ett paket"
      style={{
        left: gift.x,
        top: gift.y,
        ["--fall" as string]: `${gift.fall}px`,
      }}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        onFound(r.left + r.width / 2, r.top + r.height / 2);
      }}
    >
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect x="3" y="12" width="28" height="20" rx="2" fill="#d61f2f" />
        <rect x="1" y="8" width="32" height="7" rx="2" fill="#e8343f" />
        <rect x="14.5" y="8" width="5" height="24" fill="#e0a92a" />
        <path d="M17 8 C10 0 4 4 9 8 Z" fill="#e0a92a" />
        <path d="M17 8 C24 0 30 4 25 8 Z" fill="#e0a92a" />
        <circle cx="17" cy="8" r="2.4" fill="#c58f17" />
      </svg>
    </button>
  );
}

/* ---------------------------------------------------------
   Konfetti (canvas, ingen extern dependency)
   --------------------------------------------------------- */

const CONFETTI_COLORS = ["#d61f2f", "#1d8a4b", "#e0a92a", "#ffffff", "#5fd88f", "#ff6b74"];

export function Confetti({ x, y, onDone }: { x: number; y: number; onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pieces = Array.from({ length: 160 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
      const speed = 350 + Math.random() * 550;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 12,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      };
    });

    let frame = 0;
    let last = performance.now();
    const start = last;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const elapsed = now - start;

      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = Math.max(0, 1 - Math.max(0, elapsed - 2200) / 800);

      for (const p of pieces) {
        p.vy += 900 * dt;
        p.vx *= 0.99;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }

      if (elapsed < 3000) frame = requestAnimationFrame(draw);
      else onDoneRef.current();
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [x, y]);

  return <canvas ref={canvasRef} className="xmas-confetti" aria-hidden="true" />;
}

/* ---------------------------------------------------------
   Anmälan

   Skickas som mejl via /api/giveaway. localStorage håller koll
   på att samma webbläsare / samma nummer inte anmäls igen.
   --------------------------------------------------------- */

const STORAGE_KEY = "compartners-julklapp-2026";

type Stored = { name: string; phones: string[] };

function readStored(): Stored | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Stored) : null;
  } catch {
    return null;
  }
}

function saveStored(name: string, phone: string) {
  try {
    const prev = readStored();
    const phones = Array.from(new Set([...(prev?.phones ?? []), phone]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, phones }));
  } catch {
    /* privat läge e.d. – ignorera */
  }
}

function normalizePhone(raw: string) {
  let digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+46")) digits = "0" + digits.slice(3);
  else if (digits.startsWith("0046")) digits = "0" + digits.slice(4);
  return /^0\d{7,11}$/.test(digits) ? digits : null;
}

type Status = "idle" | "sending" | "done" | "already" | "error";

export function GiveawayDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [enteredName, setEnteredName] = useState("");

  // Har den här webbläsaren redan anmält sig?
  useEffect(() => {
    if (!open) return;
    const stored = readStored();
    if (stored?.phones.length) {
      setEnteredName(stored.name);
      setStatus("already");
    }
  }, [open]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanPhone = normalizePhone(phone);

    if (cleanName.length < 2) return setError("Skriv ditt namn.");
    if (!cleanPhone) return setError("Skriv ett giltigt mobilnummer, t.ex. 070-123 45 67.");

    if (readStored()?.phones.includes(cleanPhone)) {
      setEnteredName(cleanName);
      return setStatus("already");
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/giveaway", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, phone: cleanPhone, website }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        return setError(data?.error ?? "Något gick fel. Prova igen.");
      }

      saveStored(cleanName, cleanPhone);
      setEnteredName(cleanName);
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Kunde inte skicka. Kolla din uppkoppling och prova igen.");
    }
  };

  const entered = status === "done" || status === "already";
  const firstName = enteredName.split(" ")[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="xmas-dialog gap-0 overflow-hidden border-0 p-0 sm:max-w-[420px] sm:rounded-2xl">
        {/* Rött band med rosett */}
        <div className="xmas-dialog__band">
          <DialogHeader className="space-y-1 text-center sm:text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              {entered ? "Lycka till!" : "Grattis!"}
            </p>
            <DialogTitle className="text-2xl font-bold leading-tight text-white">
              {entered
                ? `Du är med${firstName ? `, ${firstName}` : ""}! 🎄`
                : "Du hittade tomtens paket!"}
            </DialogTitle>
            <DialogDescription className="text-sm text-white/80">
              {entered
                ? "Vi drar vinnaren efter jul och ringer den som vinner."
                : "Och i paketet ligger chansen att vinna…"}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Priset */}
        <div className="relative bg-white px-6 pt-5">
          <img
            src={airpods}
            alt="AirPods med laddningsetui"
            className="mx-auto h-44 w-auto object-contain"
            draggable={false}
          />
          <p className="mt-1 text-center text-lg font-semibold text-neutral-900">
            AirPods
          </p>
        </div>

        <div className="bg-white px-6 pb-6 pt-4">
          {entered ? (
            <div className="space-y-4 text-center">
              <p className="text-sm text-neutral-600">
                {status === "already"
                  ? "Du har redan anmält dig – en anmälan per person räcker."
                  : "Din anmälan är skickad. Håll tummarna!"}
              </p>
              <Button
                type="button"
                onClick={() => onOpenChange(false)}
                className="h-11 w-full rounded-full bg-neutral-900 text-white hover:bg-neutral-800"
              >
                Stäng
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="gift-name" className="text-neutral-700">
                  Namn
                </Label>
                <Input
                  id="gift-name"
                  autoComplete="name"
                  maxLength={100}
                  placeholder="Förnamn Efternamn"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 rounded-xl border-neutral-200 bg-neutral-50 text-neutral-900 focus-visible:ring-[#d61f2f]"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="gift-phone" className="text-neutral-700">
                  Mobilnummer
                </Label>
                <Input
                  id="gift-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={20}
                  placeholder="070-123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-11 rounded-xl border-neutral-200 bg-neutral-50 text-neutral-900 focus-visible:ring-[#d61f2f]"
                />
              </div>

              {/* Honeypot för bottar – osynlig för människor */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              />

              {error && (
                <p role="alert" className="text-sm text-[#d61f2f]">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={status === "sending"}
                className="h-12 w-full rounded-full bg-[#d61f2f] text-base font-semibold text-white shadow-lg shadow-red-900/20 hover:bg-[#b8172a]"
              >
                {status === "sending" ? "Skickar…" : "Var med och tävla 🎁"}
              </Button>

              <p className="pt-1 text-center text-xs leading-relaxed text-neutral-500">
                En anmälan per person. Vi använder bara dina uppgifter för att
                kontakta vinnaren och raderar dem efter utlottningen.
              </p>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
