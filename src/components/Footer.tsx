import { useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { navLinks, profile, socials } from "@/data/portfolio";
import { getLenis } from "@/lib/scroll";
import Magnetic from "./motion/Magnetic";
import SplitReveal from "./motion/SplitReveal";
import TextHoverWordmark from "./motion/TextHoverWordmark";

const Footer = () => {
  const root = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  // Giant wordmark rises out of the floor as the footer scrolls in.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".ft-mark",
        { yPercent: 60 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } }
      );
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true }
  );

  const socialLinks = [
    { label: "GitHub", href: socials.github },
    { label: "LinkedIn", href: socials.linkedin },
    { label: "Medium", href: socials.medium },
    { label: "Email", href: `mailto:${socials.email}` },
    { label: "Resume", href: profile.resume },
  ];

  return (
    <footer ref={root} data-island="Let's talk" className="relative overflow-hidden border-t border-border bg-[hsl(var(--surface-deep))]">
      {pathname !== "/contact" && (
        <div className="shell pt-24 md:pt-36">
          <p className="label mb-6">( Next step )</p>
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <SplitReveal as="h2" mode="lines" onScroll className="display max-w-4xl text-4xl md:text-6xl lg:text-7xl">
              Have an idea? <span className="serif italic text-primary">Let's build</span> it together.
            </SplitReveal>
            <Magnetic strength={0.4}>
              <Link
                to="/contact"
                data-cursor="Say hi"
                className="flex h-36 w-36 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-out-expo hover:scale-105 md:h-44 md:w-44"
              >
                <span className="flex items-center gap-1 text-base font-medium">
                  Get in touch <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>
      )}

      <div className="shell mt-24 grid grid-cols-2 gap-10 border-t border-border pt-10 md:grid-cols-4">
        <div>
          <p className="label mb-4">Pages</p>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="link-draw text-sm text-foreground/80 hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-4">Elsewhere</p>
          <ul className="space-y-2">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm text-foreground/80 hover:text-foreground"
                >
                  <span className="link-draw">{s.label}</span>
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 md:col-span-1">
          <p className="label mb-4">Write or call</p>
          <a href={`mailto:${socials.email}`} className="link-draw break-all text-sm text-foreground/80 hover:text-foreground">
            {socials.email}
          </a>
          <a href={socials.phoneHref} className="link-draw mt-2 block w-fit text-sm text-foreground/80 hover:text-foreground">
            {socials.phone}
          </a>
          <p className="mt-4 text-sm text-muted-foreground">{profile.location}</p>
        </div>
        <div className="col-span-2 flex items-start md:col-span-1 md:justify-end">
          <button
            onClick={() => {
              const lenis = getLenis();
              if (lenis) lenis.scrollTo(0, { duration: 1.6 });
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-3 rounded-full border border-border px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-foreground/40 hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1" />
          </button>
        </div>
      </div>

      <div className="shell mt-16 flex items-center justify-between label">
        <span>© {year} {profile.shortName}. All rights reserved.</span>
        <span className="hidden md:inline">Designed & built with intent</span>
      </div>

      <div className="relative mt-2 overflow-hidden px-2 md:px-6">
        <div className="ft-mark -mb-[1vw]">
          <TextHoverWordmark text={profile.shortName.toUpperCase()} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
