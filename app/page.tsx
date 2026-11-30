import ExperienceSection from "@/components/ExperienceSection";
import FooterContact from "@/components/FooterContact";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import ResearchSection from "@/components/ResearchSection";
import ScrollProgressRail from "@/components/ScrollProgressRail";
import SectionEdge from "@/components/SectionEdge";
import StackSection from "@/components/StackSection";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[var(--bg-primary,#FFFFFF)]">
      <ScrollProgressRail />
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ExperienceSection />
        {/* Light → Dark transition */}
        <SectionEdge from="light" to="dark" />
        <ProjectsSection />
        {/* Dark → Light transition */}
        <SectionEdge from="dark" to="light" />
        <StackSection />
        <ResearchSection />
      </main>
      <FooterContact />
    </div>
  );
}
