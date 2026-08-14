import { getAllVisits } from "@/lib/storage";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Consultable à l'adresse : https://ton-site.vercel.app/api/visits?key=TON_SECRET
export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("key");

  if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ ok: false, error: "Non autorisé" }, { status: 401 });
  }

  try {
    const visits = await getAllVisits();
    return NextResponse.json({
      ok: true,
      count: visits.length,
      visits: visits.reverse(),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" },
      { status: 500 }
    );
  }
}