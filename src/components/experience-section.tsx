
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  MapPin,
  Sparkles,
} from "lucide-react";

interface Experience {
  _id: string;
  company?: string;
  role?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  responsibilities?: string[];
  technologies?: string[];
}

interface ExperienceSectionProps {
  experiences: Experience[];
}

function formatDate(date?: string) {
  if (!date) return "";

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });
}

function getDuration(start?: string, end?: string, current?: boolean) {
  if (!start) return "";

  const startDate = new Date(`${start}T00:00:00`);
  const endDate = current
    ? new Date()
    : end
      ? new Date(`${end}T00:00:00`)
      : null;

  if (
    Number.isNaN(startDate.getTime()) ||
    !endDate ||
    Number.isNaN(endDate.getTime())
  ) {
    return "";
  }

  const totalMonths = Math.max(
    0,
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      endDate.getMonth() -
      startDate.getMonth()
  );

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0 && months === 0) return "Less than a month";

  return [
    years > 0 ? `${years} yr${years > 1 ? "s" : ""}` : "",
    months > 0 ? `${months} mo${months > 1 ? "s" : ""}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export default function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    experiences[0]?._id ?? null
  );

  if (!experiences.length) {
    return (
      <div className="experience-empty">
        Experience details will appear here soon.
      </div>
    );
  }

  return (
    <div className="experience-journey">
      {/*<div className="experience-overview">
        {/* <div className="experience-overview-copy">
          <span className="experience-kicker">
            <span className="experience-kicker-line" />
            PROFESSIONAL JOURNEY
          </span>

          <h3>
            Building experience.
            <span> Creating impact.</span>
          </h3>

          <p>
            A look at the roles, responsibilities, and technologies that
            have shaped my engineering journey so far.
          </p>
        </div> */}

        {/* <div className="experience-overview-mark">
          <div className="experience-mark-icon">
            <BriefcaseBusiness size={27} />
          </div>
          <span>CAREER LOG</span>
          <strong>
            {String(experiences.length).padStart(2, "0")}
          </strong>
          <small>
            {experiences.length === 1 ? "Experience" : "Experiences"} recorded
          </small>
        </div> */}
      {/* </div> */} 

      <div className="experience-timeline">
        {experiences.map((item, index) => {
          const isExpanded = expandedId === item._id;
          const isCurrent = Boolean(item.current);
          const duration = getDuration(
            item.startDate,
            item.endDate,
            isCurrent
          );

          return (
            <motion.article
              className={`experience-entry ${isCurrent ? "experience-current" : ""} ${isExpanded ? "experience-expanded" : ""}`}
              key={item._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.12, 0.36),
              }}
            >
              <div className="experience-rail">
                <div className="experience-rail-node">
                  {isCurrent && <span />}
                </div>
                {index !== experiences.length - 1 && (
                  <div className="experience-rail-line" />
                )}
              </div>

              <div className="experience-card">
                <div className="experience-card-top">
                  <div className="experience-company-icon">
                    <BriefcaseBusiness size={21} />
                  </div>

                  <div className="experience-top-meta">
                    {isCurrent ? (
                      <span className="experience-live-badge">
                        <i />
                        CURRENT POSITION
                      </span>
                    ) : (
                      <span className="experience-past-badge">
                        PREVIOUS EXPERIENCE
                      </span>
                    )}

                    <span className="experience-index">
                      EXPERIENCE / {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="experience-main-info">
                  <div>
                    <h3>{item.role || "Software Engineer"}</h3>
                    <h4>{item.company || "Organization"}</h4>
                  </div>

                  <div className="experience-date-block">
                    <span>
                      <CalendarDays size={13} />
                      {formatDate(item.startDate)} —{" "}
                      {isCurrent
                        ? "Present"
                        : formatDate(item.endDate) || "Not specified"}
                    </span>

                    {duration && (
                      <small>{duration}</small>
                    )}
                  </div>
                </div>

                {item.location && (
                  <div className="experience-location">
                    <MapPin size={13} />
                    {item.location}
                  </div>
                )}

                {item.description && (
                  <p className="experience-description">
                    {item.description}
                  </p>
                )}

                <div className="experience-tech-list">
                  {item.technologies?.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="experience-expand-button"
                  onClick={() =>
                    setExpandedId(isExpanded ? null : item._id)
                  }
                  aria-expanded={isExpanded}
                >
                  <span>
                    {isExpanded
                      ? "Hide responsibilities"
                      : "Explore responsibilities"}
                  </span>

                  <ChevronDown
                    size={17}
                    className={isExpanded ? "rotated" : ""}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      className="experience-details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="experience-details-inner">
                        <div className="experience-details-heading">
                          <Sparkles size={15} />
                          KEY CONTRIBUTIONS
                        </div>

                        {item.responsibilities?.length ? (
                          <ul>
                            {item.responsibilities.map((point, pointIndex) => (
                              <li key={`${item._id}-${pointIndex}`}>
                                <span className="contribution-marker" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="experience-no-details">
                            Detailed responsibilities have not been added yet.
                          </p>
                        )}

                        <div className="experience-detail-footer">
                          <span>ROLE DETAILS</span>
                          <ArrowUpRight size={14} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          );
        })}
      </div>
{/* 
      <div className="experience-end-marker">
        <span />
        THE JOURNEY CONTINUES
      </div> */}
    </div>
  );
}
