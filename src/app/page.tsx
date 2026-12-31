import EarlyProjects from "@/components/EarlyProjects";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import Navbar from "@/components/Navbar";

import { schema } from "@/config/site";
export const dynamic = "error";
export default function Home() {
  return (
    <main id="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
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
