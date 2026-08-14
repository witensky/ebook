import VisitTracker from "@/components/VisitTracker";
import { book } from "@/lib/config";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${book.title} — Accès au guide`,
  description: book.heroSub,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} font-sans antialiased bg-bg text-ink`}>
        {children}
        <VisitTracker />
        <Analytics />
      </body>
    </html>
  );
}