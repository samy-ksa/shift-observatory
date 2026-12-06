/**
 * Visuals for articles (server-rendered, no client JS): grouped horizontal bars and numbered steps.
 * Uses logical CSS properties so it mirrors correctly in RTL (Arabic).
 */
import type { ArticleFigure } from "@/lib/insights";

const SERIES_BG = ["bg-text-muted/50", "bg-accent-primary"];

function Bars({ fig }: { fig: Extract<ArticleFigure, { type: "bars" }> }) {
  const max = Math.max(...fig.rows.flatMap((r) => r.values), 1);
  return (
    <figure className="my-8 rounded-xl border border-white/10 bg-bg-card p-4 md:p-6" aria-label={fig.title}>
      <figcaption className="mb-4">
        <p className="font-semibold text-lg">{fig.title}</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-text-secondary">
          {fig.series.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className={`inline-block h-2.5 w-2.5 rounded-sm ${SERIES_BG[i] ?? SERIES_BG[1]}`} />
              {s}
            </li>
          ))}
        </ul>
      </figcaption>
      <div className="space-y-3">
        {fig.rows.map((r) => (
          <div key={r.label} className="grid grid-cols-1 md:grid-cols-[13rem_1fr] md:items-center gap-1 md:gap-4">
            <p className={`text-sm ${r.highlight ? "text-accent-gold font-semibold" : "text-text-secondary"}`}>{r.label}</p>
            <div className="space-y-1">
              {r.values.map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="h-3 flex-1 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${r.highlight && i === r.values.length - 1 ? "bg-accent-gold" : SERIES_BG[i] ?? SERIES_BG[1]}`}
                      style={{ width: `${Math.max((v / max) * 100, 1.5)}%` }}
                    />
                  </div>
                  <span className="w-7 text-xs tabular-nums text-text-secondary text-end">{v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-text-muted">{fig.caption}</p>
    </figure>
  );
}

function Steps({ fig }: { fig: Extract<ArticleFigure, { type: "steps" }> }) {
  return (
    <figure className="my-8" aria-label={fig.title}>
      <figcaption className="mb-3 font-semibold text-lg">{fig.title}</figcaption>
      <ol className="grid gap-3 md:grid-cols-3">
        {fig.steps.map((s, i) => (
          <li key={s.title} className="rounded-xl border border-white/10 bg-bg-card p-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-primary/20 text-accent-primary font-bold">
              {i + 1}
            </span>
            <p className="mt-3 font-semibold">{s.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">{s.text}</p>
          </li>
        ))}
      </ol>
      {fig.caption ? <p className="mt-3 text-xs leading-relaxed text-text-muted">{fig.caption}</p> : null}
    </figure>
  );
}

export default function ArticleFigureView({ fig }: { fig: ArticleFigure }) {
  return fig.type === "bars" ? <Bars fig={fig} /> : <Steps fig={fig} />;
}
