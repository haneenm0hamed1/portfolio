import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=350%",
          pin: true,
          scrub: 1.5,
          snap: {
            snapTo: (progress) => {
              const points = [0, 0.15, 0.35, 0.55, 0.75, 1];
              return points.reduce((prev, curr) =>
                Math.abs(curr - progress) < Math.abs(prev - progress) ? curr : prev
              );
            },
            duration: { min: 0.3, max: 0.6 },
            ease: "power2.inOut",
          },
        },
      });

      // Phase 1: Background
      tl.fromTo(".hero-bg", { opacity: 0 }, { opacity: 1, duration: 1 }, 0);

      // Phase 2: 3D Visual (CSS sphere)
      tl.fromTo(
        ".hero-visual",
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 2, ease: "power3.out" },
        0.1
      );

      // Phase 3: Name
      tl.fromTo(
        ".hero-name span",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "back.out(1.7)" },
        0.3
      );

      // Phase 4: Mohamed
      tl.fromTo(
        ".hero-mohamed",
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
        0.5
      );

      // Phase 5: Title
      tl.fromTo(
        ".hero-title",
        { opacity: 0, y: 30, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power2.out" },
        0.5
      );

      // Phase 6: Description
      tl.fromTo(
        ".hero-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        0.6
      );

      // Phase 7: Buttons
      tl.fromTo(
        ".hero-btn",
        { opacity: 0, scale: 0, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "elastic.out(1, 0.5)" },
        0.7
      );

      // Phase 8: Stats
      tl.fromTo(
        ".hero-stat",
        { opacity: 0, x: 50, scale: 0.8 },
        { opacity: 1, x: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        0.5
      );

      // Phase 9: SMOOTH fade out
      tl.to(
        textRef.current,
        { opacity: 0, y: -60, duration: 2, ease: "power2.inOut" },
        0.85
      );
      
      tl.to(
        ".hero-visual",
        { opacity: 0, scale: 0.8, duration: 2, ease: "power2.inOut" },
        0.85
      );

      tl.to(
        ".hero-bg",
        { opacity: 0.2, duration: 1.5 },
        0.9
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nameChars = "Haneen".split("");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0f] z-30"
    >
      {/* Background */}
      <div className="hero-bg absolute inset-0 opacity-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[200px]" />
        
        {/* CSS Floating Particles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-20">
          
          {/* Left: Text */}
          <div ref={textRef} className="space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="hero-status inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-full w-full bg-emerald-500" />
              </span>
              <span className="text-xs sm:text-sm font-mono text-emerald-400 tracking-wider">AVAILABLE FOR WORK</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-none">
              <span className="block overflow-hidden">
                {nameChars.map((char, i) => (
                  <span
                    key={i}
                    className="hero-name inline-block bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent opacity-0"
                  >
                    {char}
                  </span>
                ))}
              </span>
              <span className="hero-mohamed block text-white mt-1 lg:mt-2 opacity-0">
                Haneen Mohamed
              </span>
            </h1>

            <div className="hero-title relative opacity-0 inline-block">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg blur opacity-20" />
              <div className="relative text-lg sm:text-xl lg:text-2xl font-mono text-cyan-300 bg-black/50 px-3 sm:px-4 py-2 rounded-lg border border-cyan-500/20">
                {"<"}Front-End Developer{"/>"}
              </div>
            </div>

            <p className="hero-desc text-base sm:text-lg text-gray-400 max-w-lg mx-auto lg:mx-0 leading-relaxed opacity-0 px-4 lg:px-0">
              Crafting immersive digital experiences where design meets code. 
              Building interfaces that live at the intersection of creativity and engineering.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 lg:px-0">
              <a
                href="#projects"
                className="hero-btn group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-xl font-semibold text-white overflow-hidden transition-all hover:scale-105 active:scale-95 opacity-0 text-sm sm:text-base"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center gap-2">
                  View Projects
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </a>

              <a
                href="#contact"
                className="hero-btn px-6 sm:px-8 py-3 sm:py-4 border border-white/10 bg-white/5 backdrop-blur-sm rounded-xl font-semibold text-white hover:bg-white/10 hover:border-cyan-400/30 transition-all hover:scale-105 active:scale-95 opacity-0 text-sm sm:text-base"
              >
                Contact Me
              </a>
            </div>

            <div className="flex gap-6 sm:gap-8 justify-center lg:justify-start pt-2 sm:pt-4">
              {[
                { num: "3+", label: "Years Exp." },
                { num: "20+", label: "Projects" },
                { num: "∞", label: "Coffee" },
              ].map((stat, i) => (
                <div key={i} className="hero-stat text-center opacity-0">
                  <div className="text-2xl sm:text-3xl font-bold text-white">{stat.num}</div>
                  <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: CSS Visual (بدل Three.js) */}
          <div className="hero-visual relative flex justify-center items-center opacity-0 order-1 lg:order-2">
            {/* CSS Animated Sphere */}
            <div className="relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] lg:w-[350px] lg:h-[350px]">
              {/* Outer glow */}
              <div className="absolute inset-0 bg-purple-500/30 rounded-full blur-[80px] animate-pulse" />
              <div className="absolute inset-8 bg-cyan-500/20 rounded-full blur-[60px] animate-pulse" />
              
              {/* Main sphere */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 opacity-80 animate-morph" />
              
              {/* Inner highlight */}
              <div className="absolute top-1/4 left-1/4 w-1/3 h-1/3 bg-white/20 rounded-full blur-[20px]" />
              
              {/* Orbiting dots */}
              <div className="absolute inset-[-20%] animate-spin-slow">
                <div className="absolute top-0 left-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              </div>
              <div className="absolute inset-[-30%] animate-spin-reverse">
                <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-3 z-30">
        <span className="text-[8px] sm:text-[10px] font-mono text-gray-500 tracking-[0.3em]">SCROLL</span>
        <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1 sm:p-1.5">
          <div className="w-1 h-2 sm:w-1.5 sm:h-3 bg-cyan-400 rounded-full animate-bounce" />
        </div>
      </div>

      {/* Corners */}
      <div className="absolute top-4 sm:top-8 left-4 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-purple-500/30 rounded-tl-2xl sm:rounded-tl-3xl" />
      <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-cyan-500/30 rounded-br-2xl sm:rounded-br-3xl" />
    </section>
  );
}