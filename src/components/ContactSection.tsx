import { SOCIAL_LINKS } from "@/config/common.config";
import { FiArrowUpRight } from "react-icons/fi";
export default function ContactSection() {
  return (
    <footer tabIndex={-1} id="contact" aria-labelledby="contact-heading">
      <div className="wrap block">
        <h2 id="contact-heading">Get in touch</h2>
        <a className="email" href={SOCIAL_LINKS[2].href}>
          trilokharmukh@gmail.com <FiArrowUpRight aria-hidden="true" />
        </a>
        <div className="links">
          {SOCIAL_LINKS.filter((l) => l.label !== "Email").map((l) => (
            <a key={l.label} href={l.href}>
              <span aria-hidden="true">{l.icon}</span> {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
