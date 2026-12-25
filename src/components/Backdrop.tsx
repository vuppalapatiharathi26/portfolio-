import { useEffect, useRef } from 'react';

/** Full-page background: a tilted grid of dots that ripples gently, echoing the 3D stack. */
export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0;
    let h = 0;
    let frame = 0;

    const draw = (time: number) => {
      const color = getComputedStyle(canvas).color;
      const t = still.matches ? 0 : time / 1000;
      g.clearRect(0, 0, w, h);
      g.fillStyle = color;
      g.strokeStyle = color;
      const horizon = h * 0.3;
      const cols = 22;
      for (let row = 1; row <= 26; row++) {
        const depth = row / 26;
        const spread = w * (0.7 + depth * 1.3);
        const y = horizon + depth * depth * (h - horizon);
        g.globalAlpha = 0.08 + depth * 0.32;
        g.beginPath();
        for (let col = 0; col <= cols; col++) {
          const x = w / 2 + (col / cols - 0.5) * spread;
          const wave = Math.sin(col * 0.55 + row * 0.4 + t * 0.8) * 14 * depth;
          if (col === 0) g.moveTo(x, y + wave);
          else g.lineTo(x, y + wave);
          g.fillRect(x - 1, y + wave - 1, 1 + depth * 2, 1 + depth * 2);
        }
        g.lineWidth = 0.5;
        g.globalAlpha *= 0.4;
        g.stroke();
      }
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    };

    let last = 0;
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      // About 30 frames a second is enough for a slow ripple. Still frames keep theme colors current.
      if (time - last < (still.matches ? 500 : 33)) return;
      last = time;
      draw(time);
    };

    addEventListener('resize', resize);
    resize();
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="backdrop" aria-hidden="true" />;
}
