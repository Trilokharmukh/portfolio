import { PROFESSIONAL_PROJECTS, ZILO_WEB } from "@/config/project.config";
import { FiArrowUpRight, FiArrowDown } from "react-icons/fi";

export default function ProjectsSection() {
  return (
    <section
      tabIndex={-1}
      id="projects"
      aria-labelledby="projects-heading"
      className="wrap block"
    >
      <div className="project-heading">
        <h2 id="projects-heading">Featured projects</h2>
        <a className="source" href="#early-projects">
          Early projects <FiArrowDown aria-hidden="true" />
        </a>
      </div>
      <article className="flagship">
        <div>
          <h3>Zilo Web</h3>
          <strong>React · Next.js · TypeScript · TanStack Query</strong>
          <a className="button dark" href="https://www.zilo.one">
            Visit Zilo <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div>
          {ZILO_WEB.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </article>
      {PROFESSIONAL_PROJECTS.map((project) => (
        <article className="case" key={project.title}>
          <div>
            <h3>
              {project.url ? (
                <a href={project.url}>
                  {project.title} <FiArrowUpRight aria-hidden="true" />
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
