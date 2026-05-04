import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Coffee, Code, Users, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: Code,
    value: 30,
    suffix: "+",
    label: "Projects Completed",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    textColor: "text-purple-400",
  },
  {
    icon: Users,
    value: 15,
    suffix: "+",
    label: "Happy Clients",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    textColor: "text-blue-400",
  },
  {
    icon: Coffee,
    value: 500,
    suffix: "+",
    label: "Cups of Coffee",
    color: "from-cyan-500 to-purple-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    textColor: "text-cyan-400",
  },
  {
    icon: Award,
    value: 1,
    suffix: "+",
    label: "Year Experience",
    color: "from-pink-500 to-blue-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    textColor: "text-pink-400",
  },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Pin the section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
          snap: {
            snapTo: (progress) => {
              const snapPoints = [0, 0.2, 0.4, 0.6, 0.8, 1];
              return snapPoints.reduce((prev, curr) =>
                Math.abs(curr - progress) < Math.abs(prev - progress) ? curr : prev
              );
            },
            duration: { min: 0.2, max: 0.4 },
            delay: 0.1,
            ease: "power2.inOut",
          },
        },
      });

      // Phase 1: Header appears
      tl.fromTo(
        ".stats-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0
      );

      // Phase 2-5: Cards appear one by one
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        tl.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.8, rotateY: -15 },
          { opacity: 1, y: 0, scale: 1, rotateY: 0, duration: 0.8, ease: "back.out(1.7)" },
          0.15 + index * 0.18
        );

        // Counter animation
        const counter = countersRef.current[index];
        const stat = stats[index];
        
        if (counter) {
          const obj = { value: 0 };
          tl.to(obj, {
            value: stat.value,
            duration: 0.6,
            ease: "power2.out",
            onUpdate: () => {
              counter.textContent = `${Math.floor(obj.value)}${stat.suffix}`;
            },
          }, 0.15 + index * 0.18 + 0.1);
        }
      });

      // Phase 6: Glow effect
      tl.to(
        ".stats-glow",
        { opacity: 0.4, duration: 0.5 },
        0.85
      );

      // Phase 7: Fade out
      tl.to(
        ".stats-container",
        { opacity: 0, y: -30, duration: 0.8, ease: "power2.in" },
        0.9
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0f] z-20"
    >
      {/* CSS-only Background Effects (no Three.js) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[200px]" />
        
        {/* Floating particles using CSS */}
        {Array.from({ length: 20 }).map((_, i) => (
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

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

      {/* Content */}
      <div className="stats-container relative z-10 max-w-7xl mx-auto px-6 py-24">
        {/* Header */}
        <div className="stats-header text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            By The Numbers
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="relative group opacity-0"
                style={{ perspective: "1000px" }}
              >
                <div className={`p-6 rounded-2xl ${stat.bgColor} border ${stat.borderColor} backdrop-blur-sm text-center transition-all duration-300 hover:scale-105 hover:${stat.borderColor.replace('/20', '/50')}`}>
                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${stat.color} p-0.5`}>
                    <div className="w-full h-full bg-[#0a0a0f] rounded-xl flex items-center justify-center">
                      <Icon className={`w-8 h-8 ${stat.textColor}`} />
                    </div>
                  </div>

                  {/* Counter */}
                  <span
                    ref={(el) => { countersRef.current[index] = el; }}
                    className={`text-4xl md:text-5xl mb-2 font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent block`}
                  >
                    0{stat.suffix}
                  </span>

                  {/* Label */}
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </div>

                {/* Glow Effect */}
                <div className={`stats-glow absolute -inset-0.5 bg-gradient-to-r ${stat.color} rounded-2xl opacity-0 blur-xl -z-10 group-hover:opacity-30 transition-opacity duration-300`} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-purple-500/20 rounded-tl-2xl" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-500/20 rounded-br-2xl" />
    </section>
  );
}