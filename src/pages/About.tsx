import { GraduationCap, Award, Code, Database, Brain, Sparkles } from "lucide-react";

const About = () => {
  const skills = [
    { category: "Languages", items: ["Python", "SQL", "JavaScript", "R"] },
    { category: "ML/DL Frameworks", items: ["TensorFlow", "PyTorch", "scikit-learn", "Keras"] },
    { category: "Gen AI Tools", items: ["LangChain", "OpenAI API", "Hugging Face", "LlamaIndex"] },
    { category: "Data Tools", items: ["Power BI", "Tableau", "Pandas", "NumPy"] },
    { category: "Cloud & MLOps", items: ["AWS", "Azure", "Docker", "Git"] },
  ];

  const timeline = [
    {
      year: "2024",
      title: "Trainity Data Science Traineeship",
      description: "Advanced training in Machine Learning, Deep Learning, and Generative AI"
    },
    {
      year: "2023",
      title: "Tata Forage Simulation",
      description: "Data Visualization and Business Intelligence projects"
    },
    {
      year: "2022",
      title: "Started AI Journey",
      description: "Began exploring Machine Learning and Data Science fundamentals"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-20 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            I'm Aadi, a passionate Data Scientist and AI Developer dedicated to leveraging 
            artificial intelligence to solve real-world problems. With a strong foundation 
            in Machine Learning, Deep Learning, and Generative AI, I transform data into 
            actionable insights and build intelligent systems that make a difference.
          </p>
        </div>

        {/* Journey Section */}
        <section className="mb-20 animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">My Journey</h2>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="glass-card p-6 rounded-xl flex flex-col md:flex-row gap-6 animate-fade-in-left"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                      <GraduationCap className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-primary font-semibold mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-20 animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Skills & Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skillGroup, index) => (
                <div
                  key={index}
                  className="glass-card p-6 rounded-xl animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {skillGroup.category.includes("ML") ? (
                      <Brain className="w-6 h-6 text-primary" />
                    ) : skillGroup.category.includes("Gen AI") ? (
                      <Sparkles className="w-6 h-6 text-primary" />
                    ) : skillGroup.category.includes("Data") ? (
                      <Database className="w-6 h-6 text-primary" />
                    ) : (
                      <Code className="w-6 h-6 text-primary" />
                    )}
                    <h3 className="text-lg font-bold">{skillGroup.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="animate-fade-in">
          <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-xl">
            <div className="text-center">
              <Award className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-6">My Philosophy</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I believe that the most powerful AI solutions are those that combine technical 
                excellence with practical applicability. As a lifelong learner, I'm constantly 
                experimenting with new techniques and frameworks, pushing the boundaries of 
                what's possible with data and artificial intelligence.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My goal is to bridge the gap between cutting-edge research and real-world 
                applications, creating AI systems that are not just technically impressive, 
                but also genuinely useful and accessible.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
