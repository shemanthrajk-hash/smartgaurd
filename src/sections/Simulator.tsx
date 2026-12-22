import { useCallback, useEffect, useRef, useState } from 'react';
import { BellRing, BatteryCharging, Volume2, VolumeX } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { MEDICINES, TICKER_ITEMS, type Medicine } from '@/data/content';
import { useBeep } from '@/hooks/useBeep';
import { AMBIENT_PRESETS, useSimulator } from '@/hooks/useSimulator';
import { EventLog } from '@/sections/simulator/EventLog';
import { Gauge } from '@/sections/simulator/Gauge';
import { NfcPanel } from '@/sections/simulator/NfcPanel';
import { TempChart } from '@/sections/simulator/TempChart';

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker-wrap overflow-hidden border-y border-[var(--con-border)] bg-[rgba(34,211,238,0.03)]" aria-hidden>
      <div className="ticker-track flex w-max whitespace-nowrap py-2">
        {items.map((t, i) => (
          <span key={i} className="font-mono-data text-[11px] tracking-[0.12em] text-[var(--con-dim)] px-6 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-[var(--con-live)] inline-block" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Simulator() {
  const [medicine, setMedicine] = useState<Medicine>(MEDICINES[0]);
  const sim = useSimulator(medicine);
  const beep = useBeep();
  const sectionRef = useRef<HTMLElement>(null);

  const scanHandledRef = useRef(false);
  const handleScanned = useCallback(
    (m: Medicine) => {
      beep.chirp();
      sim.addEvent('NFC', 'info', `NFC audit · ${m.name} · range ${m.tempMin}–${m.tempMax}°C · exp ${m.expiryDate} · batch ${m.batch}`);
    },
    [beep, sim],
  );

  const selectMedicine = useCallback(
    (m: Medicine) => {
      setMedicine(m);
      scanHandledRef.current = false;
    },
    [],
  );

  // alarm wiring: critical temp takes priority over tamper siren
  useEffect(() => {
    if (beep.muted) {
      beep.setAlarm(false);
      return;
    }
    if (sim.status === 'crit') beep.setAlarm(true);
    else if (sim.tampered) beep.setTamperAlarm(true);
    else beep.setAlarm(false);
  }, [sim.status, sim.tampered, beep]);

  // unlock WebAudio on the first interaction anywhere in the console
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const unlock = () => beep.unlock();
    el.addEventListener('pointerdown', unlock, { capture: true });
    el.addEventListener('keydown', unlock, { capture: true });
    return () => {
      el.removeEventListener('pointerdown', unlock, { capture: true });
      el.removeEventListener('keydown', unlock, { capture: true });
    };
  }, [beep]);

  const span = Math.max(6, medicine.tempMax - medicine.tempMin);
  const dispMin = Math.floor((medicine.tempMin - span) / 5) * 5;
  const dispMax = Math.ceil((medicine.tempMax + span) / 5) * 5;
  const humStatus = sim.humidity > medicine.humidityMax ? 'crit' : sim.humidity > medicine.humidityMax - 8 ? 'warn' : 'safe';

  return (
    <section id="simulator" ref={sectionRef} className="scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-20 sm:pt-28 pb-10">
        <p className="micro-label text-accent mb-4 reveal">Interactive demo · Digital twin of the unit</p>
        <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight max-w-3xl reveal">
          Stress-test the guardian. Cross the line — <span className="text-accent">hear it protest.</span>
        </h2>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed reveal">
          This console mirrors the firmware running on our ESP32-S3. Pick a transport scenario, drag the thresholds,
          tap the NFC tag — the buzzer you hear is the same two-tone pattern the physical piezo plays.
        </p>
      </div>

      <div className="console-root border-y border-[var(--con-border)]">
        <div className="relative mx-auto max-w-7xl px-3 sm:px-6 py-6 sm:py-10">
          {/* console header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span className="led led-live" aria-hidden />
              <span className="console-chip console-chip-live">LIVE UNIT · CCG-01 · ESP32-S3</span>
              <span className="console-chip hidden sm:inline">SHT31 @ 0x44 · PN532 @ 0x24</span>
            </div>
            <div className="flex items-center gap-2">
              {!beep.unlocked && (
                <span className="console-chip text-[var(--con-warn)] hidden md:inline">sound unlocks on first tap</span>
              )}
              <button
                onClick={() => beep.setMuted(!beep.muted)}
                aria-pressed={beep.muted}
                aria-label={beep.muted ? 'Unmute buzzer' : 'Mute buzzer'}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--con-border)] text-[var(--con-text)] hover:bg-[var(--con-panel-2)] active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--con-live)]"
              >
                {beep.muted ? <VolumeX size={17} aria-hidden /> : <Volume2 size={17} aria-hidden />}
              </button>
            </div>
          </div>

          <div className="console-panel overflow-hidden mb-5">
            <Ticker />
          </div>

          {/* alert banner */}
          {(sim.status === 'crit' || sim.tampered) && (
            <div className="alert-banner rounded-xl px-4 py-3 mb-5 flex items-center gap-3" role="alert">
              <BellRing size={18} className="shrink-0 animate-[led-pulse_1s_ease-in-out_infinite]" aria-hidden />
              <p className="font-mono-data text-sm font-bold tracking-wide">
                {sim.status === 'crit'
                  ? `⚠ TEMPERATURE LIMIT EXCEEDED — ${sim.temp.toFixed(1)}°C OUTSIDE ${sim.thresholds.min}–${sim.thresholds.max}°C · BUZZER ACTIVE`
                  : '⚠ TAMPER DETECTED — SEAL INTEGRITY COMPROMISED · SIREN ACTIVE'}
              </p>
            </div>
          )}

          <div className="grid gap-4 lg:grid-cols-12">
            {/* left: gauges + controls */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="console-panel p-4 sm:p-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="console-chip console-chip-live">SENSOR ARRAY</span>
                  <span className={`led ${sim.status === 'crit' ? 'led-crit' : sim.status === 'warn' ? 'led-warn' : ''}`} aria-hidden />
                </div>
                <Gauge
                  value={sim.temp}
                  displayMin={dispMin}
                  displayMax={dispMax}
                  unit="°C"
                  label="Core temperature"
                  sublabel={medicine.name}
                  thresholds={sim.thresholds}
                  status={sim.status}
                  size={210}
                />
                <div className="mt-4 pt-4 border-t border-[var(--con-border)] flex items-center justify-between">
                  <div>
                    <p className="console-chip">RELATIVE HUMIDITY</p>
                    <p className="font-mono-data text-2xl font-bold mt-1" style={{ color: humStatus === 'crit' ? 'var(--con-crit)' : humStatus === 'warn' ? 'var(--con-warn)' : 'var(--con-ok)' }}>
                      {sim.humidity.toFixed(1)}<span className="text-sm text-[var(--con-dim)]"> %</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="console-chip">LIMIT</p>
                    <p className="font-mono-data text-sm mt-1 text-[var(--con-dim)]">≤ {medicine.humidityMax}%</p>
                  </div>
                </div>
              </div>

              {/* thresholds */}
              <div className="console-panel p-4 sm:p-5">
                <p className="console-chip console-chip-live mb-4">SAFE RANGE · DUAL THRESHOLD</p>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between mb-2">
                      <label htmlFor="th-min" className="console-chip">MIN °C</label>
                      <span className="font-mono-data text-sm font-bold text-[var(--con-ok)]">{sim.thresholds.min}°C</span>
                    </div>
                    <Slider
                      id="th-min"
                      min={dispMin}
                      max={sim.thresholds.max - 1}
                      step={1}
                      value={[sim.thresholds.min]}
                      onValueChange={([v]) => sim.setThresholds((t) => ({ ...t, min: v }))}
                      aria-label="Minimum safe temperature"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <label htmlFor="th-max" className="console-chip">MAX °C</label>
                      <span className="font-mono-data text-sm font-bold text-[var(--con-ok)]">{sim.thresholds.max}°C</span>
                    </div>
                    <Slider
                      id="th-max"
                      min={sim.thresholds.min + 1}
                      max={dispMax}
                      step={1}
                      value={[sim.thresholds.max]}
                      onValueChange={([v]) => sim.setThresholds((t) => ({ ...t, max: v }))}
                      aria-label="Maximum safe temperature"
                    />
                  </div>
                </div>
              </div>

              {/* environment preset */}
              <div className="console-panel p-4 sm:p-5">
                <p className="console-chip console-chip-live mb-3">TRANSPORT SCENARIO</p>
                <div className="grid grid-cols-2 gap-2">
                  {AMBIENT_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        sim.setPreset(p);
                        sim.addEvent('SYSTEM', 'info', `Scenario: ${p.label} — ${p.note}`);
                      }}
                      aria-pressed={p.id === sim.preset.id}
                      className={`min-h-[44px] px-3 py-2.5 rounded-xl text-left text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--con-live)] ${
                        p.id === sim.preset.id
                          ? 'bg-[rgba(34,211,238,0.14)] text-[var(--con-live)] border border-[rgba(34,211,238,0.5)]'
                          : 'bg-[var(--con-panel-2)] text-[var(--con-dim)] hover:text-[var(--con-text)] border border-[var(--con-border)]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <p className="console-chip mt-3 normal-case tracking-normal text-[11px]">{sim.preset.note}</p>

                {/* tamper */}
                <div className="mt-4 pt-4 border-t border-[var(--con-border)] flex items-center justify-between gap-3">
                  <div>
                    <p className="console-chip">SEAL INTEGRITY</p>
                    <p className={`text-xs font-semibold mt-1 ${sim.tampered ? 'text-[var(--con-crit)]' : 'text-[var(--con-ok)]'}`}>
                      {sim.tampered ? 'BROKEN — reed switch open' : 'Intact · reed switch closed'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const next = !sim.tampered;
                      sim.setTampered(next);
                      sim.addEvent('TAMPER', next ? 'crit' : 'ok', next ? 'Seal broken — unauthorised box opening detected' : 'Seal restored — integrity re-confirmed');
                    }}
                    aria-pressed={sim.tampered}
                    className={`h-11 px-4 rounded-full text-xs font-bold font-mono-data tracking-wide transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--con-live)] ${
                      sim.tampered
                        ? 'bg-[rgba(248,113,113,0.18)] text-[var(--con-crit)] border border-[rgba(248,113,113,0.5)]'
                        : 'bg-[var(--con-panel-2)] text-[var(--con-dim)] border border-[var(--con-border)] hover:text-[var(--con-text)]'
                    }`}
                  >
                    {sim.tampered ? 'RESET SEAL' : 'BREAK SEAL'}
                  </button>
                </div>

                {/* battery */}
                <div className="mt-4 pt-4 border-t border-[var(--con-border)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="console-chip">BATTERY · Li-Po 3.7 V</span>
                    <span className="font-mono-data text-xs font-bold text-[var(--con-ok)]">{sim.battery.toFixed(0)}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--con-panel-2)] overflow-hidden border border-[var(--con-border)]" aria-hidden>
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${sim.battery}%`,
                        background: sim.battery < 20 ? 'var(--con-crit)' : sim.battery < 50 ? 'var(--con-warn)' : 'var(--con-ok)',
                      }}
                    />
                  </div>
                  <button
                    onClick={sim.charge}
                    className="mt-3 inline-flex items-center gap-2 h-10 px-4 rounded-full border border-[var(--con-border)] text-xs font-medium text-[var(--con-text)] hover:bg-[var(--con-panel-2)] active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--con-live)]"
                  >
                    <BatteryCharging size={14} aria-hidden /> Recharge via USB-C
                  </button>
                </div>
              </div>
            </div>

            {/* center: chart */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="console-panel p-4 sm:p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="console-chip console-chip-live">THERMAL HISTORY · 2 MIN WINDOW</span>
                  <span className={`font-mono-data text-xs font-bold ${sim.status === 'crit' ? 'text-[var(--con-crit)]' : sim.status === 'warn' ? 'text-[var(--con-warn)]' : 'text-[var(--con-ok)]'}`}>
                    {sim.status === 'crit' ? '● CRITICAL' : sim.status === 'warn' ? '● NEARING LIMIT' : '● IN RANGE'}
                  </span>
                </div>
                <div className="flex-1 min-h-[220px]">
                  <TempChart temp={sim.temp} min={sim.thresholds.min} max={sim.thresholds.max} />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[
                    { k: 'CURRENT', v: `${sim.temp.toFixed(1)}°C` },
                    { k: 'SAFE BAND', v: `${sim.thresholds.min}–${sim.thresholds.max}°C` },
                    { k: 'AMBIENT', v: `${sim.preset.target.toFixed(1)}°C` },
                  ].map((s) => (
                    <div key={s.k} className="rounded-lg bg-[var(--con-panel-2)] border border-[var(--con-border)] py-2.5 px-1">
                      <p className="console-chip">{s.k}</p>
                      <p className="font-mono-data text-sm font-bold mt-1 text-[var(--con-text)]">{s.v}</p>
                    </div>
                  ))}
                </div>
                <p className="console-chip mt-4 normal-case tracking-normal text-[11px] leading-relaxed">
                  Try “Ice pack failing” and watch the trace climb through the red band — the buzzer fires the moment
                  the line crosses MAX, and the event is written to the log below.
                </p>
              </div>
              <div className="console-panel-2 p-4 flex items-center gap-4">
                <span className="led led-live shrink-0" aria-hidden />
                <p className="text-sm text-[var(--con-dim)] leading-relaxed">
                  <strong className="text-[var(--con-text)] font-semibold">Zero-cloud promise:</strong> everything on this
                  panel — thresholds, events, NFC records — lives and computes on the device itself. Pull the router
                  plug; the guardian never notices.
                </p>
              </div>
            </div>

            {/* right: NFC */}
            <div className="lg:col-span-3">
              <NfcPanel medicine={medicine} onSelect={selectMedicine} onScanned={handleScanned} />
            </div>
          </div>

          {/* event log */}
          <div className="mt-4">
            <EventLog log={sim.log} onClear={sim.clearLog} />
          </div>
        </div>
      </div>
    </section>
  );
}
