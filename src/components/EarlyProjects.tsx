import { EARLY_PROJECTS } from "@/config/project.config";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
export default function EarlyProjects() {
  return (
    <section
      tabIndex={-1}
      id="early-projects"
      aria-labelledby="early-projects-heading"
      className="wrap block"
    >
      <h2 id="early-projects-heading">Early projects</h2>
      <p className="early-intro">
        I built these projects while preparing for my first engineering role. I
        started with JavaScript game logic and explored how Next.js renders
        pages.
      </p>
      <div className="projects">
        {EARLY_PROJECTS.map((p) => (
          <article key={p.title}>
            <a href={p.live}>
              <Image
                src={p.image}
                alt=""
                sizes="(max-width:740px) 92vw, 520px"
              />
              <h3>
                {p.title} <FiArrowUpRight aria-hidden="true" />
              </h3>
            </a>
            <p>{p.description}</p>
            <a
              className="source"
              aria-label={`View source for ${p.title}`}
              href={p.github}
            >
              <FiGithub aria-hidden="true" /> View source
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
