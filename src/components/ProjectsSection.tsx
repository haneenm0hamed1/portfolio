import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Modern shopping experience with real-time inventory, cart management, and seamless checkout flow",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
    tech: ["React", "TypeScript", "Tailwind", "Stripe"],
    github: "#",
    live: "#",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "3D Portfolio Builder",
    description: "Interactive portfolio creator with Three.js integration and customizable themes",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop",
    tech: ["React", "Three.js", "WebGL", "Motion"],
    github: "#",
    live: "#",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "AI Chat Application",
    description: "Real-time messaging app with AI-powered features and modern UI",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&h=500&fit=crop",
    tech: ["React", "WebSocket", "Node.js", "AI API"],
    github: "#",
    live: "#",
    color: "from-cyan-500 to-purple-500",
  },
  {
    title: "Task Management Dashboard",
    description: "Collaborative workspace with drag-and-drop, analytics, and team features",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
    tech: ["React", "DnD Kit", "Charts", "Firebase"],
    github: "#",
    live: "#",
    color: "from-pink-500 to-blue-500",
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = useCallback((index: number) => {
    const clampedIndex = Math.max(0, Math.min(projects.length - 1, index));
    setCurrentIndex(clampedIndex);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 0.5,
          snap: {
            snapTo: (progress) => {
              const snapPoints = [0, 0.25, 0.5, 0.75, 1];
              return snapPoints.reduce((prev, curr) =>
                Math.abs(curr - progress) < Math.abs(prev - progress) ? curr : prev
              );
            },
            duration: { min: 0.15, max: 0.35 },
            ease: "power2.out",
          },
          onUpdate: (self) => {
            const progress = self.progress;
            const newIndex = Math.min(Math.floor(progress * 4), 3);
            setCurrentIndex(newIndex);
          },
        },
      });

      // Phase 1: Title
      tl.fromTo(
        ".projects-title",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0
      );

      // Phase 2: Cards container
      tl.fromTo(
        ".projects-cards",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
        0.1
      );

      // Phase 3: Fade out
      tl.to(
        ".projects-content",
        { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" },
        0.9
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0f] z-20"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="projects-content relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Title */}
        <div className="projects-title text-center mb-8 lg:mb-12 opacity-0">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Cards - Absolute Positioning */}
        <div className="projects-cards relative h-[400px] sm:h-[450px] lg:h-[500px] opacity-0">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className={`absolute inset-0 transition-all duration-500 ${
                index === currentIndex 
                  ? 'opacity-100 scale-100 translate-x-0' 
                  : index < currentIndex 
                    ? 'opacity-0 scale-95 -translate-x-full' 
                    : 'opacity-0 scale-95 translate-x-full'
              }`}
            >
              <div className="h-full rounded-2xl overflow-hidden border border-purple-500/20 bg-[#0f0f1a]/90 backdrop-blur-sm">
                <div className="flex flex-col lg:flex-row h-full">
                  {/* Image Side */}
                  <div className="relative lg:w-1/2 h-48 sm:h-56 lg:h-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] via-transparent to-transparent lg:bg-gradient-to-r" />
                    
                    {/* Counter */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-xs font-mono text-white">
                      {index + 1} / {projects.length}
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-center">
                    <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-white">
                      {project.title}
                    </h3>
                    <p className="text-base sm:text-lg text-gray-400 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1.5 text-sm rounded-full bg-gradient-to-r ${project.color}/10 border border-purple-500/20 text-gray-300`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-sm"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                      <a
                        href={project.live}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-violet-600 text-white hover:from-purple-500 hover:to-violet-500 transition-all text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => goToSlide(currentIndex - 1)}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-30"
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex gap-3">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'bg-purple-500 w-8' 
                    : 'bg-gray-600 w-2 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => goToSlide(currentIndex + 1)}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-30"
            disabled={currentIndex === projects.length - 1}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 max-w-md mx-auto">
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / projects.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-purple-500/20 rounded-tl-2xl" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-500/20 rounded-br-2xl" />
    </section>
  );
}