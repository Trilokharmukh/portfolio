import Image from "next/image";
import {
  FiDownload,
  FiArrowDown,
  FiCode,
  FiMousePointer,
} from "react-icons/fi";
import { SOCIAL_LINKS } from "@/config/common.config";
import photo from "../../public/images/trilok.jpg";

export default function HeroSection() {
  return (
    <section className="hero wrap">
      <div className="bio">
        <h1>Trilok Harmukh</h1>
        <p className="role">Senior Frontend Engineer</p>
        <p className="intro">
          I’ve spent 4+ years building commerce experiences with React, Next.js,
          Vue.js, and Nuxt.js. At <a href="https://www.zilo.one">Zilo</a>, I
          built the web storefront from the ground up.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            View my work <FiArrowDown aria-hidden="true" />
          </a>
          <a
            className="button resume"
            href="/Trilok_Harmukh_Resume.pdf"
            download
          >
            Download résumé<span className="sr-only"> (PDF)</span>{" "}
            <FiDownload aria-hidden="true" />
          </a>
        </div>
        <div className="actions profiles">
          {SOCIAL_LINKS.slice(0, 3).map((link) => (
            <a
              className="social"
              aria-label={link.label}
              key={link.label}
              href={link.href}
            >
              <span aria-hidden="true">{link.icon}</span>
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
          <FiCode aria-hidden="true" />
        </span>
        <span className="pointer" aria-hidden="true">
          <FiMousePointer aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
