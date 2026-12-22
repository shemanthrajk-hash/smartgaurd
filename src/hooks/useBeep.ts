import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Web-Audio alarm engine. Mimics the physical piezo buzzer:
 * two-tone square-wave beeps repeated while `active` is true.
 * The AudioContext is created lazily on the first user gesture,
 * as browsers require user activation before audible playback.
 */
export function useBeep() {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === 'suspended') {
      void ctxRef.current.resume();
    }
    setUnlocked(true);
    return ctxRef.current;
  }, []);

  const blip = useCallback((freq: number, startAt: number, dur: number) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(0.22, startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + dur + 0.02);
  }, []);

  /** One alarm cycle: beep-beep (the exact pattern the ESP32 drives on the piezo). */
  const cycle = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || mutedRef.current) return;
    const t = ctx.currentTime;
    blip(2093, t, 0.14);
    blip(2093, t + 0.22, 0.14);
    blip(1568, t + 0.44, 0.2);
  }, [blip]);

  /** Call once from any user gesture to unlock audio. */
  const unlock = useCallback(() => {
    ensureCtx();
  }, [ensureCtx]);

  /** Play a single confirmation chirp (NFC scan success). */
  const chirp = useCallback(() => {
    const ctx = ensureCtx();
    if (!ctx || mutedRef.current) return;
    const t = ctx.currentTime;
    blip(1318, t, 0.09);
    blip(1760, t + 0.1, 0.14);
  }, [blip, ensureCtx]);

  /** Play a tamper alarm (different tone pattern). */
  const tamperCycle = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || mutedRef.current) return;
    const t = ctx.currentTime;
    blip(880, t, 0.3);
    blip(880, t + 0.42, 0.3);
  }, [blip]);

  /** While `active`, the alarm repeats every 900 ms (hardware-style). */
  const setAlarm = useCallback(
    (active: boolean) => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (active) {
        ensureCtx();
        cycle();
        timerRef.current = window.setInterval(cycle, 900);
      }
    },
    [cycle, ensureCtx],
  );

  const setTamperAlarm = useCallback(
    (active: boolean) => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (active) {
        ensureCtx();
        tamperCycle();
        timerRef.current = window.setInterval(tamperCycle, 1200);
      }
    },
    [ensureCtx, tamperCycle],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      void ctxRef.current?.close();
    };
  }, []);

  return { muted, setMuted, unlocked, unlock, chirp, setAlarm, setTamperAlarm };
}
