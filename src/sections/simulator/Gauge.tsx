import { useMemo } from 'react';
import type { SimStatus } from '@/hooks/useSimulator';

interface GaugeProps {
  value: number;
  displayMin: number;
  displayMax: number;
  unit: string;
  label: string;
  sublabel?: string;
  thresholds?: { min: number; max: number };
  status: SimStatus;
  size?: number;
  decimals?: number;
}

const START = 135;
const SWEEP = 270;

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcPath(cx: number, cy: number, r: number, a0: number, a1: number) {
  const s = polar(cx, cy, r, a0);
  const e = polar(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
}

const STATUS_COLOR: Record<SimStatus, string> = {
  safe: 'var(--con-ok)',
  warn: 'var(--con-warn)',
  crit: 'var(--con-crit)',
};

export function Gauge({
  value,
  displayMin,
  displayMax,
  unit,
  label,
  sublabel,
  thresholds,
  status,
  size = 200,
  decimals = 1,
}: GaugeProps) {
  const clamped = Math.min(displayMax, Math.max(displayMin, value));
  const frac = (clamped - displayMin) / (displayMax - displayMin);
  const angle = START + frac * SWEEP;

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;

  const segments = useMemo(() => {
    if (!thresholds) return null;
    const toAngle = (v: number) => START + ((v - displayMin) / (displayMax - displayMin)) * SWEEP;
    const lowA = toAngle(displayMin);
    const loMin = toAngle(thresholds.min);
    const hiMax = toAngle(thresholds.max);
    const hiA = toAngle(displayMax);
    const outLow = arcPath(cx, cy, r - 10, lowA, Math.max(lowA, loMin - 0.6));
    const inRange = arcPath(cx, cy, r - 10, loMin, hiMax);
    const outHigh = arcPath(cx, cy, r - 10, Math.min(hiMax + 0.6, hiA), hiA);
    return { outLow, inRange, outHigh };
  }, [thresholds, displayMin, displayMax, cx, cy, r]);

  const needle = polar(cx, cy, r - 40, angle);

  return (
    <div className="flex flex-col items-center" role="img" aria-label={`${label}: ${value.toFixed(decimals)} ${unit}`}>
      <svg width={size} height={size * 0.78} viewBox={`0 0 ${size} ${size * 0.82}`} aria-hidden>
        {/* track */}
        <path d={arcPath(cx, cy, r, START, START + SWEEP)} fill="none" stroke="var(--con-border)" strokeWidth="10" strokeLinecap="round" />
        {/* threshold zones */}
        {segments && (
          <>
            <path d={segments.outLow} fill="none" stroke="rgba(248,113,113,0.5)" strokeWidth="3" />
            <path d={segments.inRange} fill="none" stroke="rgba(52,211,153,0.45)" strokeWidth="3" />
            <path d={segments.outHigh} fill="none" stroke="rgba(248,113,113,0.5)" strokeWidth="3" />
          </>
        )}
        {/* value arc */}
        <path
          d={arcPath(cx, cy, r, START, Math.max(START + 0.01, angle))}
          fill="none"
          stroke={STATUS_COLOR[status]}
          strokeWidth="10"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${STATUS_COLOR[status]})`, transition: 'stroke 0.3s ease' }}
        />
        {/* needle */}
        <line x1={cx} y1={cy} x2={needle.x} y2={needle.y} stroke="var(--con-text)" strokeWidth="2" opacity="0.85" />
        <circle cx={cx} cy={cy} r="5" fill="var(--con-text)" />
      </svg>
      <div className="-mt-8 text-center">
        <div className="font-mono-data text-4xl font-bold tabular-nums" style={{ color: STATUS_COLOR[status] }}>
          {value.toFixed(decimals)}
          <span className="text-lg font-medium text-[var(--con-dim)] ml-1">{unit}</span>
        </div>
        <div className="mt-1">
          <span className="console-chip console-chip-live">{label}</span>
          {sublabel && <span className="console-chip block mt-0.5 normal-case tracking-normal text-[10px]">{sublabel}</span>}
        </div>
      </div>
    </div>
  );
}
