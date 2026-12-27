
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  ArrowUpRight,
  ChevronDown,
  LockKeyhole,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface Achievement {
  _id: string;
  title?: string;
  organization?: string;
  date?: string;
  description?: string;
  url?: string;
}

interface AchievementSectionProps {
  achievements: Achievement[];
}

function formatAchievementDate(date?: string) {
  if (!date) return "";

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

export default function AchievementSection({
  achievements,
}: AchievementSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!achievements.length) return null;

  return (
    <div className="achievement-showcase">
      <div className="achievement-intro">
        <div>
          <div className="achievement-overline">
            <Sparkles size={14} />
            <span>BEYOND THE EVERYDAY</span>
          </div>

          <h3>
            Moments worth
            <br />
            <span>remembering.</span>
          </h3>

          <p>
            Recognition, milestones and moments that reflect my
            journey as an engineer. There's more behind every title.
          </p>
        </div>

        <div className="achievement-count">
          <Award size={22} />
          <strong>{String(achievements.length).padStart(2, "0")}</strong>
          <span>Recognitions</span>
        </div>
      </div>

      <div className="achievement-vault">
        <div className="achievement-vault-heading">
          <span>THE RECOGNITION ARCHIVE</span>
          <span>SELECT TO DISCOVER</span>
        </div>

        <div className="achievement-cards">
          {achievements.map((item, index) => {
            const isExpanded = expandedId === item._id;

            return (
              <motion.article
                key={item._id}
                layout
                className={`achievement-discovery-card ${
                  isExpanded ? "is-expanded" : ""
                }`}
              >
                <button
                  type="button"
                  className="achievement-card-trigger"
                  onClick={() =>
                    setExpandedId(isExpanded ? null : item._id)
                  }
                  aria-expanded={isExpanded}
                >
                  <span className="achievement-card-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="achievement-emblem">
                    <Award size={23} />
                    <span className="achievement-emblem-glow" />
                  </span>

                  <span className="achievement-card-content">
                    <span className="achievement-card-category">
                      RECOGNITION · {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {item.title || "Achievement"}
                    </strong>

                    <span className="achievement-organization">
                      {item.organization || "Recognition"}
                    </span>
                  </span>

                  <span className="achievement-discover">
                    <span>
                      {isExpanded ? "Close details" : "Discover"}
                    </span>
                    <ChevronDown
                      size={17}
                      className={isExpanded ? "rotated" : ""}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="achievement-details"
                      className="achievement-reveal"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.35 },
                        opacity: { duration: 0.25 },
                      }}
                    >
                      <div className="achievement-reveal-inner">
                        <div className="achievement-reveal-heading">
                          <Sparkles size={15} />
                          <span>THE STORY BEHIND THE RECOGNITION</span>
                        </div>

                        {item.description ? (
                          <p>{item.description}</p>
                        ) : (
                          <p>
                            More details about this recognition will
                            be shared soon.
                          </p>
                        )}

                        <div className="achievement-reveal-footer">
                          {item.date && (
                            <span className="achievement-date">
                              <Award size={14} />
                              {formatAchievementDate(item.date)}
                            </span>
                          )}

                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noreferrer"
                              className="achievement-credential-link"
                              onClick={(event) => event.stopPropagation()}
                            >
                              View credential
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        <div className="achievement-vault-footer">
          <LockKeyhole size={14} />
          <span>
            {expandedId
              ? "You've uncovered a recognition."
              : "Every recognition has a story. Choose one to uncover it."}
          </span>
        </div>
      </div>
    </div>
  );
}
