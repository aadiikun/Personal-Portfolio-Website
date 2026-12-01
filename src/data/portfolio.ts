// Single source of truth for every piece of portfolio content.
// Updated to match the current resume (Aditya_Pandey_AI-Engineer.pdf) and GitHub.

export const profile = {
  shortName: "Aadi",
  fullName: "Aditya Pandey",
  photo: "/aadi-portrait.jpg",
  badge: "AI Engineer",
  cardTitle: "Aditya Pandey",
  cardSubtitle: "AI & Automation Engineer · IILM University",
  cardTags: ["Agentic Systems", "RAG", "LLMs in Production"],
  cardFooter: "B.Tech 2021–2025 • Open to collaborations",
  // Hero line: "I build AI that <rotating>". Each phrase is a system that actually
  // exists, so the line shows work instead of claiming titles.
  buildsLead: "I build AI that",
  builds: [
    "reads resumes.", // HR-OPS platform
    "runs mock interviews.", // Guru AI
    "shows its work.", // Transparent RAG
    "reads the paperwork.", // Finance ERP
    "writes the first draft.", // Content Factory
    "qualifies leads.", // Admissions outreach
  ],
  preloaderLine: "Prompts into production",
  intro:
    "I build and deploy LLM and agentic systems in production — currently the sole engineer for AI systems across eight institutions, from the first stakeholder conversation to a deployed, maintained system.",
  tagline: "Turning Data into Decisions. Turning Ideas into Intelligence.",
  resume: "https://drive.google.com/file/d/1OmKVH4nZfy_URTHpL-h1jOB_wsZ1SarD/view?usp=sharing",
  location: "Noida, India",
};

export const socials = {
  github: "https://github.com/aadiikun",
  githubHandle: "aadiikun",
  linkedin: "https://www.linkedin.com/in/aditya-pandey-323010255/",
  email: "pandeyaditya0088@gmail.com",
  phone: "+91 79912 56684",
  phoneHref: "tel:+917991256684",
  medium: "https://medium.com/@pandeyaditya0088",
};

/* ------------------------------ WRITING ------------------------------ */
// Published on Medium (Towards Explainable AI). Pulled from the profile RSS feed;
// read times are estimated from word count at ~240 wpm.

export type Article = {
  title: string;
  url: string;
  date: string;
  readTime: string;
  hook: string;
  tags: string[];
  cover: string;
};

export const articles: Article[] = [
  {
    title: "Judgement vs Usage: Building Reliable Decisions in an AI-First World",
    url: "https://medium.com/towards-explainable-ai/judgement-vs-usage-building-reliable-decisions-in-an-ai-first-world-8f4874afd60b",
    date: "30 Jul 2026",
    readTime: "9 min read",
    hook: "The AI was never the problem, and the human was not careless in any dramatic sense. Someone never drew the line where the system was supposed to stop.",
    tags: ["Agentic AI Safety", "Ethical AI", "AI Agents"],
    cover: "https://miro.medium.com/v2/resize:fit:800/format:webp/1*WEuDeGwRYt1FsM1znDoSFw.png",
  },
  {
    title: "Prompt Engineering Gets You Demos. Mathematical Thinking Gets You Production.",
    url: "https://medium.com/towards-explainable-ai/prompt-engineering-gets-you-demos-mathematical-thinking-gets-you-production-74f07c253e45",
    date: "16 Jun 2026",
    readTime: "15 min read",
    hook: "You don't have a prompting problem — you have a thinking problem. The fix lives in how the data flows before the LLM ever touches it.",
    tags: ["Context Engineering", "Prompt Engineering", "Mathematics"],
    cover: "https://miro.medium.com/v2/resize:fit:800/format:webp/1*7uPGMT_fSHbnTrRYYhqAZQ.png",
  },
  {
    title: "Echofication: Conversational AI That Catches Lies, Probes Depth, and Never Goes Off-Script",
    url: "https://medium.com/towards-explainable-ai/echofication-conversational-ai-that-catches-lies-probes-depth-and-never-goes-off-script-a2cdb7941e09",
    date: "23 May 2026",
    readTime: "11 min read",
    hook: "A smart interviewer walks in with a checklist, not a script. They probe once — only once — and move on. That is the system this article designs.",
    tags: ["Conversational AI", "LLMs", "System Design"],
    cover: "https://miro.medium.com/v2/resize:fit:800/format:webp/1*zKZBkx1GRtRuaAVSpeuQ_A.png",
  },
];

