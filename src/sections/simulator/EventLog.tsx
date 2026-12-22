import { useEffect, useRef } from 'react';
import { Eraser } from 'lucide-react';
import type { SimEvent } from '@/hooks/useSimulator';

const SEV_STYLE: Record<SimEvent['severity'], { dot: string; text: string }> = {
  info: { dot: 'var(--con-live)', text: 'text-[var(--con-text)]' },
  ok: { dot: 'var(--con-ok)', text: 'text-[var(--con-text)]' },
  warn: { dot: 'var(--con-warn)', text: 'text-[var(--con-text)]' },
  crit: { dot: 'var(--con-crit)', text: 'text-[var(--con-alert-text)]' },
};

export function EventLog({ log, onClear }: { log: SimEvent[]; onClear: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log.length]);

  return (
    <div className="console-panel p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="console-chip console-chip-live">Thermal exposure log · microSD /exposure.csv</span>
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium text-[var(--con-dim)] hover:text-[var(--con-text)] hover:bg-[var(--con-panel-2)] border border-[var(--con-border)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--con-live)]"
        >
          <Eraser size={12} aria-hidden /> Clear
        </button>
      </div>
      <div ref={boxRef} className="scroll-thin overflow-y-auto max-h-56 space-y-1 pr-1" aria-live="polite">
        {log.length === 0 && <p className="console-chip py-6 text-center normal-case tracking-normal">No events yet — change the environment preset and watch the unit react.</p>}
        {[...log].reverse().map((e) => (
          <div key={e.id} className="flex items-start gap-3 rounded-lg px-2.5 py-2 hover:bg-[var(--con-panel-2)] transition-colors">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: SEV_STYLE[e.severity].dot }} aria-hidden />
            <span className="font-mono-data text-[11px] text-[var(--con-dim)] shrink-0 tabular-nums pt-0.5">{e.time}</span>
            <span className={`font-mono-data text-[11px] font-bold shrink-0 w-14 pt-0.5 ${SEV_STYLE[e.severity].text}`}>{e.type}</span>
            <span className={`text-[13px] leading-snug ${SEV_STYLE[e.severity].text}`}>{e.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
