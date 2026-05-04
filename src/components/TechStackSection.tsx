import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  { name: "React", icon: "⚛️", color: "from-purple-500 to-blue-500" },
  { name: "TypeScript", icon: "📘", color: "from-blue-500 to-cyan-500" },
  { name: "JavaScript", icon: "🟨", color: "from-yellow-500 to-orange-500" },
  { name: "HTML5", icon: "🌐", color: "from-orange-500 to-red-500" },
  { name: "CSS3", icon: "🎨", color: "from-blue-500 to-purple-500" },
  { name: "Tailwind", icon: "💨", color: "from-cyan-500 to-blue-500" },
  { name: "Three.js", icon: "🎲", color: "from-purple-500 to-pink-500" },
  { name: "Node.js", icon: "🟢", color: "from-green-500 to-emerald-500" },
  { name: "Git", icon: "🔀", color: "from-red-500 to-orange-500" },
  { name: "Figma", icon: "🎯", color: "from-pink-500 to-purple-500" },
  { name: "Vite", icon: "⚡", color: "from-yellow-500 to-purple-500" },
  { name: "Firebase", icon: "🔥", color: "from-orange-500 to-yellow-500" },
];

export default function TechStackSection() {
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
          end: "+=500%",
          pin: true,
          scrub: 0.5,
          snap: {
            snapTo: 1 / 12, // 12 technologies
            duration: { min: 0.1, max: 0.3 },
            ease: "power1.inOut",
          },
          onUpdate: (self) => {
            const progress = self.progress;
            const newIndex = Math.min(Math.floor(progress * 12), 11);
            
            if (newIndex !== activeIndexRef.current) {
              activeIndexRef.current = newIndex;
              updateActiveState(newIndex);
            }
            
            if (progressRef.current) {
              progressRef.current.style.width = `${((newIndex + 1) / 12) * 100}%`;
            }
          },
        },
      });

      // Phase 1: Title
      tl.fromTo(
        ".tech-title",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0
      );

      // Phase 2-13: Icons appear one by one with spiral animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        // Spiral positions
        const angle = (index / 12) * Math.PI * 2;
        const radius = 150;
        const startX = Math.cos(angle) * radius;
        const startY = Math.sin(angle) * radius;

        tl.fromTo(
          card,
          { 
            opacity: 0, 
            x: startX, 
            y: startY, 
            scale: 0,
            rotateZ: -180,
          },
          { 
            opacity: 1, 
            x: 0, 
            y: 0, 
            scale: 1,
            rotateZ: 0,
            duration: 0.6, 
            ease: "back.out(1.7)" 
          },
          0.05 + index * 0.08
        );
      });

      // Phase 14: Fade out
      tl.to(
        ".tech-container",
        { opacity: 0, scale: 0.9, duration: 0.5, ease: "power2.in" },
        0.95
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const updateActiveState = (index: number) => {
    // Update progress dots
    document.querySelectorAll('.tech-dot').forEach((dot, i) => {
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
      if (i === index) {
        card.classList.add('ring-2', 'ring-purple-500/50', 'scale-110');
        card.classList.remove('opacity-50');
      } else if (i < index) {
        card.classList.remove('ring-2', 'ring-purple-500/50', 'scale-110', 'opacity-50');
      } else {
        card.classList.add('opacity-50');
        card.classList.remove('ring-2', 'ring-purple-500/50', 'scale-110');
      }
    });

    // Update label
    if (labelRef.current) {
      labelRef.current.textContent = `${index + 1} / ${technologies.length} — ${technologies[index]?.name}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="tech"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0f] z-20"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
        
        {/* Floating particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="tech-container relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        {/* Title */}
        <div className="tech-title text-center mb-12 lg:mb-16 opacity-0">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Tech Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-4" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Technologies I work with daily
          </p>
          
          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {technologies.map((_, index) => (
              <div
                key={index}
                className="tech-dot h-1.5 rounded-full transition-all duration-300 bg-gray-700 w-4"
              />
            ))}
          </div>
        </div>

        {/* Tech Icons Grid */}
        <div className="relative min-h-[300px] sm:min-h-[400px] flex flex-wrap justify-center items-center gap-4 sm:gap-6">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group relative opacity-0 transition-all duration-300"
            >
              <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br ${tech.color}/10 border border-purple-500/20 backdrop-blur-sm flex flex-col items-center justify-center gap-2 hover:border-purple-500/50 transition-all cursor-pointer hover:scale-110 hover:rotate-3`}>
                <span className="text-3xl sm:text-4xl">{tech.icon}</span>
                <span className="text-xs sm:text-sm text-gray-300">{tech.name}</span>
              </div>

              {/* Glow effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${tech.color} rounded-2xl opacity-0 blur-xl -z-10 group-hover:opacity-30 transition-opacity duration-300`} />
            </div>
          ))}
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
            1 / 12 — React
          </span>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-purple-500/20 rounded-tl-2xl" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-500/20 rounded-br-2xl" />
    </section>
  );
}