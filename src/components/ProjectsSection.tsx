import { PROFESSIONAL_PROJECTS } from "@/config/project.config";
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
          <h3>Zilo Web</h3>
          <strong>React · Next.js · TypeScript · TanStack Query</strong>
          <p>
            I built Zilo’s fashion storefront from scratch. One challenge was
            keeping a shopper’s place while they explored hundreds of products.
          </p>
          <p>
            I virtualized the grid and cached each page of results. Shoppers can
            open a product and return to the same row without downloading
            earlier pages again.
          </p>
          <a className="button dark" href="https://www.zilo.one">
            Visit Zilo <FiArrowUpRight />
          </a>
        </div>
        <Image src="/images/storefront.svg" alt="" width={420} height={320} />
      </article>
      {PROFESSIONAL_PROJECTS.map((project) => (
        <article className="case" key={project.title}>
          <div>
            <h3>{project.title}</h3>
            <strong>{project.stack}</strong>
          </div>
          <p>{project.story}</p>
        </article>
      ))}
    </section>
  );
}
