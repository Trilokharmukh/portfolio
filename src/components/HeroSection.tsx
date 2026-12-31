import Image from "next/image";
import { FiArrowDown, FiMapPin, FiCode, FiMousePointer } from "react-icons/fi";
import { SOCIAL_LINKS } from "@/config/common.config";
import photo from "../../public/images/trilok.jpg";

export default function HeroSection() {
  return (
    <section className="hero wrap">
      <div className="bio">
        <div className="location">
          <FiMapPin /> Mumbai, India
        </div>
        <h1>Trilok Harmukh</h1>
        <p className="role">Senior Frontend Engineer</p>
        <p className="intro">
          I’ve spent 4+ years building commerce experiences with React, Next.js
          and TypeScript. At <a href="https://www.zilo.one">Zilo</a>, I built
          the web storefront from the ground up.
        </p>
        <div className="actions">
          <a className="button primary" href="#experience">
            View my work <FiArrowDown />
          </a>
          {SOCIAL_LINKS.slice(0, 3).map((link) => (
            <a
              className="social"
              aria-label={link.label}
              key={link.label}
              href={link.href}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="portrait">
        <div className="frame">
          <Image
            src={photo}
            priority
            alt="Trilok Harmukh"
            sizes="(max-width: 740px) 230px, 390px"
          />
        </div>
        <span className="code" aria-hidden="true">
          <FiCode />
        </span>
        <span className="pointer" aria-hidden="true">
          <FiMousePointer />
        </span>
      </div>
    </section>
  );
}
