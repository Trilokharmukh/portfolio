"use client";
import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <a href="#home" className="brand" aria-label="Trilok Harmukh, home">
          TH<span>.</span>
        </a>
        <nav id="navigation" className={open ? "open" : ""}>
          {["Experience", "Projects", "Skills", "Contact"].map((name) => (
            <a key={name} href={"#" + name.toLowerCase()}>
              {name}
            </a>
          ))}
        </nav>
        <a className="button dark" href="mailto:trilokharmukh@gmail.com">
          Let’s talk <FiArrowUpRight />
        </a>
        <button
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
