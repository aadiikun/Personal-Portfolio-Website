import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile, socials } from "@/data/portfolio";
import { getLenis } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 36 } as const;

const useLocalTime = () => {
  const fmt = () =>
    new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const useIsDesktop = () => {
  const [desktop, setDesktop] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setDesktop(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desktop;
};

const ProgressRing = ({ value }: { value: number }) => {
  const r = 9;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative flex h-6 w-6 items-center justify-center" role="progressbar" aria-label="Reading progress" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <svg viewBox="0 0 24 24" className="absolute inset-0 -rotate-90">
        <circle cx="12" cy="12" r={r} fill="none" className="stroke-foreground/10" strokeWidth="2" />
        <circle
          cx="12"
          cy="12"
          r={r}
          fill="none"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value)}
        />
      </svg>
    </span>
  );
};

const Navbar = () => {
  const { pathname } = useLocation();
  const desktop = useIsDesktop();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deep, setDeep] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const time = useLocalTime();

  const pageName = navLinks.find((l) => l.path === pathname)?.label ?? "Lost";

  // Scroll state: mobile hides on scroll down; desktop collapses into the island.
  // The island also tracks reading progress and the section under the fold line.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 40);
      setDeep(y > window.innerHeight * 0.6);
      setHidden(y > 160 && y > last);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      let current = "";
      document.querySelectorAll<HTMLElement>("[data-island]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.45) current = el.dataset.island ?? "";
      });
      setSection(current);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setExpanded(false);
  }, [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const island = desktop && deep;
  const compact = island && !expanded;

  return (
    <>
      <motion.header
        className="pointer-events-none fixed inset-x-0 top-0 z-[80]"
        animate={{ y: !desktop && hidden && !open ? "-120%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="shell relative flex items-center justify-between py-5">
          <motion.div
            animate={{ opacity: island ? 0 : 1, y: island ? -12 : 0, filter: island ? "blur(6px)" : "blur(0px)" }}
            transition={{ duration: 0.5, ease: EASE }}
            className={cn(island ? "pointer-events-none" : "pointer-events-auto")}
          >
            <Link to="/" className="group -my-2 flex items-baseline gap-1 py-2 text-lg font-medium tracking-tight" aria-label="Home">
              <span className="roll">
                <span>{profile.shortName}</span>
                <span>{profile.fullName.split(" ")[0]}</span>
              </span>
              <span className="text-primary">●</span>
            </Link>
          </motion.div>

          {/* Dynamic Island (Skiper UI): collapses to page · section · progress, expands on hover/focus.
              Centred absolutely so it never drifts with the widths of its neighbours. */}
          <div className="pointer-events-none absolute inset-x-0 top-5 hidden justify-center md:flex">
            <motion.nav
              ref={navRef}
              layout
              transition={{ layout: SPRING }}
              style={{ borderRadius: 999 }}
              onMouseEnter={() => setExpanded(true)}
              onMouseLeave={() => setExpanded(false)}
              onFocusCapture={() => setExpanded(true)}
              onBlurCapture={(e) => {
                if (!navRef.current?.contains(e.relatedTarget as Node)) setExpanded(false);
              }}
              className={cn(
                "pointer-events-auto hidden items-center overflow-hidden border p-1 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 md:flex",
                scrolled || island ? "border-border bg-[hsl(var(--glass)/0.8)]" : "border-transparent bg-transparent",
                island && "shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]"
              )}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {compact ? (
                  <motion.div
                    key="island"
                    layout="position"
                    initial={{ opacity: 0, filter: "blur(6px)", scale: 0.9 }}
                    animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                    exit={{ opacity: 0, filter: "blur(6px)", scale: 0.9 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex h-9 items-center gap-3 pl-3 pr-1"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                    <span className="text-sm">{pageName}</span>
                    <AnimatePresence mode="popLayout" initial={false}>
                      {section && (
                        <motion.span
                          key={section}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="whitespace-nowrap text-sm text-foreground/50"
                        >
                          <span className="mr-3 text-foreground/25">/</span>
                          {section}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <ProgressRing value={progress} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="links"
                    layout="position"
                    initial={{ opacity: 0, filter: "blur(6px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex items-center gap-1"
                  >
                    {navLinks.map((link) => {
                      const active = pathname === link.path;
                      return (
                        <Link
                          key={link.path}
                          to={link.path}
                          className={cn(
                            "group relative rounded-full px-4 py-2 text-sm transition-colors duration-300",
                            active ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="nav-pill"
                              className="absolute inset-0 -z-10 rounded-full bg-foreground"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            />
                          )}
                          <span className="roll">
                            <span>{link.label}</span>
                            <span>{link.label}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.nav>
          </div>

          <motion.div
            animate={{ opacity: island ? 0 : 1, y: island ? -12 : 0, filter: island ? "blur(6px)" : "blur(0px)" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="hidden items-center gap-4 xl:flex"
          >
            <span className="label tabular-nums">IST {time}</span>
            <span className="flex items-center gap-2 label text-foreground/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to collaborations
            </span>
          </motion.div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="pointer-events-auto relative z-[85] flex h-11 items-center gap-3 rounded-full border border-border bg-[hsl(var(--glass)/0.75)] px-4 backdrop-blur-xl md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="label text-foreground">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-2.5 w-4">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-full bg-foreground transition-transform duration-500 ease-out-expo",
                  open && "translate-y-[5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-full bg-foreground transition-transform duration-500 ease-out-expo",
                  open && "-translate-y-[4px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[79] flex flex-col justify-between bg-[hsl(var(--surface))] px-5 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col">
              {navLinks.map((link, i) => (
                <div key={link.path} className="overflow-hidden border-b border-border">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                  >
                    <Link
                      to={link.path}
                      className={cn(
                        "flex items-baseline justify-between gap-4 py-4 text-[min(3rem,11vw)] font-medium tracking-tight",
                        pathname === link.path ? "text-primary" : "text-foreground"
                      )}
                    >
                      {link.label}
                      <span className="label">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={socials.medium} target="_blank" rel="noopener noreferrer">Medium</a>
              <a href={`mailto:${socials.email}`}>Email</a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
