import { createContext, useContext } from "react";

// `ready` flips once the preloader has cleared; `navCount` counts route changes.
// Hero animations read this to know when, and how late, to start.
type ReadyState = { ready: boolean; navCount: number };

export const ReadyContext = createContext<ReadyState>({ ready: true, navCount: 0 });

export const useReady = () => {
  const { ready, navCount } = useContext(ReadyContext);
  // First paint plays right after the preloader; later pages wait for the curtain.
  return { ready, introDelay: navCount === 0 ? 0.05 : 0.55 };
};
