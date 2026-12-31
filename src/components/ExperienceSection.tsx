import { EXPERIENCES } from "@/config/experience.config";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";

export default function ExperienceSection() {
  return (
    <section id="experience" className="wrap block">
      <h2>Work experience</h2>
      {EXPERIENCES.map((job) => (
        <article className="job" key={job.company}>
          <span aria-hidden="true" className={"logo " + job.logo}>
            {job.logo}
          </span>
          <div className="info">
            <h3>
              {job.url ? (
                <a href={job.url}>
                  {job.company} <FiArrowUpRight />
                </a>
              ) : (
                job.company
              )}
            </h3>
            <strong>{job.role}</strong>
            <span className="date">{job.dates}</span>
            <p>{job.summary}</p>
            {job.details.length > 0 && (
              <details>
                <summary>
                  Engineering highlights <FiPlus />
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
