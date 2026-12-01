import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { getLenis } from "@/lib/scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="flex items-center gap-3">
    <a
      href={project.code}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View code for ${project.title}`}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm transition-colors hover:border-foreground/40"
    >
      <Github className="h-4 w-4" /> Code
    </a>
    {project.demo && (
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View demo for ${project.title}`}
        className="group/demo inline-flex h-10 items-center gap-2 rounded-full bg-foreground pl-4 pr-1.5 text-sm font-medium text-background"
      >
        Demo
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-out-expo group-hover/demo:rotate-45">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </a>
    )}
  </div>
);

type Props = { project: Project; index: number; total: number; onClose: () => void };

// Expandable card (Aceternity "Expandable Cards"): the card's title and label
// morph into a centred panel holding the full write-up.
const ProjectModal = ({ project, index, total, onClose }: Props) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.body.style.overflow = "";
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[85] flex items-end justify-center p-3 md:items-center md:p-8" role="dialog" aria-modal="true" aria-label={project.title}>
      <motion.div
        className="absolute inset-0 bg-background/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
      />

      <motion.div
        className="relative flex max-h-[88svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/60"
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {project.flagship && <span className="border-trail" aria-hidden />}
        <div data-lenis-prevent className="overflow-y-auto p-7 md:p-12">
          <div className="flex items-center justify-between">
            <motion.span layoutId={`cat-${project.title}`} className="label text-primary">
              {project.category}
            </motion.span>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")} / {total}
              </span>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-500 ease-out-expo hover:rotate-90 hover:border-foreground/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <motion.h3 layoutId={`title-${project.title}`} className="mt-10 text-2xl leading-[1.08] md:text-4xl">
            {project.title}
          </motion.h3>

          <motion.p
            className="mt-6 text-lg leading-relaxed text-foreground/70"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
          >
            {project.description}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            {project.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </motion.div>

          <div className="mt-10 border-t border-border pt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

export default ProjectModal;
