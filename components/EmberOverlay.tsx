"use client";
import { useEffect, useRef } from "react";

/* Lightweight canvas-only ember particles — no WebGL */
export default function EmberOverlay() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = (canvas.width = canvas.offsetWidth * devicePixelRatio);
    let h = (canvas.height = canvas.offsetHeight * devicePixelRatio);
    const dpr = devicePixelRatio || 1;

    const N = 110;
    const parts = Array.from({ length: N }, () => spawn(w, h));

    function spawn(W: number, H: number) {
      return {
        x: Math.random() * W,
        y: H + Math.random() * H * 0.2,
        vx: (Math.random() - 0.5) * 0.25 * dpr,
        vy: -(0.25 + Math.random() * 0.6) * dpr,
        r: (0.6 + Math.random() * 1.6) * dpr,
        life: 0,
        max: 200 + Math.random() * 300,
        hue: 18 + Math.random() * 22,
      };
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "screen";
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx += (Math.random() - 0.5) * 0.04;
        p.life++;
        if (p.life > p.max || p.y < -10) Object.assign(p, spawn(w, h));
        const alpha = Math.max(0, 1 - p.life / p.max) * 0.9;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grad.addColorStop(0, `hsla(${p.hue}, 95%, 60%, ${alpha})`);
        grad.addColorStop(0.4, `hsla(${p.hue - 5}, 90%, 45%, ${alpha * 0.5})`);
        grad.addColorStop(1, `hsla(${p.hue - 10}, 90%, 30%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    tick();

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth * dpr;
      h = canvas.height = canvas.offsetHeight * dpr;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
      aria-hidden
    />
  );
}
