import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Palette, Rocket, Zap, Database, Cpu } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    icon: Code2,
    title: "Frontend Development",
    skills: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3"],
    color: "from-purple-500 to-blue-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Palette,
    title: "Styling & Design",
    skills: ["Tailwind CSS", "Styled Components", "Sass", "Figma", "UI/UX"],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Rocket,
    title: "3D & Animation",
    skills: ["Three.js", "Framer Motion", "GSAP", "WebGL", "Canvas API"],
    color: "from-cyan-500 to-purple-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: Zap,
    title: "Tools & Build",
    skills: ["Vite", "Webpack", "Git", "npm/pnpm", "ESLint"],
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Database,
    title: "Backend & APIs",
    skills: ["REST API", "GraphQL", "Node.js", "Firebase", "Supabase"],
    color: "from-pink-500 to-blue-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Cpu,
    title: "Performance",
    skills: ["Code Splitting", "Lazy Loading", "Optimization", "PWA", "SEO"],
    color: "from-blue-500 to-purple-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-400",
  },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%",
          pin: true,
          scrub: 0.5, // ← أبطأ شوية عشان يبقى أسلس
          snap: {
            snapTo: 1 / 6, // ← snap لكل 1/6 من الـ progress (6 cards)
            duration: { min: 0.1, max: 0.3 }, // ← أسرع
            ease: "power1.inOut", // ← أهون
          },
          onUpdate: (self) => {
            const progress = self.progress;
            const newIndex = Math.min(Math.floor(progress * 6), 5);
            
            // Only update if changed
            if (newIndex !== activeIndexRef.current) {
              activeIndexRef.current = newIndex;
              
              // Update DOM directly without React re-render
              updateActiveState(newIndex);
            }
            
            // Update progress bar
            if (progressRef.current) {
              progressRef.current.style.width = `${((newIndex + 1) / 6) * 100}%`;
            }
          },
        },
      });

      // Phase 1: Title
      tl.fromTo(
        ".skills-title",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0
      );

      // Phase 2-7: Cards appear one by one
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const directions = [
          { x: -80, y: 0, rotate: -5 },
          { x: 80, y: 0, rotate: 5 },
          { x: 0, y: -80, rotate: 0 },
          { x: 0, y: 80, rotate: 0 },
          { x: -60, y: -60, rotate: -3 },
          { x: 60, y: 60, rotate: 3 },
        ];

        const dir = directions[index];

        tl.fromTo(
          card,
          { 
            opacity: 0, 
            x: dir.x, 
            y: dir.y, 
            rotateZ: dir.rotate,
            scale: 0.9,
          },
          { 
            opacity: 1, 
            x: 0, 
            y: 0, 
            rotateZ: 0,
            scale: 1,
            duration: 0.6, 
            ease: "power2.out" 
          },
          0.08 + index * 0.14
        );
      });

      // Phase 8: Fade out
      tl.to(
        ".skills-container",
        { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" },
        0.92
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Update active state directly on DOM - NO React re-render!
  const updateActiveState = (index: number) => {
    // Update progress dots
    document.querySelectorAll('.progress-dot').forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('bg-purple-500', 'w-8');
        dot.classList.remove('bg-gray-700', 'w-4');
      } else if (i < index) {
        dot.classList.add('bg-purple-500/50', 'w-4');
        dot.classList.remove('bg-gray-700', 'bg-purple-500', 'w-8');
      } else {
        dot.classList.add('bg-gray-700', 'w-4');
        dot.classList.remove('bg-purple-500', 'bg-purple-500/50', 'w-8');
      }
    });

    // Update cards active state
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const indicator = card.querySelector('.active-indicator');
      if (i === index) {
        card.classList.add('ring-2', 'ring-purple-500/30');
        if (indicator) indicator.classList.remove('hidden');
      } else {
        card.classList.remove('ring-2', 'ring-purple-500/30');
        if (indicator) indicator.classList.add('hidden');
      }
    });

    // Update label
    if (labelRef.current) {
      labelRef.current.textContent = `${index + 1} / ${skillCategories.length} — ${skillCategories[index]?.title}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0f] z-20"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="skills-container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        {/* Title */}
        <div className="skills-title text-center mb-12 lg:mb-16 opacity-0">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-8" />
          
          {/* Progress Dots */}
          <div className="flex justify-center gap-2">
            {skillCategories.map((_, index) => (
              <div
                key={index}
                className="progress-dot h-1.5 rounded-full transition-all duration-300 bg-gray-700 w-4"
              />
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className={`group relative p-4 sm:p-6 rounded-2xl ${category.bgColor} border ${category.borderColor} backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]`}
              >
                {/* Active Indicator (hidden by default) */}
                <div className="active-indicator hidden absolute -top-2 -right-2 w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </div>

                {/* Icon */}
                <div className={`w-12 h-12 sm:w-14 sm:h-14 mb-4 rounded-xl bg-gradient-to-br ${category.color} p-0.5`}>
                  <div className="w-full h-full bg-[#0a0a0f] rounded-xl flex items-center justify-center">
                    <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${category.iconColor}`} />
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-white">
                  {category.title}
                </h3>

                {/* Skills list */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-full bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Glow effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.color} rounded-2xl opacity-0 blur-xl -z-10 group-hover:opacity-20 transition-opacity duration-300`} />
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <div 
              ref={progressRef}
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300"
              style={{ width: '0%' }}
            />
          </div>
        </div>

        {/* Label */}
        <div className="mt-4 text-center">
          <span ref={labelRef} className="text-sm font-mono text-gray-500">
            1 / 6 — Frontend Development
          </span>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-purple-500/20 rounded-tl-2xl" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-500/20 rounded-br-2xl" />
    </section>
  );
}