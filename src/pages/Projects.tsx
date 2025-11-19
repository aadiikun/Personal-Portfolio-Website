// Projects.tsx — Cyber Hacker / Matrix Theme (full rewrite)
// Requirements: framer-motion (npm i framer-motion)
// Tailwind utilities expected (same as your other pages)

import React, { useState, useEffect } from "react";
import { ExternalLink, Github, Sparkles, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

type Project = {
  title: string;
  description: string;
  category: string;
  tech: string[];
  github: string;
  demo: string;
};

const MatrixBG: React.FC = () => {
  useEffect(() => {
    const canvas = document.getElementById("proj-matrix-canvas") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const letters = "01<>[]{}()/\\|=+-_*#@";
    const fontSize = 14;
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

      ctx.fillStyle = "#00f6d8";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };

    const id = window.setInterval(draw, 50);
    window.addEventListener("resize", resize);
    return () => {
      clearInterval(id);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      id="proj-matrix-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40"
    />
  );
};

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "Machine Learning", "Deep Learning", "Generative AI", "Data Analytics","PowerBI"];

  const projects: Project[] = [
    {
      title: "RAG + LLM based Chatbot with PDF upload and conversational history",
      description:
        "Context-aware conversational AI using Retrieval Augmented Generation (RAG) with LangChain and vector databases. Integrates custom knowledge bases for domain-specific responses.",
      category: "Generative AI",
      tech: ["LangChain", "Groq", "Streamlit","RAG", "Python"],
      code: "https://github.com/aadiikun/Q-A-Conversation-with-PDF-using-Groq-LLM-and-Hugging-face_Embeddings",
      demo: "https://q-a-conversation-with-pdf-using-groq-llm-and-hugging-faceembed.streamlit.app/",
    },
    {
      title: "Agents and Tools",
      description:
        "This project helps us understand what actually goes behind the wall of user-display--How an AI thinks!",
      category: "Generative AI",
      tech: ["LangChain", "Groq", "Streamlit", "Python","Agents"],
      code: "https://github.com/aadiikun/Tools-and-Agent",
      demo: "https://tools-and-agent-fywqvyn4kgo3lk3eb3mc3d.streamlit.app/",
    },
    {
      title: "AI Powered Gym Diet Generator",
      description:
        "Created this simple LLM based application for small-scale gyms who can give diets as an additional benifits to their members. This app is being used by 2 active gyms in Kanpur,Uttar Pradesh",
      category: "Generative AI",
      tech: ["LangChain", "Groq", "Streamlit", "Python"],
      code: "https://github.com/aadiikun/LLM-Powered-Gym-Diet-Generator",
      demo: "https://llm-powered-gym-diet-generator-t4qxgygaaui4y4pptmjard.streamlit.app/",
    },
    {
      title: "Website Summarization using LLM",
      description:
        "An application which can analyse and summarize an entire website's content to save user's time and effort to read the entire page.",
      category: "Generative AI",
      tech: ["LangChain", "Groq", "Streamlit", "Python"],
      code: "https://github.com/aadiikun/Website-Summarization-with-Langchain",
      demo: "https://website-summarization-with-langchain-nuimetgfzrrfcjffg4vfke.streamlit.app/",
    },
    {
      title: "Customer Churn ANN",
      description:
        "Artifical Neural Networks used to predict if a customer enrolled in an exisitng bank and using their credit card will churn or not based on various inputs such as credit score,nationality,estimated salary.",
      category: "Deep Learning",
      tech: ["TensorFlow", "Keras", "Python", "ANN"],
      code: "https://github.com/aadiikun/Customer-Churn-ANN",
      demo: "https://customer-churn-ann-cghpvwzrocm7jl55zep8d9.streamlit.app/",
    },
    {
      title: "IMDB Sentiment Analysis",
      description:
        "LSTM backed deep learning project which can ",
      category: "Deep Learning",
      tech: ["LSTM", "Python", "RNN", "TensorFlow","Keras"],
      code: "https://github.com/aadiikun/IMDB-Sentiment-Analysis-LSTM",
      demo: "https://imdb-sentiment-analysis-lstm-ht9u5bcg5cf9swfanpfjgn.streamlit.app/",
    },
    {
      title: "Next word predictor Model--Hamlet Dataset",
      description:
        "LSTM powered next word prediction system.",
      category: "Deep Learning",
      tech: ["Python", "TensorFlow", "scikit-learn", "LSTM"],
      code: "https://github.com/aadiikun/Next-Word-Prediction--Hamlet-Dataset",
      demo: "https://github.com/aadiikun/Next-Word-Prediction--Hamlet-Dataset",
    },
    {
      title: "Real-Estate Price Prediction Model",
      description:
        "Machine Learning model used to predict the price of properties in the city of Bangalore.",
      category: "Machine Learning",
      tech: ["Python", "Random Forest", "scikit-learn", "Jupyter Notebook","Feature Engineering"],
      code: "https://github.com/aadiikun/Real-Estate-Price-Predictor",
      demo: "https://github.com/aadiikun/Real-Estate-Price-Predictor",
    },
    {
      title: "Classic Titanic Survival Prediction Model",
      description:
        "A kaggle notebook created to predict the survival of a person in the titanic crash by considering various possibilites.",
      category: "Machine Learning",
      tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook","Feature Engineering"],
      code: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest",
      demo: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest",
    },
      {
      title: "Iris Flower Classification Model -AdaBoost",
      description:
        "A kaggle notebook created to predict the type of flower based on the various physiological factors like petal length,sepal length etc.",
      category: "Machine Learning",
      tech: ["Python", "AdaBoost Algorithm", "scikit-learn", "Kaggle Notebook","Feature Engineering"],
      code: "https://www.kaggle.com/code/adityapandey0808/iris-dataset-adaboost-method-94",
      demo: "https://www.kaggle.com/code/adityapandey0808/iris-dataset-adaboost-method-94",
    },
      {
      title: "Heart Disease Prediction Model",
      description:
        "A kaggle notebook created to predict if a person with a specific kind of lifestyle will have heart disease or not.",
      category: "Machine Learning",
      tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook","Feature Engineering"],
      code: "https://www.kaggle.com/code/adityapandey0808/heart-disease-random-forest",
      demo: "https://www.kaggle.com/code/adityapandey0808/heart-disease-random-forest",
    },
      {
      title: "Dry Eye Disease Prediction Model",
      description:
        "A kaggle notebook created to predict if the person with certian symptoms can have the dry eye disease or not.",
      category: "Machine Learning",
      tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook","Feature Engineering"],
      code: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
      demo: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
    },
     {
      title: "Insurance Premium Availibilty Model",
      description:
        "A kaggle notebook created to predict what kind of insurance premium a person could get basd on their lifestyle.",
      category: "Machine Learning",
      tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook","Feature Engineering"],
      code: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
      demo: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
    },
     {
      title: "Cats vs Dogs Image Classification Model -CNN",
      description:
        "A google colab notebook meant to classify between the image of a cat and a dog using Convulational Neural Networks",
      category: "Deep Learning",
      tech: ["Python", "CNN", "TensorFlow", "Google Colab Notebook","Data Augmentation"],
      code: "https://colab.research.google.com/drive/16DAPgkxvlpqjYV3UBVydLTZI6dg6-_6w?usp=sharing",
      demo: "https://colab.research.google.com/drive/16DAPgkxvlpqjYV3UBVydLTZI6dg6-_6w?usp=sharing",
    },
     {
      title: "Classic MNSIT Dataset Model -CNN",
      description:
        "A google colab notebook to predict the number written on an image using Convulational Neural Networks.",
      category: "Deep Learning",
      tech: ["Python", "CNN", "TensorFlow", "Keras",],
      code: "https://colab.research.google.com/drive/1SqETl3Zi1EEesdJfEv6_QimB-M-YjKGx?usp=sharing",
      demo: "https://colab.research.google.com/drive/1SqETl3Zi1EEesdJfEv6_QimB-M-YjKGx?usp=sharing",
    },
     {
      title: "Bank Loan Case Study-Presentation",
      description:
        "A data analytics project that derives insights from a given csv dataset which helps us make data driven decisions.",
      category: "Data Analytics",
      tech: ["Python", "Excel", "Visualization", "PowerPoint","Story Telling"],
      code: "https://drive.google.com/drive/folders/1dbOfifmrVnSILkQsVxnL7kjuWhkfFa9X?usp=sharing",
      demo: "https://drive.google.com/drive/folders/1dbOfifmrVnSILkQsVxnL7kjuWhkfFa9X?usp=sharing",
    },
    {
      title: "Hiring Process Analytics-Presentation",
      description:
        "A data analytics project that derives insights from a given csv dataset which helps us understand the decisions made during the process of hiring an individual.",
      category: "Data Analytics",
      tech: ["Python", "Excel", "Visualization", "PowerPoint","Story Telling"],
      code: "https://drive.google.com/drive/folders/1uY506ffk2o7IDRgjiUx1k1vo2f2r1QpP?usp=drive_link",
      demo: "https://drive.google.com/drive/folders/1uY506ffk2o7IDRgjiUx1k1vo2f2r1QpP?usp=drive_link",
    },
    {
      title: "Impact of Car features on profitablity-Presentation",
      description:
        "A data analytics project that derives insights from a given csv dataset which tells which car features prove to be the most profitable.",
      category: "Data Analytics",
      tech: ["Python", "Excel", "Visualization", "PowerPoint","Story Telling"],
      code: "https://drive.google.com/drive/folders/1PaimmH2_zD0kw5p3gc99NKG5dN8mw-7Y?usp=drive_link",
      demo: "https://drive.google.com/drive/folders/1PaimmH2_zD0kw5p3gc99NKG5dN8mw-7Y?usp=drive_link",
    },
    {
      title: "Instagram User Analytics-Presentation",
      description:
        "A data analytics project that derives insights from a given csv dataset which can help us understand the engagement of individuals on Instagram..",
      category: "Data Analytics",
      tech: ["Python", "Excel", "Visualization", "PowerPoint","Story Telling"],
      code: "https://drive.google.com/drive/folders/1NZ-TkFkfJBnULEiOsQ5BS6OXFhv9oQLY?usp=drive_link",
      demo: "https://drive.google.com/drive/folders/1NZ-TkFkfJBnULEiOsQ5BS6OXFhv9oQLY?usp=drive_link",
    },
    {
      title: "ABC Call Volume Analytics-Presentation",
      description:
        "A data analytics project that derives insights from a given csv dataset which tells us the inforgraphics in a busy call centre which can help us manage our staff better.",
      category: "Data Analytics",
      tech: ["Python", "Excel", "Visualization", "PowerPoint","Story Telling"],
      code: "https://drive.google.com/drive/folders/10DlAMQzr88nmxip0gyUbh0a-KtVwvpug?usp=drive_link",
      demo: "https://drive.google.com/drive/folders/10DlAMQzr88nmxip0gyUbh0a-KtVwvpug?usp=drive_link",
    },
    {
      title: "IMDB Movie Analytics-Presentation",
      description:
        "A data analytics project that derives insights from a given csv dataset which can help us what are the key qualitites in a movie that help it become highly rated on IMDB",
      category: "Data Analytics",
      tech: ["Python", "Excel", "Visualization", "PowerPoint","Story Telling"],
      code: "https://drive.google.com/drive/folders/1m0nWFr6IBMOaAb0GGmgvENsfNZ8kr5-Z?usp=drive_link",
      demo: "https://drive.google.com/drive/folders/1m0nWFr6IBMOaAb0GGmgvENsfNZ8kr5-Z?usp=drive_link",
    },
     {
      title: "Amazon Sales -PowerBI Report",
      description:
        "A PowerBI Report showcasing the sales done by Amazon in various cities of India and its' revenue generated for the same.",
      category: "PowerBI",
      tech: ["PowerBI", "Visualization","Story Telling"],
      code: "https://drive.google.com/drive/folders/1m0nWFr6IBMOaAb0GGmgvENsfNZ8kr5-Z?usp=drive_link",
      demo: "https://drive.google.com/drive/folders/1m0nWFr6IBMOaAb0GGmgvENsfNZ8kr5-Z?usp=drive_link",
    },
     {
      title: "India Bank Analysis-PowerBI Report",
      description:
        "A PowerBI Report showcasing various graphs which can be understood to make efficient data-driven decisions",
      category: "PowerBI",
      tech: ["PowerBI", "Visualization","Story Telling"],
      code: "https://drive.google.com/file/d/1glwIKgC3_3w7FI4prGUVIKYdIsE9mK5v/view?usp=sharing",
      demo: "https://drive.google.com/file/d/1glwIKgC3_3w7FI4prGUVIKYdIsE9mK5v/view?usp=sharing",
    },
     {
      title: "Natural Disasters in 2017 in America -PowerBI report",
      description:
        "A PowerBI report covering the analytics of all the natural disasters occured in America in the yaer 2017",
      category: "PowerBI",
      tech: ["PowerBI", "Visualization","Story Telling"],
      code: "https://drive.google.com/file/d/1SuPsTddL2pErpnq-CFlsJcp45g06UpY0/view?usp=sharing",
      demo: "https://drive.google.com/file/d/1SuPsTddL2pErpnq-CFlsJcp45g06UpY0/view?usp=sharing",
    },
     {
      title: "Sales Report- PowerBI Report",
      description:
        "A PowerBI report which analyses the sales data of a pizza shop.",
      category: "PowerBI",
      tech: ["PowerBI", "Visualization","Story Telling"],
      code: "https://drive.google.com/file/d/1g3VYSLTxXkFZ-3TKH7aXb7SKUA4OX5tF/view?usp=sharing",
      demo: "https://drive.google.com/file/d/1g3VYSLTxXkFZ-3TKH7aXb7SKUA4OX5tF/view?usp=sharing",
    },
     {
      title: "Personality Survey- PowerBI Report",
      description:
        "A PowerBI report to analyse different traits across men and women.",
      category: "PowerBI",
      tech: ["PowerBI", "Visualization","Story Telling"],
      code: "https://drive.google.com/file/d/1s11IQo366EqJCBYq6C1EKRHxmrFVz3Uy/view?usp=drive_link",
      demo: "https://drive.google.com/file/d/1s11IQo366EqJCBYq6C1EKRHxmrFVz3Uy/view?usp=drive_link",
    },
     {
      title: "Toughest Sport- PowerBI Report",
      description:
        "A PowerBI Report to analyse and understand different types of sports in the world and which is the toughest among them all.",
      category: "PowerBI",
      tech: ["PowerBI", "Visualization","Story Telling"],
      code: "https://drive.google.com/file/d/1qoWD8KIOugi0GQ4sLtimivPM_BjcWCK_/view?usp=drive_link",
      demo: "https://drive.google.com/file/d/1qoWD8KIOugi0GQ4sLtimivPM_BjcWCK_/view?usp=drive_link",
    },
     {
      title: "IT Tickets - PowerBI Report",
      description:
        "A PowerBI Report to analyse and understand how many tickets are raised in a company and what department is raising the most tickets.",
      category: "PowerBI",
      tech: ["PowerBI", "Visualization","Story Telling"],
      code: "https://drive.google.com/file/d/1mNw65nuryivTkJl-77jVXHgI-7FkLZ-p/view?usp=sharing",
      demo: "https://drive.google.com/file/d/1mNw65nuryivTkJl-77jVXHgI-7FkLZ-p/view?usp=sharing",
    },
  ];

  const filteredProjects = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

  // small particle effect (pure css circles) is defined below in scoped styles
  useEffect(() => {
    // no-op placeholder if later you want dynamic particles JS
  }, []);

  return (
    <div className="relative min-h-screen pt-48 md:pt-56 pb-24 overflow-hidden bg-black text-white">
      <MatrixBG />

      {/* neon grid overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(transparent_96%,rgba(0,246,216,0.04)_100%),linear-gradient(90deg,transparent_96%,rgba(0,246,216,0.04)_100%)] bg-[length:40px_40px] pointer-events-none z-10" />

      {/* vignette */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,246,216,0.05),transparent_60%)] pointer-events-none z-10" />

      <style>{`
        /* Scoped helper styles */
        .glitch-hero { color: #00f6d8; text-shadow: 0 0 12px rgba(0,246,216,0.12), 0 0 30px rgba(0,246,216,0.04); }
        .neon-filter { border: 1px solid rgba(0,246,216,0.08); background: rgba(0,0,0,0.45); }
        .cyber-card { background: linear-gradient(180deg, rgba(6,10,12,0.6), rgba(0,0,0,0.45)); border: 1px solid rgba(0,246,216,0.08); backdrop-filter: blur(8px); }
        .neon-chip { background: rgba(0,246,216,0.06); border: 1px solid rgba(0,246,216,0.12); color: #00f6d8; }
        .neon-cta { background: linear-gradient(90deg,#00f6d8,#00a3ff); color: #001018; font-weight:600; box-shadow: 0 8px 30px rgba(0,160,255,0.12); }
        .neon-outline { border: 1px solid rgba(0,246,216,0.12); }
        .neon-bar { background: linear-gradient(90deg,#00f6d8,#00a3ff); box-shadow: 0 6px 18px rgba(0,160,255,0.08); }
        .pulse-slow { animation: pulse 2.5s ease-in-out infinite; }
        @keyframes pulse { 0% { opacity: 0.85 } 50% { opacity: 1 } 100% { opacity: 0.85 } }

        /* small particle dots */
        .proj-particles { position: absolute; inset: 0; pointer-events: none; z-index: 11; }
        .proj-particles span { position: absolute; width: 6px; height: 6px; background: rgba(0,246,216,0.08); border-radius: 999px; box-shadow: 0 0 12px rgba(0,246,216,0.06); animation: drift 6s linear infinite; }
        @keyframes drift { 0% { transform: translateY(0) } 100% { transform: translateY(-120px) } }

      `}</style>

      {/* particle placeholders (random positions via inline style) */}
      <div className="proj-particles" aria-hidden>
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 13) % 100}%`,
              animationDelay: `${(i % 7) * 0.4}s`,
              opacity: `${0.15 + (i % 5) * 0.12}`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 container mx-auto px-4 md:px-8">
        {/* header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-extrabold glitch-hero mb-3">My <span className="text-cyan-300">Projects</span></h1>
          <p className="text-cyan-200/80 max-w-2xl mx-auto">A showcase of practical systems, prototypes and deployable solutions in AI & data.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => {
            const active = activeFilter === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${active ? "neon-cta" : "neon-outline"} `}
                aria-pressed={active}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.title + idx}
              initial={{ opacity: 0, y: 20, scale: 0.995 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              whileHover={{ y: -8, scale: 1.02, boxShadow: "0 30px 60px rgba(0,160,255,0.08)" }}
              className="cyber-card p-6 rounded-2xl"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-xs uppercase text-cyan-300 font-semibold tracking-wider">{project.category}</span>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2">{project.title}</h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden md:inline-flex text-xs px-2 py-1 rounded-full neon-chip">{project.tech[0]}</span>
                  <div className="text-sm text-cyan-300/90">#{idx + 1}</div>
                </div>
              </div>

              <p className="text-cyan-100/80 mt-3 leading-relaxed">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <motion.span key={t} whileHover={{ scale: 1.04 }} className="px-3 py-1 text-xs rounded-full neon-chip">
                    {t}
                  </motion.span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label="View code">
                  <Button variant="outline" size="sm" className="neon-outline px-3 py-1 flex items-center gap-2">
                    <Github size={16} /> Code
                  </Button>
                </a>

                <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="View demo">
                  <Button size="sm" className="neon-cta px-3 py-1 flex items-center gap-2">
                    <ExternalLink size={16} /> Demo
                  </Button>
                </a>

                {/* small tag for project category */}
                <div className="ml-auto hidden md:flex items-center gap-2 text-xs text-cyan-200/80">
                  <Layers size={14} /> <span>{project.category}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="h-28" />
    </div>
  );
};

export default Projects;
