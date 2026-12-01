import type Lenis from "lenis";

// Module-level handle so non-React code (route transitions, nav) can drive Lenis.
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

export const scrollToTop = (immediate = true) => {
  if (instance) instance.scrollTo(0, { immediate, force: true });
  else window.scrollTo(0, 0);
};
