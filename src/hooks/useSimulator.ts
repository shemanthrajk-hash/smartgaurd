import { useCallback, useEffect, useRef, useState } from 'react';
import type { Medicine } from '@/data/content';

export type SimStatus = 'safe' | 'warn' | 'crit';

export interface SimEvent {
  id: number;
  time: string;
  type: 'TEMP' | 'HUMIDITY' | 'TAMPER' | 'NFC' | 'SYSTEM';
  severity: 'info' | 'warn' | 'crit' | 'ok';
  message: string;
}

export interface AmbientPreset {
  id: string;
  label: string;
  target: number;
  humidityTarget: number;
  note: string;
}

export const AMBIENT_PRESETS: AmbientPreset[] = [
  { id: 'coldroom', label: 'Cold room · stable', target: 4.2, humidityTarget: 48, note: 'Compressor cycling normally' },
  { id: 'icefail', label: 'Ice pack failing', target: 19.5, humidityTarget: 70, note: 'Coolant exhausted mid-route' },
  { id: 'hotsun', label: 'Hot truck / direct sun', target: 36, humidityTarget: 30, note: 'Non-AC vehicle, afternoon run' },
  { id: 'freezer', label: 'Ultra-cold freezer', target: -72, humidityTarget: 25, note: 'Dry-ice ultra-cold transport' },
];

const LOG_KEY = 'ccg-event-log-v1';

function loadLog(): SimEvent[] {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    if (raw) return JSON.parse(raw) as SimEvent[];
  } catch {
    /* ignore */
  }
  return [];
}

function persistLog(log: SimEvent[]) {
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(-80)));
  } catch {
    /* ignore */
  }
}

export function useSimulator(medicine: Medicine) {
  const [temp, setTemp] = useState(4.6);
  const [humidity, setHumidity] = useState(52);
  const [preset, setPreset] = useState<AmbientPreset>(AMBIENT_PRESETS[0]);
  const [thresholds, setThresholds] = useState({ min: medicine.tempMin, max: medicine.tempMax });
  const [tampered, setTampered] = useState(false);
  const [battery, setBattery] = useState(84);
  const [log, setLog] = useState<SimEvent[]>(loadLog);

  const tempRef = useRef(temp);
  const humRef = useRef(humidity);
  const critSinceRef = useRef<number | null>(null);
  const idRef = useRef(Date.now());
  const thresholdsRef = useRef(thresholds);
  thresholdsRef.current = thresholds;

  const addEvent = useCallback((type: SimEvent['type'], severity: SimEvent['severity'], message: string) => {
    idRef.current += 1;
    const evt: SimEvent = {
      id: idRef.current,
      time: new Date().toLocaleTimeString('en-GB', { hour12: false }),
      type,
      severity,
      message,
    };
    setLog((prev) => {
      const next = [...prev, evt].slice(-80);
      persistLog(next);
      return next;
    });
  }, []);

  // adopt the medicine's range when medicine changes
  useEffect(() => {
    setThresholds({ min: medicine.tempMin, max: medicine.tempMax });
    tempRef.current = (medicine.tempMin + medicine.tempMax) / 2 + 0.4;
    setTemp(tempRef.current);
    addEvent('SYSTEM', 'info', `Thresholds set for ${medicine.name} (${medicine.tempMin}°C to ${medicine.tempMax}°C)`);
  }, [medicine, addEvent]);

  // physics loop — 500 ms tick
  useEffect(() => {
    const id = window.setInterval(() => {
      const { min, max } = thresholdsRef.current;
      // temperature drifts toward the ambient target with sensor noise
      const pull = (preset.target - tempRef.current) * 0.055;
      const noise = (Math.random() - 0.5) * 0.5;
      tempRef.current = Math.round((tempRef.current + pull + noise) * 10) / 10;
      const hPull = (preset.humidityTarget - humRef.current) * 0.04;
      humRef.current = Math.round(Math.min(95, Math.max(10, humRef.current + hPull + (Math.random() - 0.5) * 1.4)) * 10) / 10;
      setTemp(tempRef.current);
      setHumidity(humRef.current);
      setBattery((b) => Math.max(5, Math.round((b - 0.008) * 100) / 100));

      // exposure event logging with hysteresis (enter after 4 s in crit, log exit once)
      const out = tempRef.current < min || tempRef.current > max;
      if (out) {
        if (critSinceRef.current === null) critSinceRef.current = Date.now();
        else if (Date.now() - critSinceRef.current > 4000) {
          critSinceRef.current = -1; // logged
          const dir = tempRef.current > max ? 'HIGH' : 'LOW';
          addEvent('TEMP', 'crit', `TEMP ${dir} · ${tempRef.current.toFixed(1)}°C outside ${min}–${max}°C · buzzer ON`);
        }
      } else if (critSinceRef.current !== null) {
        if (critSinceRef.current === -1) {
          addEvent('TEMP', 'ok', `Temperature recovered to ${tempRef.current.toFixed(1)}°C — chain restored`);
        }
        critSinceRef.current = null;
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [preset, addEvent]);

  const status: SimStatus =
    temp < thresholds.min || temp > thresholds.max ? 'crit' : temp - thresholds.min < 1 || thresholds.max - temp < 1 ? 'warn' : 'safe';

  const charge = useCallback(() => {
    setBattery(100);
    addEvent('SYSTEM', 'info', 'Battery charged to 100% via USB-C');
  }, [addEvent]);

  const clearLog = useCallback(() => {
    setLog([]);
    persistLog([]);
  }, []);

  return {
    temp,
    humidity,
    preset,
    setPreset,
    thresholds,
    setThresholds,
    tampered,
    setTampered,
    battery,
    charge,
    log,
    addEvent,
    clearLog,
    status,
  };
}
