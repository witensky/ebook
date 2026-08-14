import { saveVisit } from "@/lib/storage";
import { parseUserAgent } from "@/lib/ua";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const path = typeof body.path === "string" ? body.path : "/";

    const ua = req.headers.get("user-agent");
    const device = parseUserAgent(ua);

    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip =
      req.headers.get("x-real-ip") ||
      (forwardedFor ? forwardedFor.split(",")[0].trim() : null) ||
      "Inconnue";

    const visit = {
      device: device.deviceType,
      os: device.os,
      browser: device.browser,
      ip,
      language: req.headers.get("accept-language") || "Inconnue",
      referer: req.headers.get("referer") || "Direct",
      userAgent: device.raw,
      path,
      visitedAt: new Date().toISOString(),
    };

    console.log("Nouvelle visite:", JSON.stringify(visit));

    try {
      await saveVisit(visit);
    } catch (err) {
      console.error("Erreur de sauvegarde de la visite:", err);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erreur /api/track:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

"use client";

import { useEffect, useRef } from "react";

export default function VisitTracker() {
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;

    const payload = JSON.stringify({ path: window.location.pathname });

    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/track", blob);
    } else {
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  }, []);

  return null;
}