import CompanyLogo from "./CompanyLogo";
import { EXPERIENCES } from "@/config/experience.config";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";

export default function ExperienceSection() {
  return (
    <section
      tabIndex={-1}
      id="experience"
      aria-labelledby="experience-heading"
      className="wrap block"
    >
      <h2 id="experience-heading">Work experience</h2>
      {EXPERIENCES.map((job) => (
        <article className="job" key={job.company}>
          <div className="company-mark">
            <CompanyLogo brand={job.logo} />
          </div>
          <div className="info">
            <h3>
              <a href={job.url}>
                {job.company} <FiArrowUpRight aria-hidden="true" />
              </a>
            </h3>
            <strong>{job.role}</strong>
            <span className="date">{job.dates}</span>
            <p>{job.summary}</p>
            {job.details.length > 0 && (
              <details>
                <summary
                  aria-label={`Engineering highlights for ${job.company}`}
                >
                  Engineering highlights <FiPlus aria-hidden="true" />
                </summary>
                <ul>
                  {job.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
