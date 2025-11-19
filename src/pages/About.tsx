// About.tsx — ULTRA PREMIUM CYBER HACKER ABOUT PAGE (complete)
// Requirements: framer-motion (npm i framer-motion)
// Keep your existing Tailwind setup; this uses Tailwind utility classes.

import React, { useEffect } from "react";
import { GraduationCap, Award, Code, Database, Brain, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const About: React.FC = () => {
  // MATRIX BACKGROUND SCRIPT
  useEffect(() => {
    const canvas = document.getElementById("matrix-canvas-about") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const letters = "01";
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops = new Array(columns).fill(1);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      drops = new Array(columns).fill(1);
    };

    const draw = () => {
      if (!ctx) return;
      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#00ffcc";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 45);
    window.addEventListener("resize", resize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // ---------------- DATA ----------------
  const skills = [
    { category: "Languages", items: ["Python", "SQL", "JavaScript", "R","C++","C"] },
    { category: "ML/DL Frameworks", items: ["TensorFlow", "PyTorch", "scikit-learn", "Keras"] },
    { category: "Gen AI Tools", items: ["LangChain", "OpenAI API", "Hugging Face", "Prompt Engineering"] },
    { category: "Algorithms", items: ["Regresion", "Clustering", "Classification", "Random Forest","XGBoost","SVM"] },
    { category: "Data Visualisation Tools", items: ["Power BI", "Tableau","Excel", "Pandas", "NumPy","Matplotlib","Seaborn"] },
    { category: "Cloud & MLOps", items: ["Streamlit","FASTApi","Flask", "Docker", "Git"] },
  ];

  const timeline = [
    {
      year: "Nov 2024-Mar 2025",
      title: "PowerBI Developer Intern @ Techoon Software Solutions",
      description: "On-site internship with hands on experience with multiple reports creation communicating directly with the client.",
    },
    {
      year: "Jun 2024-Sept 2024",
      title: "Data Analyst Trainee @ Trainity",
      description: "Data Analysis using real world problems. Completed 8 live projects during the entire duration.",
    },
    {
      year: "July 2023-Oct 2023",
      title: "Front-End Developer Intern @ Kirabiz Tech ",
      description: "Front end development using HTML,CSS,Javascript,React+Redux. Team work was a big factor!",
    },
    {
      year: "Nov 2021- July 2025",
      title: "Bachelor of Technology @ Institute of Engineering and Rural Technology, Prayagraj",
      description: "Pursued bachelor of technology from Institute of Engineering and Rural Technology, Prayagraj. Graduated with a CGPA of 8.1/10 "
    },
    {
      year: "Apr 2020- May 2021",
      title: "Class 12th - ISC Board @ Swaraj India Public School, Kanpur",
      description: "Completed my schooling with a passing % of 92.7%",
    },
    {
      year: "Apr 2018-May 2019",
      title: "Class 10th - ICSE Board @ Swaraj India Public School, Kanpur",
      description: "Completed my class 10th with a passing % of 93.5%",
    },
  ];

  // ---------------- UI ----------------
  return (
    <div className="relative min-h-screen pt-48 md:pt-56 pb-24 overflow-hidden text-white">
      {/* MATRIX BACKGROUND */}
      <canvas
        id="matrix-canvas-about"
        className="fixed top-0 left-0 w-full h-full opacity-20 pointer-events-none z-0"
      />

      {/* NEON GRID + VIGNETTE OVERLAYS */}
      <div className="fixed inset-0 bg-[linear-gradient(transparent_97%,rgba(0,255,200,0.06)_100%),linear-gradient(90deg,transparent_97%,rgba(0,255,200,0.06)_100%)] bg-[length:40px_40px] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,200,0.06),transparent_60%)] pointer-events-none z-0" />

      {/* Scoped small CSS for subtle effects */}
      <style>{`
        .glitch-text-cyan {
          color: #00ffd0;
          text-shadow: 0 0 12px rgba(0,255,200,0.12), 0 0 30px rgba(0,255,200,0.04);
        }
      `}</style>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* ===================== HERO ===================== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-28"
        >
          <h1 className="font-extrabold text-5xl md:text-6xl lg:text-7xl glitch-text-cyan mb-4 tracking-tight">
            ABOUT ME
          </h1>

          {/* Neon separator */}
          <div className="mx-auto w-36 h-1 bg-cyan-300/80 rounded-full shadow-[0_0_22px_8px_rgba(0,255,200,0.25)] animate-pulse mb-8" />

          <p className="text-lg md:text-xl text-cyan-200/80 max-w-3xl mx-auto leading-relaxed">
            I'm <span className="text-cyan-300 font-semibold">Aadi</span> — an AI Developer &
            Data Scientist and a National Level combat sports athlete, crafting intelligent systems that merge Machine Learning, Deep Learning,
            and Generative AI into powerful, real-world solutions.
          </p>
        </motion.div>

        {/* ===================== TIMELINE ===================== */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-2xl md:text-3xl font-bold text-cyan-300 text-center mb-12 tracking-widest"
        >
          MY JOURNEY
        </motion.h2>

        <div className="space-y-10 max-w-4xl mx-auto mb-16">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative group bg-black/50 border border-cyan-300/18 rounded-xl p-6 md:p-8 backdrop-blur-md shadow-[0_10px_30px_rgba(0,255,200,0.08)] hover:shadow-[0_15px_45px_rgba(0,255,200,0.18)] hover:scale-[1.02] transition-transform"
            >
              {/* TIMELINE NODE */}
              <div
                className="absolute -left-5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full
                  bg-cyan-300 shadow-[0_0_12px_4px_rgba(0,255,200,0.6)]"
              />

              <div className="text-sm text-cyan-300 font-semibold">{item.year}</div>
              <h3 className="text-lg md:text-xl font-bold mt-1 text-white">{item.title}</h3>
              <p className="text-cyan-100/70 mt-2">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* ===================== SKILLS ===================== */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-2xl md:text-3xl font-bold text-cyan-300 text-center mb-12 tracking-widest"
        >
          SKILLS & EXPERTISE
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skills.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="p-5 rounded-xl backdrop-blur-md bg-black/45 border border-cyan-300/16 shadow-[0_10px_30px_rgba(0,255,200,0.06)] hover:shadow-[0_15px_45px_rgba(0,255,200,0.16)] hover:scale-[1.03] transition-transform"
            >
              <div className="flex items-center gap-3 text-cyan-300 mb-3">
                {group.category.includes("ML") ? (
                  <Brain className="w-6 h-6" />
                ) : group.category.includes("Gen AI") ? (
                  <Sparkles className="w-6 h-6" />
                ) : group.category.includes("Data") ? (
                  <Database className="w-6 h-6" />
                ) : (
                  <Code className="w-6 h-6" />
                )}
                <h3 className="font-semibold text-white">{group.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm rounded-full bg-cyan-300/8 border border-cyan-300/18 text-cyan-300 shadow-[0_0_6px_rgba(0,255,200,0.08)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ===================== PHILOSOPHY ===================== */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 max-w-4xl mx-auto bg-black/45 border border-cyan-300/18 rounded-2xl p-10 md:p-14 backdrop-blur-md shadow-[0_20px_50px_rgba(0,255,200,0.06)] text-center"
        >
          <Award className="w-12 h-12 text-cyan-300 mx-auto mb-4" />

          <h2 className="text-2xl md:text-3xl font-bold text-cyan-300 mb-4 tracking-wider">MY PHILOSOPHY</h2>

          <p className="text-cyan-100/80 text-base md:text-lg leading-relaxed mb-4">
            I believe in engineering AI systems that combine precision with creativity.
            My work draws from cutting-edge research, modern neural architectures,
            and a passion for problem-solving at scale.
          </p>

          <p className="text-cyan-100/80 text-base md:text-lg leading-relaxed">
            I believe that AI is a tool that makes us 10x more productive, if used correctly.
          </p>
        </motion.div>

        <div className="h-24" />
      </div>
    </div>
  );
};

export default About;
