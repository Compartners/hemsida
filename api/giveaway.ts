import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";
import { z } from "zod";

/*
 * Julens giveaway – tomtens tappade paket.
 * Varje anmälan skickas som mejl till samma adress som kontaktformuläret
 * (RESEND_API_KEY, CONTACT_FROM, CONTACT_TO).
 */

// Vinnaren kontaktas 22 december kl. 12.00 – då stänger tävlingen
const GIVEAWAY_ENDS = new Date("2026-12-22T12:00:00+01:00").getTime();

function normalizePhone(raw: string) {
  let digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+46")) digits = "0" + digits.slice(3);
  else if (digits.startsWith("0046")) digits = "0" + digits.slice(4);
  return /^0\d{7,11}$/.test(digits) ? digits : null;
}

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(5).max(25),
  // Honeypot – ska alltid vara tom
  website: z.string().max(0).optional(),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Metoden stöds inte." });
  }

  if (Date.now() >= GIVEAWAY_ENDS) {
    return res.status(410).json({ error: "Tävlingen är avslutad. God jul!" });
  }

  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: "Fyll i namn och telefonnummer." });
  }

  const phone = normalizePhone(result.data.phone);
  if (!phone) {
    return res.status(400).json({ error: "Fyll i ett giltigt telefonnummer." });
  }

  const name = result.data.name.replace(/[\r\n]/g, " ");

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO;

  if (!apiKey || !from || !to) {
    return res.status(500).json({ error: "Tjänsten är inte konfigurerad." });
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: [to],
      // Telefonnumret i ämnesraden gör dubbletter lätta att hitta i inkorgen
      subject: `🎁 Julklapp: ${phone} – ${name}`,
      text: [
        "Ny deltagare i julens giveaway (AirPods)",
        "",
        `Namn: ${name}`,
        `Telefon: ${phone}`,
        `Tid: ${new Date().toLocaleString("sv-SE", { timeZone: "Europe/Stockholm" })}`,
      ].join("\n"),
    });

    if (error) {
      return res.status(502).json({ error: "Anmälan kunde inte skickas. Försök igen." });
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({ error: "Tjänsten kunde inte nås. Försök igen." });
  }
}
