import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Machine Learning", "Deep Learning", "Generative AI", "Data Analytics"];

  const projects = [
    {
      title: "AI-Powered Sentiment Analyzer",
      description: "Advanced sentiment analysis using transformer-based models (BERT, RoBERTa) to classify emotions in text data with 95% accuracy. Deployed as a REST API for real-time analysis.",
      category: "Deep Learning",
      tech: ["Python", "PyTorch", "Transformers", "FastAPI"],
      github: "#",
      demo: "#"
    },
    {
      title: "Customer Churn Prediction Model",
      description: "Machine learning pipeline predicting customer churn with 88% accuracy. Includes feature engineering, model selection, and SHAP explainability analysis.",
      category: "Machine Learning",
      tech: ["Python", "scikit-learn", "XGBoost", "SHAP"],
      github: "#",
      demo: "#"
    },
    {
      title: "Gen AI Chatbot with RAG",
      description: "Context-aware conversational AI using Retrieval Augmented Generation (RAG) with LangChain and vector databases. Integrates custom knowledge bases for domain-specific responses.",
      category: "Generative AI",
      tech: ["LangChain", "OpenAI", "Pinecone", "Python"],
      github: "#",
      demo: "#"
    },
    {
      title: "Sales Forecasting Dashboard",
      description: "Interactive Power BI dashboard with predictive analytics for sales forecasting. Includes time series analysis, trend visualization, and what-if scenarios.",
      category: "Data Analytics",
      tech: ["Power BI", "Python", "SQL", "Prophet"],
      github: "#",
      demo: "#"
    },
    {
      title: "Image Classification CNN",
      description: "Convolutional Neural Network for multi-class image classification achieving 92% accuracy. Implemented transfer learning with ResNet and custom data augmentation strategies.",
      category: "Deep Learning",
      tech: ["TensorFlow", "Keras", "Python", "OpenCV"],
      github: "#",
      demo: "#"
    },
    {
      title: "Automated Report Generator",
      description: "LLM-powered system that automatically generates business reports from structured data. Uses GPT-4 for natural language generation with custom prompting techniques.",
      category: "Generative AI",
      tech: ["OpenAI API", "Python", "Pandas", "LangChain"],
      github: "#",
      demo: "#"
    },
    {
      title: "Recommendation System",
      description: "Collaborative filtering recommendation engine using matrix factorization and neural collaborative filtering. Deployed with A/B testing framework.",
      category: "Machine Learning",
      tech: ["Python", "TensorFlow", "scikit-learn", "Redis"],
      github: "#",
      demo: "#"
    },
    {
      title: "Real-time Anomaly Detection",
      description: "Time series anomaly detection system using Isolation Forest and LSTM autoencoders. Monitors system metrics and alerts on unusual patterns.",
      category: "Deep Learning",
      tech: ["Python", "PyTorch", "scikit-learn", "Grafana"],
      github: "#",
      demo: "#"
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my work in AI, Machine Learning, and Data Science
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              onClick={() => setActiveFilter(category)}
              className={activeFilter === category ? "btn-primary" : "border-primary/30 hover:bg-primary/10"}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="glass-card-hover p-6 rounded-xl animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="mb-4">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {project.category}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">
                    <Github size={16} className="mr-2" />
                    Code
                  </Button>
                </a>
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" className="btn-primary">
                    <ExternalLink size={16} className="mr-2" />
                    Demo
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
