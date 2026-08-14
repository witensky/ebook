import { getAllLeads } from "@/lib/storage";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Consultable à l'adresse : https://ebook-sigma-henna.vercel.app/api/leads?key=qwerty
export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("key");

  if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ ok: false, error: "Non autorisé" }, { status: 401 });
  }

  const leads = await getAllLeads();

  return NextResponse.json({
    ok: true,
    count: leads.length,
    leads: leads.reverse(),
  });
}

