import { origin, description, work } from "@/config/site";
import { EXPERIENCES } from "@/config/experience.config";
import { SKILLS } from "@/config/common.config";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    [
      "# Trilok Kumar Harmukh",
      description,
      `[Portfolio](${origin}/)`,
      "## Experience",
      ...EXPERIENCES.flatMap((job) => [
        `### ${job.company} — ${job.role} (${job.dates})`,
        job.summary,
        ...job.details,
      ]),
      "## Projects",
      ...work.flatMap((p) => ["### " + p.title, p.story]),
      "## Skills",
      ...Object.entries(SKILLS).map(
        ([key, values]) => `### ${key}\n\n${values.join(", ")}`,
      ),
    ].join("\n\n") + "\n",
  );
}
