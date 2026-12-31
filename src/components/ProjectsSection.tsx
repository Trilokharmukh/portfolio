import CompanyLogo from "./CompanyLogo";
import { PROFESSIONAL_PROJECTS, ZILO_WEB } from "@/config/project.config";
import Image from "next/image";
import { FiArrowUpRight, FiArrowDown } from "react-icons/fi";

export default function ProjectsSection() {
  return (
    <section id="projects" className="wrap block">
      <div className="project-heading">
        <h2>Featured projects</h2>
        <a className="source" href="#early-projects">
          Early projects <FiArrowDown />
        </a>
      </div>
      <article className="flagship">
        <div>
          <h3>
            <CompanyLogo brand="zilo" /> Zilo Web
          </h3>
          <strong>React · Next.js · TypeScript · TanStack Query</strong>
          {ZILO_WEB.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <a className="button dark" href="https://www.zilo.one">
            Visit Zilo <FiArrowUpRight />
          </a>
        </div>
        <Image src="/images/storefront.svg" alt="" width={420} height={320} />
      </article>
      {PROFESSIONAL_PROJECTS.map((project) => (
        <article className="case" key={project.title}>
          <div>
            <h3>
              <CompanyLogo brand={project.brand} />
              {project.url ? (
                <a href={project.url}>
                  {project.title} <FiArrowUpRight />
                </a>
              ) : (
                project.title
              )}
            </h3>
            <strong>{project.stack}</strong>
          </div>
          <p>{project.story}</p>
        </article>
      ))}
    </section>
  );
}
