
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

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
  const [activeSection, setActiveSection] = useState("home");
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = ["home", "about", "experience", "projects", "skills", "education", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.15, 0.3, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <motion.div
        className="scroll-progress"
        style={reduceMotion ? undefined : { scaleX }}
      />

      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={closeMenu}>
          {name}<span>.</span>
          <small>SOFTWARE ENGINEER</small>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={menuOpen ? "menu-line open" : "menu-line"} />
          <span className={menuOpen ? "menu-line open" : "menu-line"} />
        </button>

        <div
          id="primary-navigation"
          className={menuOpen ? "nav-links nav-open" : "nav-links"}
        >
          {links.map((link) => {
            const sectionId = link.href.slice(1);
            const active = activeSection === sectionId;

            return (
              <a
                key={link.href}
                href={link.href}
                className={active ? "nav-link active" : "nav-link"}
                aria-current={active ? "location" : undefined}
                onClick={closeMenu}
              >
                {link.label}
                {active && <motion.span layoutId="nav-active-indicator" className="nav-active-indicator" />}
              </a>
            );
          })}

          <a
            href="#contact"
            className={activeSection === "contact" ? "nav-contact active" : "nav-contact"}
            onClick={closeMenu}
          >
            Let's talk <span>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
