import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Briefcase, Calendar } from "lucide-react";

export default function ExperienceSection() {
  const [ref, isInView] = useInView();

  const experiences = [
    {
      title: "Frontend Developer",
      company: "Azzrak",
      period: "2024 - Present",
      description:
        "Building modern, responsive web applications with React and TypeScript. Collaborating with cross-functional teams to deliver high-quality user experiences and implementing best practices in frontend development.",
      highlights: [
        "Developed and maintained multiple production applications",
        "Implemented responsive designs with Tailwind CSS",
        "Optimized application performance and user experience",
        "Collaborated with backend teams for seamless API integration",
      ],
    },
    {
      title: "Computer Science & Statistics Student",
      company: "Faculty of Science",
      period: "2021 - 2026 (Expected)",
      description:
        "Pursuing a comprehensive education in Computer Science and Statistics, gaining strong foundations in algorithms, data structures, software engineering, and statistical analysis.",
      highlights: [
        "Strong academic performance in CS fundamentals",
        "Applied statistical methods to real-world problems",
        "Completed projects in web development and data analysis",
        "Active participation in coding competitions and hackathons",
      ],
    },
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2023 - 2024",
      description:
        "Worked with various clients to create custom websites and web applications. Gained experience in project management, client communication, and full-stack development.",
      highlights: [
        "Delivered 10+ successful client projects",
        "Built responsive landing pages and portfolios",
        "Implemented modern UI/UX design principles",
        "Managed end-to-end project lifecycle",
      ],
    },
  ];

  return (
    <section ref={ref} className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-500" />

          {/* Timeline items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
                className={`relative flex ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col gap-8`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"} pl-16 md:pl-0`}>
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border border-purple-500/20 backdrop-blur-sm group hover:border-purple-500/40 transition-all">
                    <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? "md:justify-end" : ""} text-muted-foreground`}>
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <h3 className="text-2xl mb-1">{exp.title}</h3>
                    <div className={`flex items-center gap-2 mb-4 ${index % 2 === 0 ? "md:justify-end" : ""} text-foreground/60`}>
                      <Briefcase className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                      {exp.highlights.map((highlight) => (
                        <li key={highlight} className="text-sm text-foreground/70">
                          • {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 border-4 border-background" />

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
