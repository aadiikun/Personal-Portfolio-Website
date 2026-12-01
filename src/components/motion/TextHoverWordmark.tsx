import { useEffect, useId, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

// x.ai-style wordmark (Aceternity "Text Hover Effect"): an outlined word that
// draws itself in, then reveals a phosphor-green gradient stroke wherever the pointer is.
const TextHoverWordmark = ({ text, className }: { text: string; className?: string }) => {
  const svg = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/:/g, "");
  const [pos, setPos] = useState({ cx: "50%", cy: "50%" });
  const [hovered, setHovered] = useState(false);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setDrawn(true);
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ cx: `${((e.clientX - r.left) / r.width) * 100}%`, cy: `${((e.clientY - r.top) / r.height) * 100}%` });
  };

  const textProps = {
    x: "50%",
    y: "54%",
    textAnchor: "middle" as const,
    dominantBaseline: "middle" as const,
    fontSize: 92,
    fontWeight: 600,
    letterSpacing: -4,
    style: { fontFamily: "Geist, ui-sans-serif, sans-serif" },
  };

  return (
    <svg
      ref={svg}
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full select-none", className)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={onMove}
      aria-label={text}
      role="img"
    >
      <defs>
        <linearGradient id={`grad-${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0">
          <stop offset="0%" style={{ stopColor: "hsl(var(--primary-deep))" }} />
          <stop offset="45%" style={{ stopColor: "hsl(var(--primary-bright))" }} />
          <stop offset="100%" style={{ stopColor: "hsl(var(--primary))" }} />
        </linearGradient>
        <radialGradient id={`reveal-${uid}`} gradientUnits="userSpaceOnUse" r="22%" cx={pos.cx} cy={pos.cy}>
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        <mask id={`mask-${uid}`}>
          <rect x="0" y="0" width="100%" height="100%" fill={`url(#reveal-${uid})`} />
        </mask>
      </defs>

      {/* faint resting outline */}
      <text {...textProps} className="fill-foreground/[0.03] stroke-foreground/[0.12]" strokeWidth="0.3">
        {text}
      </text>

      {/* one-time stroke draw */}
      <text
        {...textProps}
        fill="transparent"
        className="stroke-foreground/[0.35]"
        strokeWidth="0.3"
        style={{
          ...textProps.style,
          strokeDasharray: 1000,
          strokeDashoffset: drawn ? 0 : 1000,
          transition: "stroke-dashoffset 4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {text}
      </text>

      {/* gradient stroke revealed under the pointer */}
      <text
        {...textProps}
        fill="transparent"
        stroke={`url(#grad-${uid})`}
        strokeWidth="0.6"
        mask={`url(#mask-${uid})`}
        style={{ ...textProps.style, opacity: hovered ? 1 : 0, transition: "opacity 0.4s" }}
      >
        {text}
      </text>
    </svg>
  );
};

export default TextHoverWordmark;
