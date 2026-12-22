import { Link } from 'react-router';
import { Activity, BellRing, ShieldCheck, WifiOff } from 'lucide-react';

const STATS = [
  { icon: Activity, value: '±0.3 °C', label: 'Sensor accuracy' },
  { icon: WifiOff, value: '0 %', label: 'Cloud dependency' },
  { icon: BellRing, value: '< 1 s', label: 'Alert latency' },
  { icon: ShieldCheck, value: '2-in-1', label: 'Thermal + tamper' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* soft ambient field lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.35] pointer-events-none"
        viewBox="0 0 1440 700"
        fill="none"
        aria-hidden
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M-40 520 C 300 380, 520 640, 780 470 S 1240 300, 1500 430" stroke="hsl(199 35% 75%)" strokeWidth="1.5" className="flow-line" />
        <path d="M-40 260 C 260 180, 560 340, 860 240 S 1300 120, 1520 220" stroke="hsl(187 45% 70%)" strokeWidth="1.5" className="flow-line" style={{ animationDuration: '9s' }} />
        <circle cx="780" cy="470" r="5" fill="hsl(187 60% 33%)" opacity="0.5" />
        <circle cx="860" cy="240" r="4" fill="hsl(204 80% 30%)" opacity="0.4" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="micro-label text-accent mb-5 reveal">SIH1549 · Smart Storage & Transport System</p>
          <h1 className="font-display text-[42px] leading-[1.05] sm:text-6xl font-medium tracking-tight text-foreground reveal">
            The ₹2,500 box that <em className="not-italic text-accent">screams</em> before your medicines spoil.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl reveal">
            A portable cold-chain guardian built on ESP32-S3: it senses temperature and humidity in real time, sounds an
            on-the-spot alarm when limits are crossed, detects tampering, and lets anyone audit the full history with a
            single NFC tap — completely offline.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3 reveal">
            <Link
              to="/demo"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold shadow-md hover:opacity-90 active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Run the live simulator
            </Link>
            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-secondary text-secondary-foreground font-semibold hover:bg-[hsl(199,35%,85%)] active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              See how it works
            </Link>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 reveal">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl bg-card border border-border p-5 shadow-sm">
              <s.icon size={20} className="text-accent mb-3" strokeWidth={1.8} aria-hidden />
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono-data text-2xl font-bold text-foreground">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
