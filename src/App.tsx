import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SmoothScroll from "./components/motion/SmoothScroll";
import Cursor from "./components/motion/Cursor";
import Preloader from "./components/motion/Preloader";
import PageTransition from "./components/motion/PageTransition";
import { ReadyContext } from "./components/motion/ReadyContext";
import { ScrollTrigger } from "./lib/gsap";
import { scrollToTop } from "./lib/scroll";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";
import Writing from "./pages/Writing";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Shell = () => {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  // Count route changes synchronously during render, so the very first render of
  // a new page already knows it arrived by navigation (curtain + later intro).
  const nav = useRef({ path: location.pathname, count: 0 });
  if (nav.current.path !== location.pathname) {
    nav.current = { path: location.pathname, count: nav.current.count + 1 };
  }
  const navCount = nav.current.count;

  // New page starts at the top before it paints, then ScrollTrigger re-measures.
  useLayoutEffect(() => {
    scrollToTop();
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [location.pathname]);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  return (
    <ReadyContext.Provider value={{ ready, navCount }}>
      <SmoothScroll />
      <Cursor />
      <div className="grain" aria-hidden />
      {!ready && <Preloader onDone={() => setReady(true)} />}

      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Pages swap immediately; the curtain is pure CSS, so navigation can
              never be held up waiting on a JS animation to finish. */}
          <PageTransition key={location.pathname} path={location.pathname} curtain={navCount > 0}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/writing" element={<Writing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </main>
        <Footer />
      </div>
    </ReadyContext.Provider>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
