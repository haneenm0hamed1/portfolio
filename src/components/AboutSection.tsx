import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "React", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "JavaScript", level: 95 },
  { name: "HTML/CSS", level: 98 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Three.js", level: 80 },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
          snap: {
            snapTo: (progress) => {
              const points = [0, 0.2, 0.4, 0.6, 0.8, 1];
              return points.reduce((prev, curr) =>
                Math.abs(curr - progress) < Math.abs(prev - progress) ? curr : prev
              );
            },
            duration: { min: 0.2, max: 0.4 },
            ease: "power2.inOut",
          },
        },
      });

      // Phase 1: Title
      tl.fromTo(
        ".about-title",
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" },
        0
      );

      // Phase 2: Bio card
      tl.fromTo(
        bioRef.current,
        { opacity: 0, x: -100, rotateY: -15 },
        { opacity: 1, x: 0, rotateY: 0, duration: 1, ease: "power2.out" },
        0.2
      );

      // Phase 3: Skills section
      tl.fromTo(
        skillsRef.current,
        { opacity: 0, x: 100 },
        { opacity: 1, x: 0, duration: 1, ease: "power2.out" },
        0.4
      );

      // Phase 4: Skill bars one by one
      progressRefs.current.forEach((ref, index) => {
        if (!ref) return;
        tl.fromTo(
          ref,
          { width: "0%" },
          { width: `${skills[index].level}%`, duration: 0.5, ease: "power2.out" },
          0.6 + index * 0.05
        );
      });

      // Phase 5: Fade out
      tl.to(
        [bioRef.current, skillsRef.current],
        { opacity: 0, y: -50, duration: 0.8, stagger: 0.1 },
        0.9
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0f] z-20"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Title */}
        <div className="about-title text-center mb-12 lg:mb-16 opacity-0">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Bio */}
          <div
            ref={bioRef}
            className="opacity-0"
            style={{ perspective: "1000px" }}
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border border-purple-500/20 backdrop-blur-sm">
              <p className="text-base sm:text-lg leading-relaxed text-gray-300 mb-4">
                I'm Haneen Mohamed, a passionate Frontend Developer currently working at Azzrak with over 1 year of professional experience.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-gray-300 mb-4">
                Currently pursuing my degree in Computer Science and Statistics at the Faculty of Science.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-gray-300">
                My approach focuses on clean code, innovative design patterns, and delivering high-performance solutions.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div ref={skillsRef} className="opacity-0">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 lg:mb-8 text-white">
              Technical Skills
            </h3>
            <div className="space-y-4 sm:space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 text-sm sm:text-base">{skill.name}</span>
                    <span className="text-purple-400 font-bold text-sm sm:text-base">{skill.level}%</span>
                  </div>
                  <div className="h-2.5 sm:h-3 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      ref={(el) => { progressRefs.current[index] = el; }}
                      className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-full relative"
                      style={{ width: "0%" }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}