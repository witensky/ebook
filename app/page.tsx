import CommentCard from "@/components/CommentCard";
import HeroVisual from "@/components/HeroVisual";
import LeadForm from "@/components/LeadForm";
import { book } from "@/lib/config";
import { Analytics } from "@vercel/analytics/next";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-border bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                <path d="M8 5v14l11-7-11-7z" />
              </svg>
            </div>
            <span className="text-[15px] font-semibold tracking-tight">{book.shortTitle}</span>
          </div>
          <a
            href="#acces"
            className="focus-ring rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue"
          >
            Obtenir le guide
          </a>
        </div>
        <Analytics />
      </header>

      {/* HERO */}
      <section className="hero-glow grid-dots relative overflow-hidden">
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-24 md:grid-cols-[1.05fr_0.95fr] md:py-32">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted shadow-card">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              {book.heroKicker}
            </span>

            <h1 className="mt-6 text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl md:text-[3.25rem]">
              {book.heroHeadline}
            </h1>

            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
              {book.heroSub}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#acces"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-[15px] font-semibold text-white shadow-buttonOrange transition hover:bg-orangeDark"
              >
                Je veux le guide
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <span className="text-sm text-mutedLight">Accès sur candidature validée</span>
            </div>

            <div className="mt-14 flex gap-10 border-t border-border pt-8">
              {book.stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-semibold tracking-tight text-ink">{s.value}</div>
                  <div className="mt-0.5 text-xs text-mutedLight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* CONTENU DU GUIDE */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-md">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue">Contenu</span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Au programme</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {book.whatsInside.map((item, i) => (
              <div
                key={item.title}
                className="card-hover group rounded-2xl border border-border bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blueLight transition group-hover:bg-blue">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A5CE6" strokeWidth="2.5" className="transition group-hover:stroke-white">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-mutedLight">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="border-t border-border bg-surface px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-md">
            <span className="text-xs font-semibold uppercase tracking-wider text-orange">Process</span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Comment ça marche</h2>
          </div>

          <div className="relative mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-[18px] hidden h-px bg-border md:block" />
            {book.steps.map((step, i) => (
              <div key={step.title} className="relative bg-surface">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-sm font-semibold text-ink">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-md">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue">Avis</span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Ils ont testé</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {book.testimonials.map((t, i) => (
              <CommentCard key={t.name} index={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section id="acces" className="border-t border-border bg-surface px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-md text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-orange">Dernière étape</span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Demande ton accès
            </h2>
            <p className="mt-2 text-sm text-muted">
              Nom et email — on vérifie, puis on t&apos;envoie le PDF.
            </p>
          </div>

          <div className="mt-10">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* PROCHAINS LIVRES */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-md">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue">À venir</span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Bientôt disponibles</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {book.futureBooks.map((b) => (
              <div
                key={b.title}
                className="relative rounded-2xl border border-dashed border-borderStrong p-6"
              >
                <span className="absolute right-4 top-4 rounded-full bg-orangeLight px-2.5 py-1 text-[10px] font-semibold text-orangeDark">
                  Bientôt
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface2">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5B6472" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <h3 className="mt-5 font-semibold text-ink">{b.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <span className="text-sm font-semibold text-ink">{book.shortTitle}</span>
          <p className="text-xs text-mutedLight">
            © {new Date().getFullYear()} — Accès sur candidature validée.
          </p>
        </div>
      </footer>
    </main>
  );
}
