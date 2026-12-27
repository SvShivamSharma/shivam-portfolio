
"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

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
    const sectionIds = [
      "home",
      "about",
      "experience",
      "projects",
      "skills",
      "education",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  const isContactActive = activeSection === "contact";

  return (
    <header className="site-header-v2">
      <motion.div
        className="header-progress-v2"
        style={reduceMotion ? undefined : { scaleX }}
      />

      <nav className="navbar-v2" aria-label="Main navigation">
        <a
          href="#home"
          className="brand-v2"
          onClick={closeMenu}
          aria-label={`${name}, home`}
        >
          <span className="brand-symbol-v2">S.</span>

          <span className="brand-info-v2">
            <span className="brand-name-v2">{name}</span>
            <span className="brand-role-v2">
              SOFTWARE ENGINEER
            </span>
          </span>
        </a>

        <button
          className={`menu-toggle-v2 ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation-v2"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className="nav-desktop-v2">
          <div className="nav-links-v2">
            {links.map((link) => {
              const sectionId = link.href.slice(1);
              const active = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link-v2 ${active ? "active" : ""}`}
                  aria-current={active ? "location" : undefined}
                >
                  {link.label}

                  {active && (
                    <motion.span
                      layoutId="nav-indicator-v2"
                      className="nav-indicator-v2"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <a
            href="#contact"
            className={`nav-contact-v2 ${isContactActive ? "active" : ""}`}
          >
            <span>Let's talk</span>
            <span className="nav-contact-arrow">↗</span>
          </a>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="primary-navigation-v2"
              className="mobile-navigation-v2"
              initial={reduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mobile-nav-heading-v2">
                <span>EXPLORE</span>
                <span>PORTFOLIO / 2026</span>
              </div>

              {links.map((link, index) => {
                const active =
                  activeSection === link.href.slice(1);

                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className={`mobile-nav-link-v2 ${active ? "active" : ""}`}
                    onClick={closeMenu}
                    initial={
                      reduceMotion ? false : { opacity: 0, x: -10 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduceMotion ? 0 : index * 0.04 }}
                  >
                    <span className="mobile-nav-number-v2">
                      0{index + 1}
                    </span>

                    <span>{link.label}</span>

                    <span className="mobile-nav-arrow-v2">↗</span>
                  </motion.a>
                );
              })}

              <a
                href="#contact"
                className="mobile-nav-contact-v2"
                onClick={closeMenu}
              >
                Start a conversation <span>↗</span>
              </a>

              <p className="mobile-nav-footer-v2">
                BUILDING SOFTWARE WITH PURPOSE.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
