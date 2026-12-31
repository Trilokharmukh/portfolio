"use client";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    navigation.current?.querySelector("a")?.focus();
    const desktop = window.matchMedia("(min-width: 821px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  return (
    <header id="home">
      <div className="wrap bar">
        <a href="#home" className="brand" aria-label="TH. Trilok Harmukh, home">
          TH<span>.</span>
        </a>
        <div
          className="menu"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setOpen(false);
          }}
          onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
        >
          <button
            type="button"
            ref={toggle}
            aria-controls="navigation"
            aria-expanded={open}
            aria-label="Navigation menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
          <nav
            ref={navigation}
            aria-label="Primary"
            id="navigation"
            className={open ? "open" : ""}
          >
            {["Experience", "Projects", "Skills", "Contact"].map((name) => (
              <a
                key={name}
                href={"#" + name.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
        <a className="button dark" href="mailto:trilokharmukh@gmail.com">
          Let’s talk <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
