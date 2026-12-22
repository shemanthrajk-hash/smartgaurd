import { useState } from 'react';
import { CalendarClock, FlaskConical, Nfc, Pill, RefreshCw, Syringe, TestTube, Thermometer } from 'lucide-react';
import { MEDICINES, type Medicine } from '@/data/content';

const ICONS = { vial: TestTube, syringe: Syringe, capsule: Pill, ampoule: FlaskConical } as const;

function fmtDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

interface NfcPanelProps {
  medicine: Medicine;
  onSelect: (m: Medicine) => void;
  onScanned: (m: Medicine) => void;
}

export function NfcPanel({ medicine, onSelect, onScanned }: NfcPanelProps) {
  const [scanning, setScanning] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const startScan = () => {
    if (scanning) return;
    setScanning(true);
    setRevealed(false);
    window.setTimeout(() => {
      setScanning(false);
      setRevealed(true);
      onScanned(medicine);
    }, 1250);
  };

  const Icon = ICONS[medicine.icon];
  const expiring = medicine.expiryDaysLeft <= 60;

  return (
    <div className="console-panel p-4 sm:p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="console-chip console-chip-live flex items-center gap-2">
          <Nfc size={13} aria-hidden /> NFC · PN532
        </span>
        <span className="console-chip">TAG 04 / NDEF</span>
      </div>

      {/* medicine selector */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Medicine on tag">
        {MEDICINES.map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={m.id === medicine.id}
            onClick={() => {
              onSelect(m);
              setRevealed(false);
            }}
            className={`h-9 px-3 rounded-full text-xs font-medium font-mono-data transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--con-live)] ${
              m.id === medicine.id
                ? 'bg-[var(--con-live)] text-[var(--con-panel)] font-bold'
                : 'bg-[var(--con-panel-2)] text-[var(--con-dim)] hover:text-[var(--con-text)] border border-[var(--con-border)]'
            }`}
          >
            {m.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* scan pad */}
      <button
        onClick={startScan}
        disabled={scanning}
        aria-label={`Scan NFC tag to read ${medicine.name} details`}
        className="relative overflow-hidden rounded-xl border-2 border-dashed border-[var(--con-border)] min-h-[128px] grid place-items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--con-live)] disabled:cursor-wait hover:border-[var(--con-live)] transition-colors"
      >
        {scanning && (
          <span className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[rgba(34,211,238,0.25)] to-transparent scan-sweep" aria-hidden />
        )}
        <span className="flex flex-col items-center gap-2 text-center px-4">
          <Nfc size={30} className={scanning ? 'text-[var(--con-live)]' : 'text-[var(--con-dim)] group-hover:text-[var(--con-live)]'} aria-hidden />
          <span className="console-chip text-[11px]">{scanning ? 'READING NDEF RECORD…' : revealed ? 'TAG READ OK · TAP TO RE-SCAN' : 'TAP TO SCAN MEDICINE TAG'}</span>
        </span>
      </button>

      {/* scanned card */}
      {revealed && (
        <div className="console-panel-2 p-4 animate-[fade-up_0.4s_ease-out]" role="status">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-10 h-10 rounded-lg bg-[rgba(34,211,238,0.12)] text-[var(--con-live)]">
                <Icon size={18} aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-[15px] leading-tight">{medicine.name}</p>
                <p className="text-xs text-[var(--con-dim)]">{medicine.generic}</p>
              </div>
            </div>
            <span
              className={`shrink-0 px-2 py-1 rounded-md font-mono-data text-[10px] font-bold tracking-wider ${
                expiring ? 'bg-[rgba(251,191,36,0.15)] text-[var(--con-warn)]' : 'bg-[rgba(52,211,153,0.15)] text-[var(--con-ok)]'
              }`}
            >
              {expiring ? 'EXPIRING' : 'STABLE'}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
            <div className="rounded-lg bg-[var(--con-panel)] border border-[var(--con-border)] p-2.5">
              <dt className="console-chip flex items-center gap-1"><Thermometer size={11} aria-hidden /> TEMP RANGE</dt>
              <dd className="font-mono-data font-bold text-base mt-1 text-[var(--con-live)]">
                {medicine.tempMin}°C – {medicine.tempMax}°C
              </dd>
            </div>
            <div className="rounded-lg bg-[var(--con-panel)] border border-[var(--con-border)] p-2.5">
              <dt className="console-chip flex items-center gap-1"><CalendarClock size={11} aria-hidden /> EXPIRY DATE</dt>
              <dd className="font-mono-data font-bold text-base mt-1">{fmtDate(medicine.expiryDate)}</dd>
              <dd className={`text-[11px] font-medium mt-0.5 ${expiring ? 'text-[var(--con-warn)]' : 'text-[var(--con-dim)]'}`}>
                {medicine.expiryDaysLeft} days left
              </dd>
            </div>
            <div className="col-span-2 rounded-lg bg-[var(--con-panel)] border border-[var(--con-border)] p-2.5 flex items-center justify-between gap-2">
              <div>
                <dt className="console-chip">BATCH</dt>
                <dd className="font-mono-data text-xs mt-0.5">{medicine.batch}</dd>
              </div>
              <div className="text-right">
                <dt className="console-chip">FORM</dt>
                <dd className="text-xs mt-0.5">{medicine.form}</dd>
              </div>
            </div>
          </dl>

          <p className="mt-3 text-xs leading-relaxed text-[var(--con-dim)]">{medicine.storageNote}</p>

          <button
            onClick={startScan}
            disabled={scanning}
            className="mt-3 inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[var(--con-live)] text-[var(--con-panel)] text-sm font-bold active:scale-[0.97] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60"
          >
            <RefreshCw size={14} aria-hidden /> Scan again
          </button>
        </div>
      )}
    </div>
  );
}
