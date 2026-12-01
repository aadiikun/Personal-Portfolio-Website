import { useEffect, useState, type ReactNode } from "react";
import { navLinks } from "@/data/portfolio";

// Route curtain. The new page mounts immediately underneath a solid panel that
// carries its name; the panel then lifts away. It is a CSS keyframe animation
// (compositor-driven), so a busy main thread or a throttled tab can slow it but
// never strand the visitor behind it — and nothing waits on it to finish.
const PageTransition = ({ children, path, curtain }: { children: ReactNode; path: string; curtain: boolean }) => {
  const [done, setDone] = useState(!curtain);
  const name = navLinks.find((l) => l.path === path)?.label ?? "Lost";

  // Belt and braces: drop the curtain even if `animationend` never arrives
  // (background tabs can skip it). 0.32s delay + 0.85s lift, plus headroom.
  useEffect(() => {
    if (done) return;
    const id = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(id);
  }, [done]);

  return (
    <div>
      {children}
      {!done && (
        <div aria-hidden className="page-curtain" onAnimationEnd={(e) => e.target === e.currentTarget && setDone(true)}>
          <span className="page-curtain-label serif text-4xl italic text-foreground md:text-6xl">
            {name}
            <span className="text-primary">.</span>
          </span>
        </div>
      )}
    </div>
  );
};

export default PageTransition;
