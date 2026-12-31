import { PROJECTS } from "@/config/project.config";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
export default function ProjectsSection() {
  return (
    <section id="projects" className="wrap block">
      <h2>Side projects</h2>
      <div className="projects">
        {PROJECTS.map((p) => (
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
