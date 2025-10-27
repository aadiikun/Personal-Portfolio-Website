import { Award, Trophy, BookOpen, Star } from "lucide-react";

const Achievements = () => {
  const certifications = [
    {
      title: "Trainity Data Science Traineeship",
      issuer: "Trainity",
      date: "2024",
      description: "Comprehensive training in ML, DL, and Gen AI with hands-on projects"
    },
    {
      title: "Tata Forage Data Visualization Simulation",
      issuer: "Tata Group via Forage",
      date: "2023",
      description: "Business Intelligence and Data Visualization certification"
    },
    {
      title: "Microsoft Learn AI Fundamentals",
      issuer: "Microsoft via LinkedIn",
      date: "2023",
      description: "Core concepts of AI, ML, and responsible AI practices"
    },
    {
      title: "Deep Learning Specialization",
      issuer: "Coursera",
      date: "2023",
      description: "Neural Networks, CNNs, RNNs, and Sequence Models"
    }
  ];

  const achievements = [
    {
      title: "Top Performer - Trainity Traineeship",
      description: "Recognized for outstanding performance in capstone projects",
      date: "2024"
    },
    {
      title: "AI Hackathon Participant",
      description: "Built sentiment analysis tool in 48-hour hackathon",
      date: "2023"
    },
    {
      title: "Published Research Paper",
      description: "Co-authored paper on ML applications in healthcare",
      date: "2023"
    }
  ];

  const skills = [
    { name: "Machine Learning", level: 90 },
    { name: "Deep Learning", level: 85 },
    { name: "Generative AI", level: 80 },
    { name: "Data Analytics", level: 95 },
    { name: "Python Programming", level: 95 }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Achievements & <span className="gradient-text">Certifications</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey of continuous learning and professional development
          </p>
        </div>

        {/* Certifications Section */}
        <section className="mb-20 animate-fade-in">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Certifications</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="glass-card p-6 rounded-xl animate-fade-in-left"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                        <Award className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">{cert.title}</h3>
                      <p className="text-sm text-primary mb-2">{cert.issuer}</p>
                      <p className="text-sm text-muted-foreground mb-2">{cert.description}</p>
                      <p className="text-xs text-muted-foreground">{cert.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="mb-20 animate-fade-in">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Notable Achievements</h2>
            </div>
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="glass-card p-6 rounded-xl animate-fade-in-right"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                          <Star className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                        <p className="text-muted-foreground">{achievement.description}</p>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground md:text-right">
                      {achievement.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Progress Section */}
        <section className="animate-fade-in">
          <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-xl">
            <h2 className="text-3xl font-bold mb-8 text-center">Skill Proficiency</h2>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-primary font-semibold">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Achievements;
