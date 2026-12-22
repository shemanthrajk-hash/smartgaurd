import { useState } from 'react';
import { IndianRupee } from 'lucide-react';
import { BUDGET } from '@/data/content';

export function Budget() {
  const [qty, setQty] = useState(1);
  const unit = BUDGET.reduce((s, b) => s + b.cost, 0);
  const total = unit * qty;

  return (
    <section id="budget" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="micro-label text-accent mb-4 reveal">Bill of materials</p>
        <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl reveal">
          A complete guardian for the price of a pizza dinner.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed reveal">
          Every component is off-the-shelf and scalable. Scale the fleet below and watch the per-unit economics stay
          unbeatable next to ₹3,000+ commercial loggers.
        </p>

        <div className="mt-12 grid lg:grid-cols-3 gap-4 reveal">
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-3">
            {BUDGET.map((b) => (
              <div key={b.item} className="rounded-2xl bg-card border border-border p-5 shadow-sm flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-[15px] text-foreground leading-snug">{b.item}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{b.note}</p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-0.5 font-mono-data font-bold text-foreground bg-secondary rounded-lg px-2.5 py-1.5">
                  <IndianRupee size={13} aria-hidden />
                  {b.cost}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-primary text-primary-foreground p-6 sm:p-7 shadow-md flex flex-col">
            <p className="micro-label text-[hsl(187,70%,70%)]">Fleet estimator</p>
            <div className="mt-6 flex items-center justify-between">
              <label htmlFor="qty" className="text-sm font-medium">Units to deploy</label>
              <input
                id="qty"
                type="range"
                min={1}
                max={50}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-32 accent-[hsl(187,80%,60%)]"
              />
              <span className="font-mono-data font-bold text-lg w-10 text-right tabular-nums">{qty}</span>
            </div>
            <div className="mt-6 pt-5 border-t border-white/15 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="opacity-80">Cost per unit</span>
                <span className="font-mono-data font-bold">₹{unit.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-80">Commercial equivalent</span>
                <span className="font-mono-data font-bold line-through decoration-[hsl(4,84%,70%)]">₹{(3900 * qty).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2">
                <span>Your fleet total</span>
                <span className="font-mono-data text-[hsl(160,70%,65%)]">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <p className="mt-auto pt-6 text-xs leading-relaxed opacity-75">
              Optimised for rural healthcare and small businesses — no subscription, no SIM card, no licence fee. Ever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
