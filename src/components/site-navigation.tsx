
"use client";

import { useState } from "react";

interface Props {
  name: string;
}

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export default function SiteNavigation({ name }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar">
        <a
          href="#"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          {name}<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={menuOpen ? "menu-line open" : "menu-line"} />
          <span className={menuOpen ? "menu-line open" : "menu-line"} />
        </button>

        <div className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's talk <span>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
