
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";

interface AboutSectionProps {
  bio: string;
  location?: string;
  role?: string;
}

const focusAreas = [
  {
    id: "fullstack",
    title: "Full-Stack Engineering",
    short: "Building complete experiences",
    description:
      "Developing responsive interfaces and connecting them to reliable backend services. I enjoy working across the stack and understanding how each layer contributes to the final product.",
    technologies: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
    icon: Code2,
    number: "01",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    short: "Designing reliable services",
    description:
      "Building API-driven applications, structuring data, and connecting systems. My focus is on maintainable backend logic, clear integrations, and predictable application behaviour.",
    technologies: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs"],
    icon: Database,
    number: "02",
  },
  {
    id: "systems",
    title: "Enterprise Systems",
    short: "Connecting people, data and workflows",
    description:
      "Working with enterprise applications, SharePoint integrations, content management, and approval workflows to solve practical business problems.",
    technologies: [
      "SPFx",
      "SharePoint Online",
      "TypeScript",
      "Workflow Design",
      "REST APIs",
    ],
    icon: Workflow,
    number: "03",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    short: "Thinking beyond the first solution",
    description:
      "Applying data structures, algorithms, debugging, and structured reasoning to understand problems, evaluate trade-offs, and build solutions that are easier to maintain.",
    technologies: ["C++", "DSA", "OOP", "DBMS", "Debugging"],
    icon: GitBranch,
    number: "04",
  },
];

const principles = [
  {
    icon: Layers3,
    title: "Structured thinking",
    description: "Break complex problems into understandable components.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable engineering",
    description: "Prioritise validation, maintainability and clean code.",
  },
  {
    icon: Network,
    title: "Continuous learning",
    description: "Explore how systems connect, scale and evolve.",
  },
];

export default function AboutSection({
  bio,
  location,
  role = "Software Engineer",
}: AboutSectionProps) {
  const [activeFocus, setActiveFocus] = useState("fullstack");

  const selectedFocus =
    focusAreas.find((item) => item.id === activeFocus) ?? focusAreas[0];

  const SelectedIcon = selectedFocus.icon;

  return (
    <div className="about-advanced">
      <div className="about-intro-grid">
        <motion.div
          className="about-story"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <div className="about-kicker">
            <span className="about-kicker-line" />
            A LITTLE ABOUT MYSELF
          </div>

          <h3>
            I turn ideas into
            <span> working software.</span>
          </h3>

          <p className="about-bio">{bio}</p>

          <p className="about-extra">
            I enjoy understanding how things work beneath the interface —
            from application architecture and API integrations to data flow
            and user experience. I believe good engineering is not just about
            writing code; it is about solving the right problem with clarity.
          </p>

          <div className="about-identity">
            <div>
              <span className="identity-label">CURRENT ROLE</span>
              <strong>{role}</strong>
            </div>
            <div>
              <span className="identity-label">BASED IN</span>
              <strong>{location || "India"}</strong>
            </div>
            <div>
              <span className="identity-label">APPROACH</span>
              <strong>Build · Learn · Improve</strong>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="about-code-panel"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="about-editor-header">
            <div className="about-editor-dots">
              <i />
              <i />
              <i />
            </div>
            <span>
              <Braces size={13} />
              developer.ts
            </span>
            <span className="editor-language">TYPESCRIPT</span>
          </div>

          <div className="about-code-content">
            <div className="code-line">
              <span className="code-line-number">01</span>
              <span>
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span> = {"{"}
              </span>
            </div>
            <div className="code-line code-indent">
              <span className="code-line-number">02</span>
              <span>
                <span className="code-cyan">name</span>:{" "}
                <span className="code-green">"Shivam Sharma"</span>,
              </span>
            </div>
            <div className="code-line code-indent">
              <span className="code-line-number">03</span>
              <span>
                <span className="code-cyan">role</span>:{" "}
                <span className="code-green">"Software Engineer"</span>,
              </span>
            </div>
            <div className="code-line code-indent">
              <span className="code-line-number">04</span>
              <span>
                <span className="code-cyan">mindset</span>:{" "}
                <span className="code-green">"Problem solver"</span>,
              </span>
            </div>
            <div className="code-line code-indent">
              <span className="code-line-number">05</span>
              <span>
                <span className="code-cyan">interests</span>: [
              </span>
            </div>
            <div className="code-line code-indent code-deeper">
              <span className="code-line-number">06</span>
              <span className="code-green">"Scalable systems",</span>
            </div>
            <div className="code-line code-indent code-deeper">
              <span className="code-line-number">07</span>
              <span className="code-green">"Backend engineering",</span>
            </div>
            <div className="code-line code-indent code-deeper">
              <span className="code-line-number">08</span>
              <span className="code-green">"Building products"</span>
            </div>
            <div className="code-line code-indent">
              <span className="code-line-number">09</span>
              <span>],</span>
            </div>
            <div className="code-line code-indent">
              <span className="code-line-number">10</span>
              <span>
                <span className="code-cyan">alwaysLearning</span>:{" "}
                <span className="code-orange">true</span>
              </span>
            </div>
            <div className="code-line">
              <span className="code-line-number">11</span>
              <span>{"}"}</span>
            </div>
            <div className="code-line code-comment">
              <span className="code-line-number">12</span>
              <span>// Turning curiosity into solutions.</span>
            </div>
          </div>

          <div className="about-editor-footer">
            <span>
              <span className="editor-status-dot" />
              PROFILE INITIALIZED
            </span>
            <span>UTF-8 · TS</span>
          </div>
        </motion.div>
      </div>
{/* 
      <motion.div
        className="about-explorer"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
      >
        <div className="about-explorer-heading">
          <div>
            <span className="about-kicker">ENGINEERING INTERESTS</span>
            <h3>What I like to build.</h3>
          </div>
          <span className="explorer-hint">
            SELECT A DOMAIN <ArrowUpRight size={13} />
          </span>
        </div>

        <div className="about-focus-layout">
          <div className="about-focus-list">
            {focusAreas.map((item) => {
              const Icon = item.icon;
              const isActive = activeFocus === item.id;

              return (
                <motion.button
                  type="button"
                  key={item.id}
                  className={`about-focus-button ${isActive ? "active" : ""}`}
                  onClick={() => setActiveFocus(item.id)}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  aria-pressed={isActive}
                >
                  <span className="focus-number">{item.number}</span>
                  <Icon size={19} />
                  <span className="focus-button-text">
                    <strong>{item.title}</strong>
                    <small>{item.short}</small>
                  </span>
                  <ArrowUpRight className="focus-arrow" size={17} />
                </motion.button>
              );
            })}
          </div>

          <div className="about-focus-detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFocus.id}
                className="focus-detail-inner"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="focus-detail-top">
                  <div className="focus-detail-icon">
                    <SelectedIcon size={23} />
                  </div>
                  <span>FOCUS AREA / {selectedFocus.number}</span>
                </div>

                <h4>{selectedFocus.title}</h4>
                <p>{selectedFocus.description}</p>

                <div className="focus-tech-heading">
                  <span>RELATED TECHNOLOGIES</span>
                  <span>{selectedFocus.technologies.length} ITEMS</span>
                </div>

                <div className="focus-tech-list">
                  {selectedFocus.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div> */}

      <div className="about-principles">
        {principles.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="about-principle-card"
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="principle-icon">
                <Icon size={20} />
              </div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
