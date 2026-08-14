import { book } from "@/lib/config";
import { saveLead } from "@/lib/storage";
import { parseUserAgent } from "@/lib/ua";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, website } = body as {
      name?: string;
      email?: string;
      website?: string; // honeypot — doit rester vide
    };

    // Honeypot anti-bot : si rempli, on prétend que tout va bien et on ignore.
    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Merci d'indiquer ton nom complet." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !isValidEmail(email.trim())) {
      return NextResponse.json(
        { ok: false, error: "Merci d'indiquer un email valide." },
        { status: 400 }
      );
    }

    // Récupération des infos d'appareil / provenance
    const ua = req.headers.get("user-agent");
    const device = parseUserAgent(ua);

    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip =
      req.headers.get("x-real-ip") ||
      (forwardedFor ? forwardedFor.split(",")[0].trim() : null) ||
      "Inconnue";

    const referer = req.headers.get("referer") || "Direct";
    const language = req.headers.get("accept-language") || "Inconnue";
    const submittedAt = new Date().toISOString();

    const lead = {
      name: name.trim(),
      email: email.trim(),
      book: book.title,
      device: device.deviceType,
      os: device.os,
      browser: device.browser,
      ip,
      language,
      referer,
      userAgent: device.raw,
      submittedAt,
    };

    // Toujours loggé dans les logs Vercel, même si l'email échoue.
    console.log("Nouvelle candidature:", JSON.stringify(lead));
    try {
  await saveLead(lead);
} catch (err) {
  console.error("Erreur de sauvegarde:", err);
}
    let emailSent = false;

    // Envoi d'un email de notification via Resend, si une clé API est configurée.
    if (process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(process.env.RESEND_API_KEY);

        await resend.emails.send({
          from: process.env.FROM_EMAIL || "onboarding@resend.dev",
          to: book.ownerNotifyEmail,
          subject: `Nouvelle candidature — ${lead.name}`,
          html: `
            <div style="font-family: sans-serif; line-height:1.6;">
              <h2>Nouvelle candidature pour "${book.title}"</h2>
              <table cellpadding="6" style="border-collapse:collapse;">
                <tr><td><b>Nom</b></td><td>${lead.name}</td></tr>
                <tr><td><b>Email</b></td><td>${lead.email}</td></tr>
                <tr><td><b>Appareil</b></td><td>${lead.device}</td></tr>
                <tr><td><b>Système</b></td><td>${lead.os}</td></tr>
                <tr><td><b>Navigateur</b></td><td>${lead.browser}</td></tr>
                <tr><td><b>Adresse IP</b></td><td>${lead.ip}</td></tr>
                <tr><td><b>Langue navigateur</b></td><td>${lead.language}</td></tr>
                <tr><td><b>Provenance</b></td><td>${lead.referer}</td></tr>
                <tr><td><b>Date</b></td><td>${lead.submittedAt}</td></tr>
              </table>
              <p style="color:#888; font-size:12px;">User-Agent complet : ${lead.userAgent}</p>
            </div>
          `,
        });
        emailSent = true;
      } catch (err) {
        console.error("Erreur d'envoi Resend:", err);
      }
    }

    // Optionnel : relayer aussi vers un webhook externe (Google Sheets, Zapier, Make...)
    if (process.env.WEBHOOK_URL) {
      try {
        await fetch(process.env.WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lead),
        });
      } catch (err) {
        console.error("Erreur d'envoi webhook:", err);
      }
    }

    return NextResponse.json({ ok: true, emailSent });
  } catch (err) {
    console.error("Erreur /api/submit:", err);
    return NextResponse.json(
      { ok: false, error: "Une erreur est survenue. Réessaie dans un instant." },
      { status: 500 }
    );
  }
}
