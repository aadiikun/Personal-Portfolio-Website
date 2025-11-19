import { Award, Trophy, BookOpen, Star, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";

// MATRIX RAIN CANVAS
const MatrixBackground = () => {
  useEffect(() => {
    const canvas = document.getElementById("matrixCanvas") as HTMLCanvasElement;
    const ctx = canvas.getContext("2d")!;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = "01<>[]{}/\\|+=-_*#@Ξλ";
    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00eaff";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95)
          drops[i] = 0;

        drops[i]++;
      }
    };
    const interval = setInterval(draw, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      id="matrixCanvas"
      className="fixed inset-0 z-0 opacity-40 pointer-events-none"
    ></canvas>
  );
};

const Achievements = () => {
  const certifications = [
    {
      title: "On-Site PowerBI Developer Internship",
      issuer: "Techoon Software Solution",
      date: "Feb 2025",
      description:
        "On-site internship for PowerBI dashboard development.",
      link: "https://drive.google.com/file/d/134Mg3c6Jzwae4dDFm9yxp5fMKXgNOCpJ/view?usp=sharing",
    },
    {
      title: "Data Analyst Trainee",
      issuer: "Trainity",
      date: " July 2024",
      description: "Data Analytics training with 8 hands on projects",
      link: "https://drive.google.com/file/d/16ueEjTm-FIoiUc8jh09wpAXjHOAKTjee/view?usp=sharing",
    },
    {
      title: "Front End Development Internship",
      issuer: "KiraBiz Tech",
      date: "Dec 2023",
      description:
        "Frontend Software development using HTML,CSS,JS,React+Redux",
      link: "https://drive.google.com/file/d/1ZA4IxtQ0Hysy5TlNvCdvmJ14HlezH2oA/view?usp=drive_link",
    },
    {
      title: "Generative AI Specialization",
      issuer: "Udemy",
      date: " Oct 2025",
      description:
        "NLP,Generative AI models, LangChain, RAG, Agents,Python ",
      link: "https://drive.google.com/file/d/1iVxqdqqkVDEcvYPQklVGaHhCgjAFDgsp/view?usp=sharing",
    },
    {
      title: "Data Science Applied Mathematics Specialisation",
      issuer: "Udemy",
      date: " Oct 2025",
      description:
        "Linear Algebra, Probablility, Statitcs, ML/DL Algorithms",
      link: "https://drive.google.com/file/d/1iXkYwozkMoYHpM9FI-Ds4Apt7pdglbVu/view?usp=drive_link",
    },
    {
      title: "PowerBI- Advance DAX Specialisation",
      issuer: "Udemy",
      date: " Feb 2025",
      description:
        "Report creation, Data Modelling, Data Cleaning, DAX, Grammar of Graphs",
      link: "https://drive.google.com/file/d/167O-OBECTTd4xpiTiL2rhV4xqr6QRSPq/view?usp=drive_link",
    },
    {
      title: "Prompt Engineering Specialization",
      issuer: "Coursera-IBM",
      date: " Feb 2024",
      description:
        "Prompt Engineering Fundamentals, Chain of Thought, Tree of thought, Type of prompting techniques",
      link: "https://drive.google.com/file/d/1ZLD1VxFumPNYlcv4LhtFrszPXvZBG1mF/view?usp=drive_link",
    },
     {
      title: "Data Analytics Specialisation",
      issuer: "Microsoft+Linkedin",
      date: " Feb 2025",
      description:
        "Understanding in-depth concepts behind data analysis and various other operations that follow the production line",
      link: "https://drive.google.com/file/d/1pofqpWee0enexHyYhgH_hAz2hI5oNGmO/view?usp=drive_link",
    },{
      title: "Machine Learning Algorithms",
      issuer: "Udemy",
      date: " Nov 2025",
      description:
        "Indepth understanding of machine learning algorithms and the mathematics behind their functions.",
      link: "https://drive.google.com/file/d/1OSLk7_OhzWexgBjki4FeLo6-QEOBlMp-/view?usp=sharing",
    },{
      title: "Deep Learning Architecture",
      issuer: "Udemy",
      date: " Nov 2025",
      description:
        "Understanding of ANN,CNN,RNN,LSTM,Transformers and implementing projects with the same.",
      link: "https://drive.google.com/file/d/1l6h3QQFJMmPAfhhRs0dhOAeOn2U74dl7/view?usp=drive_link",
    },
  ];

  const achievements = [
    {
      title: "Top Performer - Trainity Traineeship",
      description:
        "Recognized for outstanding performance in capstone projects and got a full refund of the course",
      date: "2024",
    },
    {
      title: "Mr.Personality (IERT)",
      description:
        "As a fresher in college,I participated and won the freshers' event by displaying my instrumental music performance and gained this title.",
      date: "2021",
    },
    {
      title: "National Level Athlete",
      description:
        "With over 14 years of experience, I have won the gold in Karate (4x national), Boxing(2x states), MMA",
      
    },
  ];

  const skills = [
    { name: "Machine Learning", level: 90 },
    { name: "Deep Learning", level: 85 },
    { name: "Generative AI", level: 80 },
    { name: "Data Analytics", level: 95 },
    { name: "Python Programming", level: 95 },
  ];

  return (
    <div className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-black">

      {/* MATRIX BACKGROUND */}
      <MatrixBackground />

      {/* FLOATING CYBER PARTICLES */}
      <div className="cyber-particles pointer-events-none"></div>

      {/* NEON GRID OVERLAY */}
      <div className="absolute inset-0 cyber-grid opacity-25"></div>

      <div className="relative container mx-auto px-4 md:px-8 z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="glitch-text text-5xl md:text-7xl font-extrabold mb-6">
            Achievements & Certifications
          </h1>
          <p className="text-lg text-cyan-300 max-w-2xl mx-auto">
            A small intro to my medium sized life.
          </p>
        </motion.div>

        {/* CERTIFICATIONS */}
        <section className="mb-20">
          <div className="max-w-5xl mx-auto">

            <div className="flex items-center gap-3 mb-10">
              <BookOpen className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold neon-subheading">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  whileHover={{ scale: 1.04 }}
                  className="cyber-card p-6 rounded-2xl shadow-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="cyber-icon">
                      <Award className="w-6 h-6 text-cyan-300" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">
                        {cert.title}
                      </h3>
                      <p className="text-cyan-300 text-sm">{cert.issuer}</p>
                      <p className="text-gray-400 text-sm mt-2">
                        {cert.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">{cert.date}</p>

                      {/* VIEW CERTIFICATE BUTTON */}
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neon-cyber-btn inline-flex items-center gap-2 px-3 py-1 text-xs mt-4"
                      >
                        View Certificate <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="mb-20">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <Trophy className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold neon-subheading">
                Notable Achievements
              </h2>
            </div>

            <div className="space-y-10">
              {achievements.map((achievement, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  whileHover={{ scale: 1.03 }}
                  className="cyber-card p-6 rounded-2xl"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="cyber-icon">
                        <Star className="w-6 h-6 text-cyan-300" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {achievement.title}
                        </h3>
                        <p className="text-gray-400">{achievement.description}</p>
                      </div>
                    </div>
                    <div className="text-cyan-400 font-semibold">{achievement.date}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto cyber-card p-10 rounded-2xl"
          >
            <h2 className="text-3xl font-bold text-center mb-10 neon-subheading">
              Skill Proficiency
            </h2>

            <div className="space-y-8">
              {skills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-white font-medium">{skill.name}</span>
                    <span className="text-cyan-400 font-semibold">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2 }}
                      className="h-full neon-bar"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Achievements;