export const homeStats = [
  { label: "Production AI apps shipped as sole engineer", value: 11, suffix: "" },
  { label: "Institutions running my systems", value: 8, suffix: "" },
  { label: "Months of continuous uptime", value: 5, suffix: "+" },
];

/* --------------------------- CASE STUDIES ---------------------------- */
// Production work from the current role, written as outcomes and architecture.
// No internal code or data is exposed; `link` only where a repo is already public.

export type CaseStudyStatus = "live" | "development" | "built";

export const caseStudyStatusLabel: Record<CaseStudyStatus, string> = {
  live: "In production",
  development: "In development",
  built: "Built & tested",
};

export type CaseStudy = {
  title: string;
  kicker: string;
  status: CaseStudyStatus;
  summary: string;
  points: string[];
  /** Only where real numbers exist; never invented. */
  metrics?: { value: string; label: string }[];
  stack: string[];
  link?: { label: string; href: string };
};

export const workSummary =
  "Eleven applications in about 28 weeks — roughly one every two and a half weeks — as a one-person engineering function: requirements, design, build, testing, deployment, onboarding and sole administration of the production server they all run on.";

export const caseStudies: CaseStudy[] = [
  {
    title: "HR-OPS AI Automation Platform",
    kicker: "AI recruitment",
    status: "live",
    summary:
      "An end-to-end hiring pipeline used by the recruitment teams of two institutions: LLM resume parsing, JD matching and automated candidate assessment, with HR stepping in only where judgement is actually needed.",
    points: [
      "5-agent intake pipeline parses resumes across 4 dimensions into a structured JSON schema and scores them against the job description (ATS rating out of 10).",
      "Borderline candidates are routed to HR through one-click webhook approval; everything else resolves automatically.",
      "Role-based access control with field-level salary masking between interviewer tiers, surfaced on a unified HR dashboard.",
    ],
    metrics: [
      { value: "75%", label: "applicants auto-resolved" },
      { value: "6", label: "confirmed hires over 4 cycles" },
      { value: "0", label: "manual screening" },
    ],
    stack: ["n8n", "Multi-Agent", "LLMs", "FastAPI", "PostgreSQL", "Next.js"],
    link: { label: "Interview module (public variant)", href: "https://github.com/aadiikun/HR-OPS-Automation-MCQ-variant-" },
  },
  {
    title: "Guru AI — Placement Preparation Platform",
    kicker: "Agentic platform",
    status: "development",
    summary:
      "A multi-module LangGraph platform that prepares students for placements: JD-aware voice interview simulation, a career reality check, RAG resume chat and a progress tracker.",
    points: [
      "Rolling-window context summarisation keeps long interview sessions coherent without blowing the context budget.",
      "2-tier LLM routing (GPT-4o mini and Groq LLaMA-3 8B) reduces inference cost without quality loss.",
      "Custom LLM-as-Judge engine scores every answer against structured rubrics.",
    ],
    metrics: [
      { value: "4", label: "agentic modules" },
      { value: "4 + 2", label: "Uvicorn + Celery workers" },
      { value: "2-tier", label: "LLM routing" },
    ],
    stack: ["LangGraph", "RAG", "Context Engineering", "FastAPI", "Celery", "Uvicorn"],
  },
  {
    title: "Finance ERP — AI Document Extraction",
    kicker: "Document AI · OCR · Sensitive data",
    status: "built",
    summary:
      "Ingests recurring financial document images, reads them with NVIDIA's Nemotron OCR model, extracts the meaningful fields into a validated schema, and stores them as structured records in a cloud database for a restricted finance group.",
    points: [
      "OCR layer powered by NVIDIA Nemotron: document images are normalised (deskew, contrast, resolution) and read into layout-aware text, so tables, line items and totals keep their structure.",
      "An LLM maps the OCR output onto a strict, typed schema (vendor, invoice number, dates, line items, tax, totals) validated with Pydantic; totals are cross-checked against line items before anything is saved.",
      "Fields below a confidence threshold, or records that fail validation, are flagged for human review instead of being written silently.",
      "Recurring documents are de-duplicated on key fields, and every extraction is stored with its source image reference for a full audit trail.",
      "Security as a first-order requirement: access restricted to nominated individuals, with credentials and data kept server-side behind authenticated APIs.",
    ],
    stack: ["NVIDIA Nemotron OCR", "LLM Extraction", "Pydantic Schemas", "FastAPI", "Cloud Database", "Access Control"],
  },
  {
    title: "Content Factory Engine",
    kicker: "Generative AI · Web intelligence",
    status: "live",
    summary:
      "A generative content engine for the university's Digital Marketing team: it researches sources on the web with Crawl4AI under strict crawl limits, then turns that grounded context into on-brand marketing content.",
    points: [
      "Web research with Crawl4AI: pages are fetched asynchronously, stripped of boilerplate and converted to clean, LLM-ready Markdown.",
      "Restricted by design: every page is capped at a fixed token budget (N tokens), so no single source can flood the context, costs stay predictable, and only the most relevant content is kept.",
      "Crawling is scoped to approved sources and limited depth, keeping the engine's footprint controlled and its inputs auditable.",
      "The budgeted context feeds the generation step, so drafts are grounded in real sources rather than the model's memory; output is refined iteratively against the marketing team's feedback.",
    ],
    stack: ["Crawl4AI", "Token Budgeting", "LLMs", "Python", "Content Pipeline"],
  },
  {
    title: "Admissions Outreach Automation",
    kicker: "Lead qualification",
    status: "live",
    summary:
      "Automated admissions outreach for two school campuses, turning a slow manual qualification process into a pipeline that runs on infrastructure I administer end to end.",
    points: [
      "Lead qualification cut from weeks to 2–3 days.",
      "Two independent deployments, each running against its own data sources, campus workflows and stakeholders.",
      "All production infrastructure administered single-handedly.",
    ],
    metrics: [
      { value: "400", label: "qualified leads per 1,000 attempts" },
      { value: "2–3 days", label: "down from weeks" },
      { value: "5+ mo", label: "continuous uptime" },
    ],
    stack: ["Email Automation", "Lead Qualification", "Webhooks", "Self-hosted Infra"],
  },
];

