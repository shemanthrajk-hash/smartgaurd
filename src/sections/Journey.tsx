import { MapPin, Truck, Warehouse } from 'lucide-react';
import { JOURNEY } from '@/data/content';

const ICONS = [Warehouse, Truck, MapPin];

export function Journey() {
  return (
    <section id="journey" className="py-20 sm:py-28 bg-[hsl(200,30%,94%)] border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="micro-label text-accent mb-4 reveal">One trip, three checkpoints</p>
        <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl reveal">
          From rural pharmacy to clinic handover, the chain never goes dark.
        </h2>

        <ol className="mt-14 grid md:grid-cols-3 gap-4 reveal">
          {JOURNEY.map((j, i) => {
            const Icon = ICONS[i];
            return (
              <li key={j.phase} className="relative rounded-2xl bg-card border border-border p-6 shadow-sm">
                <span className="absolute -top-3 left-6 rounded-full bg-accent text-white font-mono-data text-[11px] font-bold tracking-wider px-3 py-1">
                  {String(i + 1).padStart(2, '0')} · {j.phase.toUpperCase()}
                </span>
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-secondary text-secondary-foreground mt-3 mb-5">
                  <Icon size={20} strokeWidth={1.9} aria-hidden />
                </span>
                <h3 className="font-semibold text-lg text-foreground">{j.place}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{j.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
