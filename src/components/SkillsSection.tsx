import { SKILLS } from "@/config/common.config";
export default function SkillsSection() {
  return (
    <section
      tabIndex={-1}
      id="skills"
      aria-labelledby="skills-heading"
      className="wrap block"
    >
      <h2 id="skills-heading">Technical skills</h2>
      {Object.entries(SKILLS).map(([name, skills]) => (
        <div key={name} className="row">
          <h3>{name}</h3>
          <p>{skills.join(" · ")}</p>
        </div>
      ))}
    </section>
  );
}
