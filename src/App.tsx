import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import ScientificUniverse3D from './components/ScientificUniverse3D';
import HeroSection from './components/HeroSection';
import AboutAndEducation from './components/AboutAndEducation';
import SkillsWall from './components/SkillsWall';
import ProjectsShowcase from './components/ProjectsShowcase';
import ResearchUniverse from './components/ResearchUniverse';
import FoundationAndResume from './components/FoundationAndResume';
import ContactAndFooter from './components/ContactAndFooter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F8FAFC]">
      <div className="noise-overlay" aria-hidden="true" />
      <ScientificUniverse3D />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutAndEducation />
        <SkillsWall />
        <ProjectsShowcase />
        <ResearchUniverse />
        <FoundationAndResume />
        <ContactAndFooter />
      </main>
    </div>
  );
}
