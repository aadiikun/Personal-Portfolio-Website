import { ArrowRight, Code2, Brain, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Home = () => {
  const featuredProjects = [
    {
      title: "AI-Powered Sentiment Analyzer",
      description: "Deep learning model for real-time sentiment analysis using transformer architecture",
      tech: ["Python", "PyTorch", "Transformers"],
      category: "Deep Learning"
    },
    {
      title: "Predictive Analytics Dashboard",
      description: "Interactive dashboard for business intelligence with predictive modeling",
      tech: ["Python", "Power BI", "SQL"],
      category: "Machine Learning"
    },
    {
      title: "Gen AI Chatbot",
      description: "Context-aware conversational AI using LangChain and LLMs",
      tech: ["LangChain", "OpenAI", "Python"],
      category: "Generative AI"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
          </div>
        </div>

        <div className="relative container mx-auto px-4 md:px-8 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              Hi, I'm <span className="gradient-text">Aadi</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Data Scientist | AI Developer | Innovator
            </p>
            <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto mb-12">
              Turning Data into Decisions. Turning Ideas into Intelligence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to="/projects">
                <Button size="lg" className="btn-primary group">
                  View My Work
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                  Get In Touch
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: Code2, label: "Machine Learning", value: "10+ Projects" },
                { icon: Brain, label: "Deep Learning", value: "5+ Models" },
                { icon: Sparkles, label: "Gen AI", value: "3+ Solutions" }
              ].map((stat, index) => (
                <div key={index} className="glass-card p-6 rounded-xl animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="text-2xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick About Section */}
      <section className="section-padding bg-card/20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              I'm a passionate Data Scientist and AI Developer with expertise in Machine Learning, 
              Deep Learning, and Generative AI. I love turning complex problems into elegant solutions 
              using cutting-edge AI technologies. As a lifelong learner, I constantly explore new 
              techniques and frameworks to push the boundaries of what's possible with data and AI.
            </p>
            <Link to="/about">
              <Button variant="outline" className="border-primary/50 hover:bg-primary/10">
                Learn More About Me
                <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground">Some of my recent work in AI and Data Science</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="glass-card-hover p-6 rounded-xl animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in">
            <Link to="/projects">
              <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                View All Projects
                <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
