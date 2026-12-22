import { useEffect, useRef } from 'react';

interface TempChartProps {
  temp: number;
  min: number;
  max: number;
  seconds?: number;
  height?: number;
}

const MAX_POINTS = 240; // 2 minutes at 500 ms tick

/** Live scrolling temperature strip-chart drawn on canvas. */
export function TempChart({ temp, min, max, height = 190 }: TempChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bufferRef = useRef<number[]>([]);
  const latestRef = useRef(temp);

  useEffect(() => {
    latestRef.current = temp;
    const buf = bufferRef.current;
    buf.push(temp);
    if (buf.length > MAX_POINTS) buf.shift();
  }, [temp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = height;
      if (canvas.width !== w * dpr) canvas.width = w * dpr;
      if (canvas.height !== h * dpr) canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const buf = bufferRef.current;
      const lo = Math.min(min, ...buf) - 2;
      const hi = Math.max(max, ...buf) + 2;
      const y = (v: number) => h - ((v - lo) / (hi - lo)) * (h - 24) - 12;
      const x = (i: number) => (i / (MAX_POINTS - 1)) * w;

      // grid
      ctx.strokeStyle = 'var(--con-border)';
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const gy = 12 + ((h - 24) / 4) * g;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // critical bands
      ctx.fillStyle = 'rgba(248,113,113,0.07)';
      ctx.fillRect(0, 0, w, y(max));
      ctx.fillRect(0, y(min), w, h - y(min));

      // threshold lines
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'var(--con-ok)';
      ctx.beginPath();
      ctx.moveTo(0, y(max));
      ctx.lineTo(w, y(max));
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, y(min));
      ctx.lineTo(w, y(min));
      ctx.stroke();
      ctx.setLineDash([]);

      if (buf.length > 1) {
        // area fill
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, 'rgba(34,211,238,0.28)');
        grad.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.beginPath();
        buf.forEach((v, i) => {
          const px = x(MAX_POINTS - buf.length + i);
          if (i === 0) ctx.moveTo(px, y(v));
          else ctx.lineTo(px, y(v));
        });
        ctx.lineTo(x(MAX_POINTS - 1), h);
        ctx.lineTo(x(MAX_POINTS - buf.length), h);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // line
        ctx.beginPath();
        buf.forEach((v, i) => {
          const px = x(MAX_POINTS - buf.length + i);
          if (i === 0) ctx.moveTo(px, y(v));
          else ctx.lineTo(px, y(v));
        });
        ctx.strokeStyle = 'var(--con-live)';
        ctx.lineWidth = 1.8;
        ctx.shadowColor = 'rgba(34,211,238,0.6)';
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // live dot
        const lastY = y(buf[buf.length - 1]);
        ctx.beginPath();
        ctx.arc(w - 2, lastY, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = 'var(--con-live)';
        ctx.fill();
      }

      // threshold labels
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'var(--con-ok)';
      ctx.fillText(`MAX ${max.toFixed(0)}°C`, 6, Math.max(10, y(max) - 4));
      ctx.fillText(`MIN ${min.toFixed(0)}°C`, 6, Math.min(h - 4, y(min) + 12));

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [min, max, height]);

  return (
    <div>
      <canvas ref={canvasRef} className="w-full block" style={{ height }} aria-label="Live temperature trend chart" role="img" />
    </div>
  );
}
