import { Check, Minus } from 'lucide-react';
import { COMPETITORS } from '@/data/content';

export function Comparison() {
  return (
    <section id="compare" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="micro-label text-accent mb-4 reveal">Competitive landscape</p>
        <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl reveal">
          Enterprise features at a rural price point.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed reveal">
          Tempmate, LogTag, Zebra, Sensitech and Elitech all log temperature well. None of them alerts on tampering, and
          all assume you have the internet.
        </p>

        <div className="mt-12 overflow-x-auto scroll-thin reveal -mx-4 sm:mx-0">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="py-3 pr-4 font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Logger</th>
                <th className="py-3 pr-4 font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Unit cost</th>
                <th className="py-3 pr-4 font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Cloud need</th>
                <th className="py-3 pr-4 font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Tamper alert</th>
                <th className="py-3 font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Audit method</th>
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.map((c) => (
                <tr
                  key={c.name}
                  className={`border-b border-border align-top ${
                    c.ours ? 'bg-[hsl(187,55%,93%)] font-medium' : 'hover:bg-muted/60 transition-colors'
                  }`}
                >
                  <td className="py-4 pr-4">
                    <span className="flex items-center gap-2 font-semibold text-foreground">
                      {c.ours && <Check size={15} className="text-accent shrink-0" aria-hidden />}
                      {c.name}
                    </span>
                  </td>
                  <td className="py-4 pr-4 font-mono-data text-sm text-foreground">{c.cost}</td>
                  <td className="py-4 pr-4 text-sm text-muted-foreground">{c.cloud}</td>
                  <td className="py-4 pr-4">
                    {c.tamper === 'No tamper alert' ? (
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Minus size={13} aria-hidden /> {c.tamper}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                        <Check size={13} className="text-accent" aria-hidden /> {c.tamper}
                      </span>
                    )}
                  </td>
                  <td className="py-4 text-sm text-muted-foreground">{c.audit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