export type FeaturedProject = {
  title: string;
  description: string;
  tech: string[];
  category: string;
  href?: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Transparent RAG",
    description:
      "A RAG pipeline built from the algorithms up — BM25, rank fusion, reranking and evaluation hand-implemented — with a dashboard that audits every answer, claim by claim.",
    tech: ["Python", "BM25", "Cross-encoder", "Next.js"],
    category: "Generative AI",
    href: "https://scratch-rag.vercel.app",
  },
  {
    title: "Guru AI — Placement Preparation Platform",
    description:
      "LangGraph multi-agent platform with voice interview simulation, RAG resume chat and an LLM-as-Judge evaluation engine.",
    tech: ["LangGraph", "RAG", "FastAPI", "Celery"],
    category: "Agentic AI",
  },
  {
    title: "Voice Interview Bot",
    description:
      "Speak a question, hear an answer: Whisper transcription, an LLM persona and text-to-speech in one conversational loop.",
    tech: ["Groq Whisper", "LLM", "gTTS", "Streamlit"],
    category: "Generative AI",
    href: "https://github.com/aadiikun/interview-voice-bot",
  },
];

/* ------------------------------- ABOUT ------------------------------- */

export const aboutIntro =
  "I'm Aadi — an AI & Automation Engineer and a National Level combat sports athlete. I build multi-agent orchestration, RAG pipelines and the backends and infrastructure they run on, and I own every layer from the first stakeholder conversation to a deployed, maintained system.";

export const skills = [
  { category: "Languages", items: ["Python", "SQL", "JavaScript", "R", "C++", "C"] },
  {
    category: "AI & LLMs",
    items: ["LangChain", "LangGraph", "Agentic Systems", "Multi-Agent Architecture", "RAG", "Vector Search", "Prompt & Context Engineering", "LLM-as-Judge", "Fine-Tuning (LoRA, QLoRA, PEFT)", "OpenAI API", "Hugging Face", "Transformers"],
  },
  { category: "ML/DL Frameworks", items: ["PyTorch", "TensorFlow", "scikit-learn", "Keras", "XGBoost", "Prophet"] },
  { category: "Algorithms", items: ["Regresion", "Clustering", "Classification", "Random Forest", "XGBoost", "SVM"] },
  { category: "Backend & Automation", items: ["FastAPI", "n8n", "Celery", "REST APIs", "Webhooks", "PostgreSQL", "Redis", "Qdrant", "Flask", "Streamlit"] },
  { category: "Infrastructure", items: ["Docker", "Nginx", "Linux", "Supervisor", "Uvicorn", "DigitalOcean", "Git", "Next.js", "Vercel"] },
  { category: "Data Visualisation Tools", items: ["Power BI", "DAX", "Tableau", "Excel", "Pandas", "NumPy", "Matplotlib", "Seaborn"] },
];

