import { useEffect } from "react";
import NavigationBar from "./components/NavigationBar";
import Background3D from "./components/Background3D";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import StatsSection from "./components/StatsSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import TechStackSection from "./components/TechStackSection";
import ServicesSection from "./components/ServicesSection"; 
import ExperienceSection from "./components/ExperienceSection";
import CodeShowcaseSection from "./components/CodeShowcaseSection";
import ContactSection from "./components/ContactSection";

export default function App() {

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* 3D Animated Background */}
      <Background3D />

      {/* Navigation */}
      <NavigationBar />

      {/* Main Content */}
      <main>
        <section id="home">
          <HeroSection />
        </section>
        <section id="about">
          <AboutSection />
        </section>
        <StatsSection />
        <section id="projects">
          <ProjectsSection />
        </section>
        <section id="skills">
          <SkillsSection />
        </section>
        <TechStackSection />
        <ServicesSection />
        <section id="experience">
          <ExperienceSection />
        </section>
     
        <CodeShowcaseSection />
        <section id="contact">
          <ContactSection />
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 border-t border-purple-500/20">
          <div className="max-w-7xl mx-auto text-center text-muted-foreground">
            <p>© 2026 Haneen Mohamed. Crafted with passion and code.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
