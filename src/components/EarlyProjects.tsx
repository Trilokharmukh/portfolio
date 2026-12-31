import { EARLY_PROJECTS } from "@/config/project.config";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
export default function EarlyProjects() {
  return (
    <section id="early-projects" className="wrap block">
      <h2>Early projects</h2>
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
                {p.title} <FiArrowUpRight />
              </h3>
            </a>
            <p>{p.description}</p>
            <a className="source" href={p.github}>
              <FiGithub /> View source
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