export const timeline = [
  {
    year: "Feb 2026-Present",
    title: "AI and Automation Engineer @ IILM University, Delhi",
    description:
      "Sole engineer for AI systems across 3 universities and 5 schools. Designed, built and deployed 11 production AI applications end to end — 8 live and in daily use — owning cloud infrastructure, databases, deployment and model evaluation.",
  },
  {
    year: "Nov 2024-Feb 2025",
    title: "Power BI Analyst Intern @ Techoon Software Solutions",
    description:
      "Built 6 dashboards improving reporting speed by 35%; automated performance tracking with DAX, reducing manual effort by 40%. Conducted root-cause analysis across 3 business units, communicating directly with the client.",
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
    year: "Nov 2021-Aug 2025",
    title: "B.Tech, Industrial and Production Engineering @ IERT Allahabad",
    description:
      "Pursued bachelor of technology from Institute of Engineering and Rural Technology, Prayagraj. Graduated with a CGPA of 8.0/10",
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

export const philosophy = [
  "I believe in engineering AI systems that combine precision with creativity. My work draws from cutting-edge research, modern neural architectures, and a passion for problem-solving at scale.",
  "Consequentialism or Deontology? Your choice tells a lot about you.",
];

/* ----------------------------- PROJECTS ------------------------------ */

export type Project = {
  title: string;
  description: string;
  category: string;
  tech: string[];
  code: string;
  /** Omitted when there is no deployed demo; the card then shows Code only. */
  demo?: string;
  /** The headline project: gets the animated border trail. */
  flagship?: boolean;
};

export const projectCategories = ["All", "Generative AI", "Agentic AI", "Machine Learning", "Deep Learning", "Data Analytics", "PowerBI"];

export const projects: Project[] = [
  {
    title: "Transparent RAG — RAG from scratch, audited",
    description:
      "A retrieval-augmented generation pipeline built from the algorithms up, with a dashboard that shows every stage working and then audits the answer. Naive and transparent pipelines run side by side: structure-aware chunking, dense + BM25 retrieval, reciprocal rank fusion and cross-encoder reranking. Faithfulness, relevancy and precision/recall are each rendered with their evidence. No LangChain, no LlamaIndex.",
    category: "Generative AI",
    tech: ["Python", "BM25", "Rank Fusion", "Cross-encoder", "Sentence-Transformers", "FastAPI", "Next.js"],
    code: "https://github.com/aadiikun/Scratch-RAG",
    demo: "https://scratch-rag.vercel.app",
    flagship: true,
  },
  {
    title: "Voice Interview Bot",
    description:
      "A voice-first interview bot that answers as me. Speech is recorded in the browser, transcribed with Groq's Whisper large-v3, answered by an LLM grounded in a detailed persona, and spoken back with text-to-speech — a full conversational loop with history.",
    category: "Generative AI",
    tech: ["Python", "Groq", "Whisper", "gTTS", "Streamlit"],
    code: "https://github.com/aadiikun/interview-voice-bot",
  },
  {
    title: "Custom Blog Writing Agent",
    description:
      "A LangGraph agent that plans and writes long-form blogs: a router decides whether web research is needed, an orchestrator breaks the post into tasks, parallel workers draft sections, and a reducer merges them and plans, generates and places images. Iterated across five notebook versions into a backend and Streamlit front end.",
    category: "Agentic AI",
    tech: ["LangGraph", "Pydantic", "Tavily", "OpenAI", "Streamlit"],
    code: "https://github.com/aadiikun/Custom-Blog-Writing-Agent",
  },
  {
    title: "YouTube-to-Blog Crew",
    description:
      "A CrewAI multi-agent crew: a researcher agent searches a YouTube channel for content on a topic, and a writer agent turns it into an engaging tech blog post.",
    category: "Agentic AI",
    tech: ["CrewAI", "Groq", "LLaMA 3.1", "Python"],
    code: "https://github.com/aadiikun/CrewAI-",
  },
  {
    title: "Insurance Premium Prediction API",
    description:
      "A trained ML model served as a production-style API: FastAPI with Pydantic input validation, health and versioning endpoints, packaged with Docker.",
    category: "Machine Learning",
    tech: ["FastAPI", "Pydantic", "scikit-learn", "Docker"],
    code: "https://github.com/aadiikun/Insurance-premium-API-With-Docker-",
  },
  {
    title: "Resume Screening NLP App",
    description:
      "Predicts the job role a resume is best suited for: text cleaning, TF-IDF features and a trained classifier behind a Streamlit upload interface.",
    category: "Machine Learning",
    tech: ["Python", "NLP", "TF-IDF", "scikit-learn", "Streamlit"],
    code: "https://github.com/aadiikun/cautious-goggles",
  },
  {
    title: "RAG + LLM based Chatbot with PDF upload and conversational history",
    description:
      "Context-aware conversational AI using Retrieval Augmented Generation (RAG) with LangChain and vector databases. Integrates custom knowledge bases for domain-specific responses.",
    category: "Generative AI",
    tech: ["LangChain", "Groq", "Streamlit", "RAG", "Python"],
    code: "https://github.com/aadiikun/Q-A-Conversation-with-PDF-using-Groq-LLM-and-Hugging-face_Embeddings",
    demo: "https://q-a-conversation-with-pdf-using-groq-llm-and-hugging-faceembed.streamlit.app/",
  },
  {
    title: "Agents and Tools",
    description:
      "This project helps us understand what actually goes behind the wall of user-display--How an AI thinks!",
    category: "Generative AI",
    tech: ["LangChain", "Groq", "Streamlit", "Python", "Agents"],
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
    description: "LSTM backed deep learning project which can ",
    category: "Deep Learning",
    tech: ["LSTM", "Python", "RNN", "TensorFlow", "Keras"],
    code: "https://github.com/aadiikun/IMDB-Sentiment-Analysis-LSTM",
    demo: "https://imdb-sentiment-analysis-lstm-ht9u5bcg5cf9swfanpfjgn.streamlit.app/",
  },
  {
    title: "Next word predictor Model--Hamlet Dataset",
    description: "LSTM powered next word prediction system.",
    category: "Deep Learning",
    tech: ["Python", "TensorFlow", "scikit-learn", "LSTM"],
    code: "https://github.com/aadiikun/Next-Word-Prediction--Hamlet-Dataset",
    demo: "https://github.com/aadiikun/Next-Word-Prediction--Hamlet-Dataset",
  },
  {
    title: "Real-Estate Price Prediction Model",
    description: "Machine Learning model used to predict the price of properties in the city of Bangalore.",
    category: "Machine Learning",
    tech: ["Python", "Random Forest", "scikit-learn", "Jupyter Notebook", "Feature Engineering"],
    code: "https://github.com/aadiikun/Real-Estate-Price-Predictor",
    demo: "https://github.com/aadiikun/Real-Estate-Price-Predictor",
  },
  {
    title: "Classic Titanic Survival Prediction Model",
    description:
      "A kaggle notebook created to predict the survival of a person in the titanic crash by considering various possibilites.",
    category: "Machine Learning",
    tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook", "Feature Engineering"],
    code: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest",
    demo: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest",
  },
  {
    title: "Iris Flower Classification Model -AdaBoost",
    description:
      "A kaggle notebook created to predict the type of flower based on the various physiological factors like petal length,sepal length etc.",
    category: "Machine Learning",
    tech: ["Python", "AdaBoost Algorithm", "scikit-learn", "Kaggle Notebook", "Feature Engineering"],
    code: "https://www.kaggle.com/code/adityapandey0808/iris-dataset-adaboost-method-94",
    demo: "https://www.kaggle.com/code/adityapandey0808/iris-dataset-adaboost-method-94",
  },
  {
    title: "Heart Disease Prediction Model",
    description:
      "A kaggle notebook created to predict if a person with a specific kind of lifestyle will have heart disease or not.",
    category: "Machine Learning",
    tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook", "Feature Engineering"],
    code: "https://www.kaggle.com/code/adityapandey0808/heart-disease-random-forest",
    demo: "https://www.kaggle.com/code/adityapandey0808/heart-disease-random-forest",
  },
  {
    title: "Dry Eye Disease Prediction Model",
    description:
      "A kaggle notebook created to predict if the person with certian symptoms can have the dry eye disease or not.",
    category: "Machine Learning",
    tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook", "Feature Engineering"],
    code: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
    demo: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
  },
  {
    title: "Insurance Premium Availibilty Model",
    description:
      "A kaggle notebook created to predict what kind of insurance premium a person could get basd on their lifestyle.",
    category: "Machine Learning",
    tech: ["Python", "Random Forest", "scikit-learn", "Kaggle Notebook", "Feature Engineering"],
    code: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
    demo: "https://www.kaggle.com/code/adityapandey0808/titanic-random-forest/edit",
  },
  {
    title: "Cats vs Dogs Image Classification Model -CNN",
    description:
      "A google colab notebook meant to classify between the image of a cat and a dog using Convulational Neural Networks",
    category: "Deep Learning",
    tech: ["Python", "CNN", "TensorFlow", "Google Colab Notebook", "Data Augmentation"],
    code: "https://colab.research.google.com/drive/16DAPgkxvlpqjYV3UBVydLTZI6dg6-_6w?usp=sharing",
    demo: "https://colab.research.google.com/drive/16DAPgkxvlpqjYV3UBVydLTZI6dg6-_6w?usp=sharing",
  },
  {
    title: "Classic MNSIT Dataset Model -CNN",
    description:
      "A google colab notebook to predict the number written on an image using Convulational Neural Networks.",
    category: "Deep Learning",
    tech: ["Python", "CNN", "TensorFlow", "Keras"],
    code: "https://colab.research.google.com/drive/1SqETl3Zi1EEesdJfEv6_QimB-M-YjKGx?usp=sharing",
    demo: "https://colab.research.google.com/drive/1SqETl3Zi1EEesdJfEv6_QimB-M-YjKGx?usp=sharing",
  },
  {
    title: "Bank Loan Case Study-Presentation",
    description:
      "A data analytics project that derives insights from a given csv dataset which helps us make data driven decisions.",
    category: "Data Analytics",
    tech: ["Python", "Excel", "Visualization", "PowerPoint", "Story Telling"],
    code: "https://drive.google.com/drive/folders/1dbOfifmrVnSILkQsVxnL7kjuWhkfFa9X?usp=sharing",
    demo: "https://drive.google.com/drive/folders/1dbOfifmrVnSILkQsVxnL7kjuWhkfFa9X?usp=sharing",
  },
  {
    title: "Hiring Process Analytics-Presentation",
    description:
      "A data analytics project that derives insights from a given csv dataset which helps us understand the decisions made during the process of hiring an individual.",
    category: "Data Analytics",
    tech: ["Python", "Excel", "Visualization", "PowerPoint", "Story Telling"],
    code: "https://drive.google.com/drive/folders/1uY506ffk2o7IDRgjiUx1k1vo2f2r1QpP?usp=drive_link",
    demo: "https://drive.google.com/drive/folders/1uY506ffk2o7IDRgjiUx1k1vo2f2r1QpP?usp=drive_link",
  },
  {
    title: "Impact of Car features on profitablity-Presentation",
    description:
      "A data analytics project that derives insights from a given csv dataset which tells which car features prove to be the most profitable.",
    category: "Data Analytics",
    tech: ["Python", "Excel", "Visualization", "PowerPoint", "Story Telling"],
    code: "https://drive.google.com/drive/folders/1PaimmH2_zD0kw5p3gc99NKG5dN8mw-7Y?usp=drive_link",
    demo: "https://drive.google.com/drive/folders/1PaimmH2_zD0kw5p3gc99NKG5dN8mw-7Y?usp=drive_link",
  },
  {
    title: "Instagram User Analytics-Presentation",
    description:
      "A data analytics project that derives insights from a given csv dataset which can help us understand the engagement of individuals on Instagram..",
    category: "Data Analytics",
    tech: ["Python", "Excel", "Visualization", "PowerPoint", "Story Telling"],
    code: "https://drive.google.com/drive/folders/1NZ-TkFkfJBnULEiOsQ5BS6OXFhv9oQLY?usp=drive_link",
    demo: "https://drive.google.com/drive/folders/1NZ-TkFkfJBnULEiOsQ5BS6OXFhv9oQLY?usp=drive_link",
  },
  {
    title: "ABC Call Volume Analytics-Presentation",
    description:
      "A data analytics project that derives insights from a given csv dataset which tells us the inforgraphics in a busy call centre which can help us manage our staff better.",
    category: "Data Analytics",
    tech: ["Python", "Excel", "Visualization", "PowerPoint", "Story Telling"],
    code: "https://drive.google.com/drive/folders/10DlAMQzr88nmxip0gyUbh0a-KtVwvpug?usp=drive_link",
    demo: "https://drive.google.com/drive/folders/10DlAMQzr88nmxip0gyUbh0a-KtVwvpug?usp=drive_link",
  },
  {
    title: "IMDB Movie Analytics-Presentation",
    description:
      "A data analytics project that derives insights from a given csv dataset which can help us what are the key qualitites in a movie that help it become highly rated on IMDB",
    category: "Data Analytics",
    tech: ["Python", "Excel", "Visualization", "PowerPoint", "Story Telling"],
    code: "https://drive.google.com/drive/folders/1m0nWFr6IBMOaAb0GGmgvENsfNZ8kr5-Z?usp=drive_link",
    demo: "https://drive.google.com/drive/folders/1m0nWFr6IBMOaAb0GGmgvENsfNZ8kr5-Z?usp=drive_link",
  },
  {
    title: "Amazon Sales -PowerBI Report",
    description:
      "A PowerBI Report showcasing the sales done by Amazon in various cities of India and its' revenue generated for the same.",
    category: "PowerBI",
    tech: ["PowerBI", "Visualization", "Story Telling"],
    code: "https://github.com/aadiikun/Dashboards/blob/main/Amazon%20Dashboard.pbix",
    demo: "https://github.com/aadiikun/Dashboards/blob/main/Amazon%20Dashboard.pbix",
  },
  {
    title: "India Bank Analysis-PowerBI Report",
    description:
      "A PowerBI Report showcasing various graphs which can be understood to make efficient data-driven decisions",
    category: "PowerBI",
    tech: ["PowerBI", "Visualization", "Story Telling"],
    code: "https://drive.google.com/file/d/1glwIKgC3_3w7FI4prGUVIKYdIsE9mK5v/view?usp=sharing",
    demo: "https://drive.google.com/file/d/1glwIKgC3_3w7FI4prGUVIKYdIsE9mK5v/view?usp=sharing",
  },
  {
    title: "Natural Disasters in 2017 in America -PowerBI report",
    description:
      "A PowerBI report covering the analytics of all the natural disasters occured in America in the yaer 2017",
    category: "PowerBI",
    tech: ["PowerBI", "Visualization", "Story Telling"],
    code: "https://drive.google.com/file/d/1SuPsTddL2pErpnq-CFlsJcp45g06UpY0/view?usp=sharing",
    demo: "https://drive.google.com/file/d/1SuPsTddL2pErpnq-CFlsJcp45g06UpY0/view?usp=sharing",
  },
  {
    title: "Sales Report- PowerBI Report",
    description: "A PowerBI report which analyses the sales data of a pizza shop.",
    category: "PowerBI",
    tech: ["PowerBI", "Visualization", "Story Telling"],
    code: "https://drive.google.com/file/d/1g3VYSLTxXkFZ-3TKH7aXb7SKUA4OX5tF/view?usp=sharing",
    demo: "https://drive.google.com/file/d/1g3VYSLTxXkFZ-3TKH7aXb7SKUA4OX5tF/view?usp=sharing",
  },
  {
    title: "Personality Survey- PowerBI Report",
    description: "A PowerBI report to analyse different traits across men and women.",
    category: "PowerBI",
    tech: ["PowerBI", "Visualization", "Story Telling"],
    code: "https://drive.google.com/file/d/1s11IQo366EqJCBYq6C1EKRHxmrFVz3Uy/view?usp=drive_link",
    demo: "https://drive.google.com/file/d/1s11IQo366EqJCBYq6C1EKRHxmrFVz3Uy/view?usp=drive_link",
  },
  {
    title: "Toughest Sport- PowerBI Report",
    description:
      "A PowerBI Report to analyse and understand different types of sports in the world and which is the toughest among them all.",
    category: "PowerBI",
    tech: ["PowerBI", "Visualization", "Story Telling"],
    code: "https://drive.google.com/file/d/1qoWD8KIOugi0GQ4sLtimivPM_BjcWCK_/view?usp=drive_link",
    demo: "https://drive.google.com/file/d/1qoWD8KIOugi0GQ4sLtimivPM_BjcWCK_/view?usp=drive_link",
  },
  {
    title: "IT Tickets - PowerBI Report",
    description:
      "A PowerBI Report to analyse and understand how many tickets are raised in a company and what department is raising the most tickets.",
    category: "PowerBI",
    tech: ["PowerBI", "Visualization", "Story Telling"],
    code: "https://drive.google.com/file/d/1mNw65nuryivTkJl-77jVXHgI-7FkLZ-p/view?usp=sharing",
    demo: "https://drive.google.com/file/d/1mNw65nuryivTkJl-77jVXHgI-7FkLZ-p/view?usp=sharing",
  },
];

/* --------------------------- ACHIEVEMENTS ---------------------------- */

export const certifications = [
  {
    title: "On-Site PowerBI Developer Internship",
    issuer: "Techoon Software Solution",
    date: "Feb 2025",
    description: "On-site internship for PowerBI dashboard development.",
    link: "https://drive.google.com/file/d/134Mg3c6Jzwae4dDFm9yxp5fMKXgNOCpJ/view?usp=sharing",
  },
  {
    title: "Data Analyst Trainee",
    issuer: "Trainity",
    date: "July 2024",
    description: "Data Analytics training with 8 hands on projects",
    link: "https://drive.google.com/file/d/16ueEjTm-FIoiUc8jh09wpAXjHOAKTjee/view?usp=sharing",
  },
  {
    title: "Front End Development Internship",
    issuer: "KiraBiz Tech",
    date: "Dec 2023",
    description: "Frontend Software development using HTML,CSS,JS,React+Redux",
    link: "https://drive.google.com/file/d/1ZA4IxtQ0Hysy5TlNvCdvmJ14HlezH2oA/view?usp=drive_link",
  },
  {
    title: "Generative AI Specialization",
    issuer: "Udemy",
    date: "Oct 2025",
    description: "NLP,Generative AI models, LangChain, RAG, Agents,Python ",
    link: "https://drive.google.com/file/d/1iVxqdqqkVDEcvYPQklVGaHhCgjAFDgsp/view?usp=sharing",
  },
  {
    title: "Data Science Applied Mathematics Specialisation",
    issuer: "Udemy",
    date: "Oct 2025",
    description: "Linear Algebra, Probablility, Statitcs, ML/DL Algorithms",
    link: "https://drive.google.com/file/d/1iXkYwozkMoYHpM9FI-Ds4Apt7pdglbVu/view?usp=drive_link",
  },
  {
    title: "PowerBI- Advance DAX Specialisation",
    issuer: "Udemy",
    date: "Feb 2025",
    description: "Report creation, Data Modelling, Data Cleaning, DAX, Grammar of Graphs",
    link: "https://drive.google.com/file/d/167O-OBECTTd4xpiTiL2rhV4xqr6QRSPq/view?usp=drive_link",
  },
  {
    title: "Prompt Engineering Specialization",
    issuer: "Coursera-IBM",
    date: "Feb 2024",
    description:
      "Prompt Engineering Fundamentals, Chain of Thought, Tree of thought, Type of prompting techniques",
    link: "https://drive.google.com/file/d/1ZLD1VxFumPNYlcv4LhtFrszPXvZBG1mF/view?usp=drive_link",
  },
  {
    title: "Data Analytics Specialisation",
    issuer: "Microsoft+Linkedin",
    date: "Feb 2025",
    description:
      "Understanding in-depth concepts behind data analysis and various other operations that follow the production line",
    link: "https://drive.google.com/file/d/1pofqpWee0enexHyYhgH_hAz2hI5oNGmO/view?usp=drive_link",
  },
  {
    title: "Machine Learning Algorithms",
    issuer: "Udemy",
    date: "Nov 2025",
    description:
      "Indepth understanding of machine learning algorithms and the mathematics behind their functions.",
    link: "https://drive.google.com/file/d/1OSLk7_OhzWexgBjki4FeLo6-QEOBlMp-/view?usp=sharing",
  },
  {
    title: "Deep Learning Architecture",
    issuer: "Udemy",
    date: "Nov 2025",
    description: "Understanding of ANN,CNN,RNN,LSTM,Transformers and implementing projects with the same.",
    link: "https://drive.google.com/file/d/1l6h3QQFJMmPAfhhRs0dhOAeOn2U74dl7/view?usp=drive_link",
  },
];

export const achievements = [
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
] as { title: string; description: string; date?: string }[];

export const proficiency = [
  { name: "Machine Learning", level: 90 },
  { name: "Deep Learning", level: 85 },
  { name: "Generative AI", level: 80 },
  { name: "Data Analytics", level: 95 },
  { name: "Python Programming", level: 95 },
];

/* ------------------------------ CONTACT ------------------------------ */

export const contactIntro =
  "I'm open to freelance projects, collaboration, mentorship, and interesting AI/ML work. Reach out via any of the channels below — I usually reply within 24–48 hours.";

export const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/achievements", label: "Achievements" },
  { path: "/writing", label: "Writing" },
  { path: "/contact", label: "Contact" },
];
