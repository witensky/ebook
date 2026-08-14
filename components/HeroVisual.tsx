import { book } from "@/lib/config";

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm animate-rise">
      <div className="absolute -top-10 -right-8 h-44 w-44 rounded-full bg-orangeLight/70 blur-3xl" />
      <div className="absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-blueLight/70 blur-3xl" />

      <div className="relative animate-float rounded-3xl border border-border bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">
            {book.format} · Guide
          </span>
          <span className="rounded-full bg-orangeLight px-3 py-1 text-xs font-semibold text-orangeDark">
            Sur validation
          </span>
        </div>

        <div className="relative mt-6 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-ink">
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: "radial-gradient(circle at 30% 20%, rgba(42,92,230,0.5), transparent 55%), radial-gradient(circle at 75% 80%, rgba(255,106,43,0.45), transparent 55%)"
          }} />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-card">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#0B1220">
              <path d="M8 5v14l11-7-11-7z" />
            </svg>
          </div>
        </div>

        <h3 className="mt-5 text-[17px] font-semibold leading-snug tracking-tight text-ink">
          {book.title}
        </h3>

        <div className="mt-4 flex items-center gap-5 border-t border-border pt-4 text-xs text-muted">
          {book.stats.map((s) => (
            <span key={s.label}>
              <span className="font-semibold text-ink">{s.value}</span> {s.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
