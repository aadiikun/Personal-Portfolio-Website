import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { projectCategories, projects } from "@/data/portfolio";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/motion/SpotlightCard";
import SplitReveal from "@/components/motion/SplitReveal";
import CaseStudies from "@/components/CaseStudies";
import ProjectModal, { ProjectLinks } from "@/components/ProjectModal";
import { ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import ScrambleText from "@/components/motion/ScrambleText";

const EASE = [0.16, 1, 0.3, 1] as const;

type FilterBarProps = { id: string; active: string; counts: Record<string, number>; onSelect: (cat: string) => void };

// Pill group with a spring-driven active indicator that slides between options.
const FilterBar = ({ id, active, counts, onSelect }: FilterBarProps) => (
  <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-[hsl(var(--glass)/0.85)] p-1 shadow-2xl shadow-black/50 backdrop-blur-xl [scrollbar-width:none]">
    {projectCategories.map((cat) => {
      const on = active === cat;
      return (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          aria-pressed={on}
          className={cn(
            "relative z-0 flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors duration-300",
            on ? "text-primary-foreground" : "text-foreground/65 hover:text-foreground"
          )}
        >
          {on && (
            <motion.span
              layoutId={`filter-pill-${id}`}
              className="absolute inset-0 -z-10 rounded-full bg-primary"
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
            />
          )}
          {cat}
          <span className={cn("font-mono text-[11px]", on ? "text-primary-foreground/70" : "text-muted-foreground")}>
            {counts[cat]}
          </span>
        </button>
      );
    })}
  </div>
);

const Projects = () => {
  const [active, setActive] = useState("All");

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, []);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  const [openTitle, setOpenTitle] = useState<string | null>(null);
  const openProject = projects.find((p) => p.title === openTitle) ?? null;
  const closeModal = useCallback(() => setOpenTitle(null), []);

  // A floating dock takes over once the inline filter scrolls away,
  // and only while the grid is on screen.
  const inlineRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [inlineGone, setInlineGone] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);

  useEffect(() => {
    const a = new IntersectionObserver(([e]) => setInlineGone(!e.isIntersecting && e.boundingClientRect.top < 0));
    const b = new IntersectionObserver(([e]) => setGridVisible(e.isIntersecting), { rootMargin: "0px 0px -30% 0px" });
    if (inlineRef.current) a.observe(inlineRef.current);
    if (gridRef.current) b.observe(gridRef.current);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  const select = (cat: string) => {
    setActive(cat);
    if (inlineGone && inlineRef.current) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(inlineRef.current, { offset: -110, duration: 1.2 });
      else inlineRef.current.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => ScrollTrigger.refresh(), 700);
  };

  return (
    <>
      <PageHeader
        eyebrow="Index of work"
        title="My"
        accent="Projects."
        aside={
          <div className="flex items-end gap-4">
            <span className="display text-6xl tabular-nums">{projects.length}</span>
            <span className="label pb-2">
              Builds across
              <br />
              {projectCategories.length - 1} disciplines
            </span>
          </div>
        }
      >
        <p className="text-xl leading-relaxed text-foreground/75 md:text-2xl">
          A showcase of practical systems, prototypes and deployable solutions in AI & data.
        </p>
      </PageHeader>

      <CaseStudies />

      <section data-island="Builds" className="shell pb-24 pt-20 md:pt-28">
        <div className="mb-14 grid gap-6 md:grid-cols-12">
          <ScrambleText className="label md:col-span-4 block" text="( 02 ) — Builds & experiments" />
          <SplitReveal as="h2" mode="lines" onScroll className="display text-4xl md:col-span-8 md:text-5xl lg:text-6xl">
            Built in the <span className="serif italic text-primary">open</span>
          </SplitReveal>
        </div>

        <div ref={inlineRef} className="mb-10 flex justify-center">
          <FilterBar id="inline" active={active} counts={counts} onSelect={select} />
        </div>

        <motion.div ref={gridRef} layout className="focus-group grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)", transition: { duration: 0.25 } }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 2) * 0.08 }}
              >
                <SpotlightCard className="focus-item group flex h-full flex-col p-7 md:p-9">
                  {project.flagship && <span className="border-trail" aria-hidden />}
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-3">
                      <motion.span layoutId={`cat-${project.title}`} className="label text-primary">
                        {project.category}
                      </motion.span>
                      {project.flagship && (
                        <span className="rounded-full border border-primary/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                          Flagship
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(projects.indexOf(project) + 1).padStart(2, "0")} / {projects.length}
                    </span>
                  </div>

                  <button
                    onClick={() => setOpenTitle(project.title)}
                    data-cursor="Expand"
                    className="mt-10 flex flex-1 flex-col text-left"
                    aria-label={`Read more about ${project.title}`}
                  >
                    <motion.h3 layoutId={`title-${project.title}`} className="text-xl leading-[1.1] md:text-[1.65rem]">
                      {project.title}
                    </motion.h3>
                    <p className="mt-4 line-clamp-3 leading-relaxed text-foreground/60">{project.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-foreground/50 transition-colors group-hover:text-primary">
                      <Plus className="h-3.5 w-3.5 transition-transform duration-500 ease-out-expo group-hover:rotate-90" /> Read more
                    </span>
                  </button>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-border pt-6">
                    <ProjectLinks project={project} />
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {openProject && (
          <ProjectModal
            key={openProject.title}
            project={openProject}
            index={projects.indexOf(openProject)}
            total={projects.length}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {inlineGone && gridVisible && (
          <motion.div
            className="fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <FilterBar id="dock" active={active} counts={counts} onSelect={select} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
