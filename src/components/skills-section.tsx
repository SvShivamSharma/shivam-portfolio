"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Code2,
  Layers3,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  Sparkles,
  ArrowUpRight,
  Terminal,
  Cpu,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { Skill } from "@/types/portfolio";

interface SkillsSectionProps {
  groupedSkills: Record<string, Skill[]>;
}

const categoryConfig: {
  keywords: string[];
  icon: LucideIcon;
  tone: string;
  description: string;
}[] = [
  {
    keywords: ["programming", "language"],
    icon: Code2,
    tone: "blue",
    description: "Languages I use to solve problems and build software.",
  },
  {
    keywords: ["frontend", "front-end", "ui"],
    icon: Layers3,
    tone: "purple",
    description: "Interfaces, responsive experiences and component-driven UI.",
  },
  {
    keywords: ["backend", "back-end"],
    icon: Server,
    tone: "cyan",
    description: "APIs, application logic and server-side development.",
  },
  {
    keywords: ["database", "data"],
    icon: Database,
    tone: "orange",
    description: "Data modelling, querying and persistence.",
  },
  {
    keywords: ["tool"],
    icon: Wrench,
    tone: "green",
    description: "Tools and platforms in my development workflow.",
  },
  {
    keywords: ["core", "concept"],
    icon: BrainCircuit,
    tone: "pink",
    description: "Fundamentals behind reliable engineering.",
  },
];

function getCategoryConfig(category: string) {
  const normalized = category.toLowerCase();

  return (
    categoryConfig.find((item) =>
      item.keywords.some((keyword) => normalized.includes(keyword))
    ) ?? {
      icon: Cpu,
      tone: "blue",
      description: "Technologies and skills in my engineering toolkit.",
    }
  );
}

export default function SkillsSection({
  groupedSkills,
}: SkillsSectionProps) {
  const categories = Object.entries(groupedSkills).filter(
    ([, skills]) => skills.length > 0
  );

  const [activeCategory, setActiveCategory] = useState(
    categories[0]?.[0] ?? ""
  );

  const selectedSkills =
    categories.find(([category]) => category === activeCategory)?.[1] ?? [];

  return (
    <div className="skills-experience">
      <div className="skills-intro">
        <div>
          <span className="skills-overline">
            <span className="skills-live-dot" />
            MY ENGINEERING TOOLKIT
          </span>

          <h3>
            Technologies behind
            <br />
            <span>what I build.</span>
          </h3>

          <p>
            A collection of languages, frameworks, tools and engineering
            fundamentals I work with to turn ideas into practical software.
          </p>
        </div>

        <div className="skills-total-card">
          <div className="skills-total-icon">
            <Terminal size={23} />
          </div>
          <strong>{categories.reduce((total, [, items]) => total + items.length, 0)}</strong>
          <span>Listed skills</span>
          <div className="skills-total-decoration">
            <Sparkles size={16} />
          </div>
        </div>
      </div>

      <div className="skills-dashboard">
        <div className="skills-category-panel">
          <div className="skills-panel-heading">
            <span>EXPLORE DOMAINS</span>
            <span>{String(categories.length).padStart(2, "0")}</span>
          </div>

          <div className="skills-category-list">
            {categories.map(([category, skills], index) => {
              const config = getCategoryConfig(category);
              const Icon = config.icon;
              const isActive = activeCategory === category;

              return (
                <motion.button
                  key={category}
                  type="button"
                  className={`skills-category-button ${config.tone} ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  aria-pressed={isActive}
                >
                  <span className="skills-category-icon">
                    <Icon size={19} />
                  </span>

                  <span className="skills-category-copy">
                    <strong>{category}</strong>
                    <small>
                      {String(skills.length).padStart(2, "0")} technologies
                    </small>
                  </span>

                  <span className="skills-category-arrow">
                    <ArrowUpRight size={16} />
                  </span>

                  <span className="skills-category-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="skills-detail-panel">
          {categories.map(([category]) => {
            if (category !== activeCategory) return null;

            const config = getCategoryConfig(category);
            const Icon = config.icon;

            return (
              <AnimatePresence mode="wait" key={category}>
                <motion.div
                  key={category}
                  className={`skills-detail-content ${config.tone}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="skills-detail-top">
                    <div className="skills-detail-icon">
                      <Icon size={24} />
                    </div>
                    <span>SELECTED DOMAIN</span>
                  </div>

                  <h4>{category}</h4>
                  <p className="skills-detail-description">
                    {config.description}
                  </p>

                  <div className="skills-detail-divider" />

                  <div className="skills-detail-label">
                    <span>TECHNOLOGIES & SKILLS</span>
                    <span>
                      {String(selectedSkills.length).padStart(2, "0")} ITEMS
                    </span>
                  </div>

                  <div className="skills-chip-grid">
                    {selectedSkills.map((skill, index) => (
                      <motion.div
                        key={skill._id}
                        className="skills-tech-chip"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: index * 0.045,
                          duration: 0.2,
                        }}
                      >
                        <span className="skills-chip-icon">
                          <Code2 size={15} />
                        </span>
                        <span>{skill.name}</span>
                        <span className="skills-chip-indicator" />
                      </motion.div>
                    ))}
                  </div>

                  <div className="skills-detail-footer">
                    <Sparkles size={15} />
                    <span>
                      Selected from my current engineering skill set
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            );
          })}
        </div>
      </div>

      <div className="skills-bottom-strip">
        <div>
          <span className="skills-bottom-icon">
            <BrainCircuit size={19} />
          </span>
          <div>
            <strong>Engineering mindset</strong>
            <span>Problem solving · Clean code · Continuous learning</span>
          </div>
        </div>

        <span className="skills-bottom-status">
          <span />
          ALWAYS LEARNING
        </span>
      </div>
    </div>
  );
}