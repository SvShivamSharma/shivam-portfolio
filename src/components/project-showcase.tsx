
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    ArrowUpRight,
    Code2,
    X,
    Layers3,
    ShieldCheck,
    Search,
    Workflow,
  } from "lucide-react";

interface Project {
  _id: string;
  title?: string;
  summary?: string;
  description?: string;
  category?: string;
  status?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

interface Props {
  projects: Project[];
}

function getProjectVisual(title = "") {
  const name = title.toLowerCase();

  if (name.includes("policygraph")) {
    return {
      image: "/policygraph-cover.png",
      icon: ShieldCheck,
      label: "ACCESS INTELLIGENCE",
      className: "visual-policygraph",
    };
  }

  if (name.includes("search")) {
    return {
      image: "",
      icon: Search,
      label: "ENTERPRISE SEARCH",
      className: "visual-search",
    };
  }

  return {
    image: "",
    icon: Workflow,
    label: "WORKFLOW AUTOMATION",
    className: "visual-workflow",
  };
}

export default function ProjectShowcase({ projects }: Props) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    "All",
    ...Array.from(
      new Set(projects.map((project) => project.category).filter(Boolean))
    ),
  ] as string[];

  const visibleProjects = projects.filter((project) => {
    return (
      activeCategory === "All" ||
      project.category === activeCategory
    );
  });

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <>
      <div className="project-toolbar">
        <div className="project-filters" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? "project-filter active"
                  : "project-filter"
              }
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <span className="project-count">
          {visibleProjects.length} PROJECTS
        </span>
      </div>

      <motion.div layout className="showcase-grid">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => {
            const visual = getProjectVisual(project.title);
            const Icon = visual.icon;

            return (
              <motion.article
                layout
                key={project._id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="showcase-card"
                tabIndex={0}
                role="button"
                aria-label={`View details for ${project.title}`}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedProject(project);
                  }
                }}
              >
                <div
                  className={`showcase-visual ${visual.className}`}
                  style={
                    visual.image
                      ? { backgroundImage: `url("${visual.image}")` }
                      : undefined
                  }
                >
                  <div className="visual-overlay" />

                  <span className="visual-label">
                    <Icon size={14} />
                    {visual.label}
                  </span>

                  <span className="visual-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="visual-open">
                    <ArrowUpRight size={23} />
                  </div>
                </div>

                <div className="showcase-content">
                  <div className="showcase-meta">
                    <span>{project.category || "SOFTWARE PROJECT"}</span>
                    <span className="status-label">
                      <i />
                      {project.status || "In Progress"}
                    </span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>
                    {project.summary || project.description}
                  </p>

                  <div className="tags">
                    {project.technologies?.slice(0, 5).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                    {(project.technologies?.length || 0) > 5 && (
                      <span>
                        +{project.technologies!.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="showcase-footer">
                    <span>Explore project</span>
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {visibleProjects.length === 0 && (
        <p className="empty-projects">
          No projects found in this category yet.
        </p>
      )}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="project-modal"
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>

              <span className="eyebrow">
                {selectedProject.category || "PROJECT DETAILS"}
              </span>

              <h2 id="project-modal-title">
                {selectedProject.title}
              </h2>

              <span className="modal-status">
                {selectedProject.status || "In Progress"}
              </span>

              <p className="modal-summary">
                {selectedProject.summary}
              </p>

              <div className="modal-divider" />

              <h3>
                <Layers3 size={17} />
                Project overview
              </h3>

              <p className="modal-description">
                {selectedProject.description ||
                  selectedProject.summary ||
                  "Project details will be added soon."}
              </p>

              <h3>Technologies</h3>

              <div className="tags modal-tags">
                {selectedProject.technologies?.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="modal-actions">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="button button-secondary"
                  >
                   <Code2 size={16} />
                    GitHub
                    <ArrowUpRight size={15} />
                  </a>
                )}

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="button button-primary"
                  >
                    View live demo
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
