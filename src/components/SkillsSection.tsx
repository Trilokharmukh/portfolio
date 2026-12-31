import { SKILLS } from "@/config/common.config";
export default function SkillsSection() {
  return (
    <section id="skills" className="wrap block">
      <h2>Technical skills</h2>
      {Object.entries(SKILLS).map(([name, skills]) => (
        <div key={name} className="row">
          <h3>{name}</h3>
          <p>{skills.join(" · ")}</p>
        </div>
      ))}
    </section>
  );
}
