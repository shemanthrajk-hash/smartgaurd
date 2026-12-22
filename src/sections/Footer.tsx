import { Link } from 'react-router';
import { Snowflake } from 'lucide-react';
import { SDGS, TEAM } from '@/data/content';

export function Footer() {
  return (
    <footer className="bg-[hsl(204,80%,18%)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-white/10">
                <Snowflake size={18} aria-hidden />
              </span>
              <span className="font-display font-semibold text-lg">ColdChain Guard</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed opacity-80 max-w-xs">
              An affordable, reliable and portable cold-chain monitoring unit for temperature-sensitive products —
              aligned with SDGs 3, 9 and 12.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SDGS.map((s) => (
                <span
                  key={s.n}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 pl-1 pr-3 py-1 text-xs font-medium"
                >
                  <span
                    className="grid place-items-center w-6 h-6 rounded-full text-[11px] font-bold text-white"
                    style={{ backgroundColor: s.color }}
                    aria-hidden
                  >
                    {s.n}
                  </span>
                  {s.title}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="micro-label text-[hsl(187,70%,70%)] mb-4">Team · Sairam Institutions</p>
            <ul className="space-y-3">
              {TEAM.map((m) => (
                <li key={m.id} className="flex items-baseline justify-between gap-4 max-w-xs">
                  <div>
                    <p className="font-semibold text-sm">{m.name}</p>
                    <p className="text-xs opacity-70">{m.role}</p>
                  </div>
                  <span className="font-mono-data text-[11px] opacity-60">{m.id}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="micro-label text-[hsl(187,70%,70%)] mb-4">SIH1549 · Why it matters</p>
            <p className="text-sm leading-relaxed opacity-80">
              Cold-chain failures cause major losses in healthcare and food logistics. Small businesses cannot afford
              costly IoT suites, current solutions ignore package tampering, and rural routes have no reliable
              connectivity. ColdChain Guard closes all four gaps with one ₹2,500 device.
            </p>
            <Link
              to="/demo"
              className="mt-5 inline-flex items-center justify-center h-11 px-5 rounded-full bg-white text-[hsl(204,80%,18%)] text-sm font-bold hover:bg-[hsl(187,70%,90%)] active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Back to the live demo
            </Link>
          </div>
        </div>

        <p className="mt-14 pt-6 border-t border-white/15 text-xs opacity-60">
          Demo simulator note: sensor readings are simulated in your browser; event logs are stored locally on this
          device only (localStorage) and never leave your browser.
        </p>
      </div>
    </footer>
  );
}
