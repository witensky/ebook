"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, website }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Une erreur est survenue.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("Vérifie ta connexion et réessaie.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-md animate-fadeIn rounded-3xl border border-border bg-white p-8 text-center shadow-soft">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
          Demande envoyée, {name.split(" ")[0]} !
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Si tu es éligible, tu recevras le PDF par email sous 24 à 48h.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-border bg-white p-8 shadow-soft">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Nom complet
          </label>
          <input
            id="name"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Sarah Alaoui"
            className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-ink placeholder:text-mutedLight outline-none transition focus:border-blue focus:bg-white"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="sarah@email.com"
            className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-ink placeholder:text-mutedLight outline-none transition focus:border-blue focus:bg-white"
          />
        </div>

        {status === "error" && (
          <p className="rounded-lg bg-orangeLight px-3 py-2 text-xs text-orangeDark">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="focus-ring w-full rounded-xl bg-blue py-3.5 text-sm font-semibold text-white shadow-button transition hover:bg-blueDark disabled:opacity-60"
        >
          {status === "loading" ? "Envoi..." : "Demander mon accès"}
        </button>

        <p className="text-center text-xs text-mutedLight">
          Vérifié manuellement. Aucun spam.
        </p>
      </form>
    </div>
  );
}
