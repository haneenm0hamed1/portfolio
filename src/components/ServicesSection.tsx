import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Smartphone, Globe, Sparkles, Boxes, Zap, Palette } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Building responsive, high-performance web applications with modern frameworks and best practices.",
    features: ["React & TypeScript", "Progressive Web Apps", "API Integration", "State Management"],
    color: "from-purple-500 to-blue-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Creating pixel-perfect, mobile-first designs that work seamlessly across all devices and screen sizes.",
    features: ["Mobile-First Approach", "Cross-Browser Compatible", "Adaptive Layouts", "Touch Optimized"],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Sparkles,
    title: "UI/UX Design",
    description: "Crafting beautiful, intuitive interfaces with focus on user experience and modern design principles.",
    features: ["Wireframing", "Prototyping", "User Research", "Design Systems"],
    color: "from-cyan-500 to-purple-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: Boxes,
    title: "3D & Interactive",
    description: "Adding depth to web experiences with Three.js, WebGL, and creative animations that engage users.",
    features: ["3D Graphics", "WebGL Effects", "Interactive Scenes", "Physics Simulations"],
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Ensuring blazing-fast load times and smooth interactions through advanced optimization techniques.",
    features: ["Code Splitting", "Lazy Loading", "Bundle Optimization", "Caching Strategies"],
    color: "from-pink-500 to-blue-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    description: "Developing cohesive visual identities that align with your brand and resonate with your audience.",
    features: ["Color Systems", "Typography", "Component Libraries", "Style Guides"],
    color: "from-blue-500 to-purple-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-400",
  },
];

export default function ServicesSection() {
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
          end: "+=600%", // ← زودنا لـ 600% عشان 6 cards
          pin: true,
          scrub: 0.5,
          snap: {
            snapTo: 1 / 6, // 6 services
            duration: { min: 0.1, max: 0.3 },
            ease: "power1.inOut",
          },
          onUpdate: (self) => {
            const progress = self.progress;
            const newIndex = Math.min(Math.floor(progress * 6), 5);
            
            if (newIndex !== activeIndexRef.current) {
              activeIndexRef.current = newIndex;
              updateActiveState(newIndex);
            }
            
            if (progressRef.current) {
              progressRef.current.style.width = `${((newIndex + 1) / 6) * 100}%`;
            }
          },
        },
      });

      // Phase 1: Title
      tl.fromTo(
        ".services-title",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0
      );

      // Phase 2-7: Cards appear with smaller stagger
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        // Simpler animations - all from bottom
        tl.fromTo(
          card,
          { 
            opacity: 0, 
            y: 50,
            scale: 0.9,
          },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 0.5, 
            ease: "power2.out" 
          },
          0.08 + index * 0.12 // ← stagger أصغر
        );

        // Features list stagger
        const features = card.querySelectorAll('.service-feature');
        tl.fromTo(
          features,
          { opacity: 0, x: -10 },
          { 
            opacity: 1, 
            x: 0,
            duration: 0.2, 
            stagger: 0.05,
            ease: "power2.out" 
          },
          0.08 + index * 0.12 + 0.1
        );
      });

      // Phase 8: Fade out
      tl.to(
        ".services-container",
        { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" },
        0.95
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const updateActiveState = (index: number) => {
    // Update progress dots
    document.querySelectorAll('.service-dot').forEach((dot, i) => {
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
        card.classList.add('ring-2', 'ring-purple-500/30');
        card.classList.remove('opacity-50');
      } else if (i < index) {
        card.classList.remove('ring-2', 'ring-purple-500/30', 'opacity-50');
      } else {
        card.classList.add('opacity-50');
        card.classList.remove('ring-2', 'ring-purple-500/30');
      }
    });

    // Update label
    if (labelRef.current) {
      labelRef.current.textContent = `${index + 1} / ${services.length} — ${services[index]?.title}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0f] z-20"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="services-container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        {/* Title */}
        <div className="services-title text-center mb-12 lg:mb-16 opacity-0">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Services I Offer
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-4" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Comprehensive solutions for your digital needs
          </p>
          
          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {services.map((_, index) => (
              <div
                key={index}
                className="service-dot h-1.5 rounded-full transition-all duration-300 bg-gray-700 w-4"
              />
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className={`group relative opacity-0 ${service.bgColor} border ${service.borderColor} backdrop-blur-sm rounded-2xl p-6 sm:p-8 hover:border-purple-500/40 transition-all`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-br ${service.color} p-0.5`}>
                  <div className="w-full h-full bg-[#0a0a0f] rounded-xl flex items-center justify-center">
                    <Icon className={`w-7 h-7 sm:w-8 sm:h-8 ${service.iconColor}`} />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="service-feature flex items-center gap-2 text-sm text-gray-300">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Glow effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.color} rounded-2xl opacity-0 blur-xl -z-10 group-hover:opacity-25 transition-opacity duration-300`} />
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
            1 / 6 — Web Development
          </span>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-purple-500/20 rounded-tl-2xl" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-500/20 rounded-br-2xl" />
    </section>
  );
}