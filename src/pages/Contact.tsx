// src/pages/contact.tsx
import React, { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ExternalLink, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";



const MatrixRain: React.FC = () => {
  useEffect(() => {
    const canvas = document.getElementById("contact-matrix") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const chars = "01<>[]{}()/\\|=+-_*#@Ξλ";
    const fontSize = 16;
    let columns = Math.floor(w / fontSize);
    let drops = new Array(columns).fill(1);

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      columns = Math.floor(w / fontSize);
      drops = new Array(columns).fill(1);
    };

    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#00ffd0";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };

    const id = window.setInterval(draw, 45);
    window.addEventListener("resize", resize);
    return () => {
      clearInterval(id);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      id="contact-matrix"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-30"
    />
  );
};

const ContactPage: React.FC = () => {
  // Replace these with your real URLs if needed
  const githubUrl = "https://github.com/aadiikun";
  const linkedinUrl = "https://www.linkedin.com/in/aditya-pandey-323010255/";
  const emailAddress = "pandeyaditya0088@gmail.com";

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback to mailto if clipboard blocked
      window.location.href = `mailto:${emailAddress}`;
    }
  };

  return (
    <div className="relative min-h-screen pt-48 md:pt-56 pb-24 bg-black text-white overflow-hidden">
      {/* Matrix background */}
      <MatrixRain />

      {/* Neon grid + vignette overlays */}
      <div
        aria-hidden
        className="fixed inset-0 bg-[linear-gradient(transparent_96%,rgba(0,255,200,0.04)_100%),linear-gradient(90deg,transparent_96%,rgba(0,255,200,0.04)_100%)] bg-[length:40px_40px] pointer-events-none z-0"
      />
      <div
        aria-hidden
        className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,200,0.06),transparent_60%)] pointer-events-none z-0"
      />

      {/* Scoped helper CSS for neon/glow (kept inline so page is self-contained) */}
      <style>{`
        .glass-holo {
          background: linear-gradient(180deg, rgba(6,10,12,0.6), rgba(0,0,0,0.45));
          border: 1px solid rgba(0,255,200,0.08);
          backdrop-filter: blur(8px);
        }
        .neon-outline {
          border: 1px solid rgba(0,255,200,0.12);
          background: rgba(0,0,0,0.45);
        }
        .neon-btn {
          background: linear-gradient(90deg,#00ffd0,#00a3ff);
          color: #001018;
          font-weight: 600;
          box-shadow: 0 12px 40px rgba(0,160,255,0.10);
        }
        .neon-title { color: #00ffd0; text-shadow: 0 0 18px rgba(0,255,200,0.12), 0 0 40px rgba(0,255,200,0.04); }
      `}</style>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h1 className="neon-title text-5xl md:text-6xl font-extrabold mb-4">Get In <span className="text-white/90">Touch</span></h1>
          <p className="text-cyan-100/80 max-w-3xl mx-auto">
            I'm open to freelance projects, collaboration, mentorship, and interesting AI/ML work.
            Reach out via any of the channels below — I usually reply within 24–48 hours.
          </p>
        </motion.header>

        {/* Main holo card */}
        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="glass-holo max-w-4xl mx-auto p-8 md:p-10 rounded-2xl border border-cyan-300/10 shadow-[0_30px_100px_rgba(0,255,200,0.04)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* GitHub */}
            <motion.a
              whileHover={{ y: -6, scale: 1.02 }}
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-outline p-4 rounded-xl flex flex-col items-start gap-3 hover:bg-cyan-300/6 transition-shadow"
            >
              <div className="flex items-center gap-3">
                <Github className="w-7 h-7 text-cyan-300" />
                <div>
                  <div className="text-lg font-semibold">GitHub</div>
                  <div className="text-sm text-cyan-100/70">aadiikun</div>
                </div>
              </div>
              <p className="text-sm text-cyan-100/70">Explore source code, notebooks and deployed projects.</p>
              <div className="mt-auto w-full flex justify-between items-center">
                <span className="text-xs text-cyan-100/60">Open source work</span>
                <ExternalLink className="w-4 h-4 text-cyan-200/70" />
              </div>
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              whileHover={{ y: -6, scale: 1.02 }}
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-outline p-4 rounded-xl flex flex-col items-start gap-3 hover:bg-cyan-300/6 transition-shadow"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-7 h-7 text-cyan-300" />
                <div>
                  <div className="text-lg font-semibold">LinkedIn</div>
                  <div className="text-sm text-cyan-100/70">Professional network</div>
                </div>
              </div>
              <p className="text-sm text-cyan-100/70">Connect professionally — endorsements, recommendations, portfolio context.</p>
              <div className="mt-auto w-full flex justify-between items-center">
                <span className="text-xs text-cyan-100/60">Let's connect</span>
                <ExternalLink className="w-4 h-4 text-cyan-200/70" />
              </div>
            </motion.a>

            {/* Email */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              className="neon-outline p-4 rounded-xl flex flex-col items-start gap-3 hover:bg-cyan-300/6 transition-shadow"
            >
              <div className="flex items-center gap-3 w-full justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-7 h-7 text-cyan-300" />
                  <div>
                    <div className="text-lg font-semibold">Email</div>
                    <div className="text-sm text-cyan-100/70">{emailAddress}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  

                  <button
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-md neon-outline"
                    aria-label="Copy email"
                  >
                    <Copy className="w-4 h-4 text-cyan-300" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-cyan-100/70">Prefer a direct email? Copy the address to your clipboard and send me a direct mail!</p>

              <div className="mt-auto w-full flex justify-between items-center">
                <span className="text-xs text-cyan-100/60">Fast replies</span>
                <span className="text-xs text-cyan-100/60">Freelance •Full Time Work• Collaboration</span>
              </div>
            </motion.div>
          </div>

          {/* Copied toast */}
          <div className="mt-6 flex justify-end">
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="px-3 py-1 rounded-md bg-[#002f2a] border border-cyan-300/16 text-cyan-100 text-sm"
                >
                  Copied email to clipboard ✓
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Small holographic chips */}
        <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.a
            whileHover={{ y: -6 }}
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-holo p-4 rounded-xl flex flex-col items-center text-center neon-outline"
          >
            <Github className="w-6 h-6 text-cyan-300 mb-2" />
            <div className="font-semibold">GitHub</div>
            <div className="text-xs text-cyan-100/70 mt-1">Source & Projects</div>
          </motion.a>

          <motion.a
            whileHover={{ y: -6 }}
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-holo p-4 rounded-xl flex flex-col items-center text-center neon-outline"
          >
            <Linkedin className="w-6 h-6 text-cyan-300 mb-2" />
            <div className="font-semibold">LinkedIn</div>
            <div className="text-xs text-cyan-100/70 mt-1">Professional Profile</div>
          </motion.a>

          <motion.button
            whileHover={{ y: -6 }}
            onClick={handleCopyEmail}
            className="glass-holo p-4 rounded-xl flex flex-col items-center text-center neon-outline"
          >
            <Mail className="w-6 h-6 text-cyan-300 mb-2" />
            <div className="font-semibold">Email</div>
            <div className="text-xs text-cyan-100/70 mt-1">Copy & Mail</div>
          </motion.button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-cyan-100/60">
          © {new Date().getFullYear()} Aadi 
        </div>
      </div>

      <div className="h-28" />
    </div>
  );
};

export default ContactPage;
