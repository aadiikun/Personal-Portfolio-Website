import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Code2, Brain, Sparkles, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Cyber-Tech Hacker themed Home page
// - Requires: framer-motion (npm i framer-motion)
// - Uses an in-component canvas for "matrix" background
// - Parallax mouse movement, animated text loop, glitch title, floating cards

const TYPE_PHRASES = [
  "AI Developer",
  "Data Scientist",
  "MLOps Enthusiast",
  "LangChain tinkerer",
];

function useTypeLoop(phrases: string[], speed = 80, pause = 1200) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    let timeout: any;
    const full = phrases[index % phrases.length];

    if (!deleting && text === full) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, 250);
    } else {
      timeout = setTimeout(() => {
        if (!mounted) return;
        setText((t) => {
          const next = deleting ? full.slice(0, t.length - 1) : full.slice(0, t.length + 1);
          return next;
        });
      }, deleting ? speed / 2 : speed);
    }

    return () => {
      mounted = false;
      clearTimeout(timeout);
    };
  }, [text, deleting, index]);

  return text;
}

const Home: React.FC = () => {
  const typed = useTypeLoop(TYPE_PHRASES);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // Matrix canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const columns = Math.floor(width / 14);
    const drops = new Array(columns).fill(1);

    const letters = "01"; // binary matrix aesthetic

    let raf = 0;
    const draw = () => {
      if (!ctx) return;
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#00ff88";
      ctx.font = "12px monospace";
      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * 14, drops[i] * 14);
        if (drops[i] * 14 > height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      raf = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Parallax based on mouse
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    const handle = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `translate3d(${x * 12}px, ${y * 8}px, 0)`;
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  const featuredProjects = [
    {
      title: "AI-Powered Sentiment Analyzer",
      description:
        "Deep learning model for real-time sentiment analysis using transformer architecture",
      tech: ["Python", "TensorFlow", "LSTM"],
      category: "Deep Learning",
    },
    {
      title: "Real Estate Price Prediction Model",
      description: "Interactive dashboard for business intelligence with predictive modeling",
      tech: ["Python", "Machine Learning", "Predictive Modelling"],
      category: "Machine Learning",
    },
    {
      title: "RAG based PDF ChatBot",
      description: "Context-aware conversational AI using LangChain and LLMs",
      tech: ["LangChain", "Groq", "Python"],
      category: "Generative AI",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black dark:bg-black text-white">
      {/* matrix canvas (behind everything) */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />

      {/* scoped styles for cyber look + glitch */}
      <style>{`
        .glitch {
          position: relative;
          color: #00ffdd;
          font-weight: 800;
        }
        .glitch::before, .glitch::after {
          content: attr(data-text);
          position: absolute;
          left: 0;
          top: 0;
          opacity: 0.8;
          mix-blend-mode: screen;
        }
        .glitch::before { transform: translate(-2px, -1px); color: #00e6ff; clip-path: inset(0 0 40% 0); }
        .glitch::after { transform: translate(2px, 1px); color: #ff00ff; clip-path: inset(60% 0 0 0); }

        .scanline:after {
          content: "";
          position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(0,0,0,0.0) 50%, rgba(255,255,255,0.01) 100%);
          mix-blend-mode: overlay;
        }

        .card-hover:hover { transform: translateY(-8px) rotate(-0.5deg) scale(1.02); box-shadow: 0 18px 40px rgba(0,0,0,0.6); }

        .cursor-flicker { border-right: 2px solid #00ff99; animation: blink 1s steps(2) infinite; }
        @keyframes blink { 50% { border-color: transparent; } }

        .tech-tag { background: rgba(0,255,136,0.06); border: 1px solid rgba(0,255,136,0.12); color: #00ff99; }
      `}</style>

      {/* top-right theme toggle */}
      <div className="absolute top-6 right-6 z-40">
        <button
          onClick={() => setIsDark((s) => !s)}
          className="flex items-center gap-2 px-3 py-2 rounded-full bg-black/30 backdrop-blur border border-white/6"
        >
          {isDark ? <Sun className="w-4 h-4 text-yellow-300" /> : <Moon className="w-4 h-4 text-sky-300" />}
          <span className="text-sm text-slate-100">{isDark ? "Light" : "Dark"}</span>
        </button>
      </div>

      <main className="relative z-10">
        <section className="min-h-screen flex items-center justify-center px-4 md:px-8">
          <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left - Content */}
            <div className="text-left space-y-6">
              <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black glitch" data-text={`Hi, I'm Aadi`}>
                  Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-emerald-200">Aadi</span>
                </h1>
              </motion.div>

              <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.12 }}>
                <p className="text-lg md:text-xl text-slate-200">
                  <span className="inline-block">{`I'm a `}</span>
                  <span className="inline-block text-cyan-300 font-semibold">{typed}:{" "}</span>
                  <span className="cursor-flicker" />
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
                <p className="max-w-xl text-slate-300 leading-relaxed">
                  Turning raw data into actionable intelligence — building secure, scalable AI systems that
                  ship. I prototype fast, experiment often, and deploy with observability in mind.
                </p>
              </motion.div>

              <motion.div className="flex flex-wrap gap-4 mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
                <Link to="/projects">
                  <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-emerald-400 text-black shadow-xl">
                    View My Work
                    <ArrowRight className="ml-2" />
                  </Button>
                </Link>

                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-cyan-500/40 text-cyan-300">
                    Get In Touch
                  </Button>
                </Link>

                <a href="https://drive.google.com/file/d/1szeZfRnUwEC9BI2-DGE__CQt9oiA8BFN/view?usp=sharing" className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/6 bg-black/30">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00ff99" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M5 7h14"></path></svg>
                  Resume
                </a>
              </motion.div>

              {/* quick stats with nice hover */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[{ icon: Code2, label: "Machine Learning Models", value: "10+" }, { icon: Brain, label: "Deep Learning Projects", value: "5+" }, { icon: Sparkles, label: "Gen AI Solutions", value: "3+" }].map((s, idx) => (
                  <motion.div key={idx} whileHover={{ y: -6, scale: 1.02 }} className="card-hover p-4 rounded-lg bg-black/40 border border-white/6">
                    <s.icon className="w-6 h-6 text-cyan-300 mb-2" />
                    <div className="text-2xl font-bold">{s.value}</div>
                    <div className="text-xs text-slate-300">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right - Profile Card with parallax */}
            <div className="flex items-center justify-center"> 
              <motion.div ref={parallaxRef} className="relative w-full max-w-sm" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}>
                <div className="relative p-4 rounded-2xl border border-white/6 bg-gradient-to-b from-black/50 to-black/30 shadow-2xl">
                  <div className="relative flex items-center gap-4">
                    <div className="relative">
                      <img src={'/Job%20Pic%20Naukri.jpg'} alt="Aadi" className="w-36 h-36 rounded-full object-cover border-4 border-black/40 shadow-inner" />
                      <div className="absolute -bottom-2 -right-2 px-2 py-1 rounded-full bg-gradient-to-br from-yellow-400 to-pink-500 text-xs font-semibold">AI Engineer</div>
                    </div>

                    <div className="flex-1">
                      <div className="text-slate-100 font-bold text-lg">Aditya Pandey Btech:2021-2025</div>
                      <div className="text-xs text-slate-300">AI Developer · Data Scientist</div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="text-xs px-2 py-1 rounded tech-tag">Machine Learning</span>
                        <span className="text-xs px-2 py-1 rounded tech-tag">Deep Learning</span>
                        <span className="text-xs px-2 py-1 rounded tech-tag">Generative AI</span>
                      </div>
                    </div>
                  </div>

                 

                  <div className="mt-4 text-xs text-slate-400">Member since 2024 • Open to collaborations</div>
                </div>

                {/* floating holographic cards */}
                <motion.div initial={{ x: 40, y: 40, opacity: 0 }} animate={{ x: 10, y: 10, opacity: 1 }} transition={{ delay: 0.4 }} className="absolute -right-8 -top-10 w-40 p-3 rounded-lg bg-black/50 border border-white/5">
               
                </motion.div>

                
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Projects section (kept same logic but styled) */}
        <section className="section-padding py-20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-100">Featured Projects</h2>
              <p className="text-slate-300">Some of my recent work in AI and Data Science</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((p, i) => (
                <motion.div key={i} whileHover={{ y: -8, scale: 1.02 }} className="p-6 rounded-xl bg-black/40 border border-white/6">
                  <div className="text-xs text-cyan-300 uppercase font-semibold mb-2">{p.category}</div>
                  <h3 className="text-lg font-bold text-slate-100 mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-300 mb-3">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t, ii) => (
                      <span key={ii} className="text-xs px-2 py-1 rounded tech-tag">{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/projects">
                <Button size="lg" variant="outline" className="border-cyan-400/30 text-cyan-300">View All Projects With Demo</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
