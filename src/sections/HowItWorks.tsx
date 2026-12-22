import { Link } from 'react-router';
import { BellRing, Cpu, Nfc, Save, Thermometer } from 'lucide-react';
import { PIPELINE_STEPS } from '@/data/content';

const ICONS = [Thermometer, Cpu, BellRing, Save, Nfc];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[hsl(200,30%,94%)] border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="micro-label text-accent mb-4 reveal">Proposed solution · Onboard intelligence</p>
        <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight max-w-3xl reveal">
          Sense → decide → alert → log → audit. All on the device, all offline.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed reveal">
          The unit pairs an ESP32-S3 with an SHT31 climate sensor, a PN532 NFC/BLE module and a seal-tamper switch.
          Every step below runs without a single byte touching the cloud.
        </p>

        <ol className="mt-14 relative grid gap-4 md:grid-cols-5 reveal">
          {/* connecting line */}
          <span
            className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-px bg-[repeating-linear-gradient(to_right,hsl(var(--border))_0_6px,transparent_6px_12px)]"
            aria-hidden
          />
          {PIPELINE_STEPS.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li key={s.n} className="relative rounded-2xl bg-card border border-border p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="grid place-items-center w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-sm relative z-10">
                    <Icon size={20} strokeWidth={1.9} aria-hidden />
                  </span>
                  <span className="font-mono-data text-xs text-muted-foreground">{s.n}</span>
                </div>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 rounded-2xl bg-primary text-primary-foreground p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 reveal">
          <div className="flex-1">
            <p className="micro-label text-[hsl(187,70%,70%)] mb-2">Dual-threshold thermal exposure logging</p>
            <p className="text-lg leading-relaxed">
              The patentable core: an algorithm that logs not just limit crossings, but the <strong>duration and depth</strong> of
              every thermal excursion — the data regulators and pharmacists actually need.
            </p>
          </div>
          <Link
            to="/demo"
            className="inline-flex shrink-0 items-center justify-center h-12 px-6 rounded-full bg-primary-foreground text-primary font-semibold active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Watch it react live
          </Link>
        </div>
      </div>
    </section>
  );
}
