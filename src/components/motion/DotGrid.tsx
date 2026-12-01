import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { themeHsl } from "@/lib/theme";
import { cn } from "@/lib/utils";

// Dotted glow field (Aceternity "Dotted Glow Background" / Animata "Interactive Grid"):
// a quiet dot lattice that twinkles, and lights up in the primary green around the pointer.
const DotGrid = ({ className, gap = 26 }: { className?: string; gap?: number }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    let w = 0;
    let h = 0;
    let dots: { x: number; y: number; phase: number; speed: number }[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap) dots.push({ x, y, phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random() * 1.2 });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      if (mouse.x < -999) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
    };
    window.addEventListener("pointermove", onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const reduced = prefersReducedMotion();
    const [ph, ps, pl] = themeHsl("--primary");
    const [fh, fs, fl] = themeHsl("--foreground");
    const R = 180;
    let raf = 0;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      for (const d of dots) {
        const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        const near = Math.max(0, 1 - dist / R);
        const twinkle = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.001 * d.speed + d.phase);
        const a = 0.1 + twinkle * 0.1 + near * 0.75;
        const size = 1.1 + near * 1.6;
        ctx.fillStyle =
          near > 0.02 ? `hsla(${ph}, ${ps}%, ${pl + 25 * (1 - near)}%, ${a})` : `hsla(${fh}, ${fs}%, ${fl}%, ${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (visible) draw(t);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [gap]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none block h-full w-full", className)} />;
};

export default DotGrid;
