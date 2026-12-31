import EarlyProjects from "@/components/EarlyProjects";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main id="home">
      <Navbar />
      <HeroSection />
      <ExperienceSection />

      <ProjectsSection />
      <SkillsSection />
      <EarlyProjects />
      <ContactSection />
    </main>
  );
}
