import { SOCIAL_LINKS } from "@/config/common.config";
import { FiArrowUpRight } from "react-icons/fi";
export default function ContactSection() {
  return (
    <footer id="contact">
      <div className="wrap block">
        <h2>Get in touch</h2>
        <a className="email" href={SOCIAL_LINKS[2].href}>
          trilokharmukh@gmail.com <FiArrowUpRight />
        </a>
        <div className="links">
          {SOCIAL_LINKS.filter((l) => l.label !== "Email").map((l) => (
            <a key={l.label} href={l.href}>
              {l.icon} {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
