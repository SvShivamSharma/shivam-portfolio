
"use client";

import { motion } from "motion/react";
import { GraduationCap, CalendarDays, Award } from "lucide-react";

interface Education {
  _id: string;
  institution?: string;
  qualification?: string;
  specialization?: string;
  startYear?: number;
  endYear?: number;
  score?: string;
}

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({
  education,
}: EducationSectionProps) {
  if (!education.length) return null;

  return (
    <div className="education-showcase">
        <div className="education-section-marker">
  <span className="education-marker-icon">
    <GraduationCap size={17} />
  </span>
  <span className="education-marker-label">ACADEMIC JOURNEY</span>
  <span className="education-marker-line" />
  <span className="education-marker-caption">EDUCATION & QUALIFICATIONS</span>
</div>
      <div className="education-timeline">
        {education.map((item, index) => (
          <motion.article
            key={item._id}
            className="education-entry"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
          >
            <div className="education-rail">
              <span className="education-node">
                <GraduationCap size={17} />
              </span>
              {index !== education.length - 1 && (
                <span className="education-connector" />
              )}
            </div>

            <div className="education-card">
              <div className="education-card-top">
                <span className="education-period">
                  <CalendarDays size={14} />
                  {item.startYear ?? "—"} – {item.endYear ?? "Present"}
                </span>

                {item.score && (
                  <span className="education-score">
                    <Award size={14} />
                    {item.score}
                  </span>
                )}
              </div>

              <h3>{item.qualification || "Academic Qualification"}</h3>

              {item.specialization && (
                <p className="education-specialization">
                  {item.specialization}
                </p>
              )}

              <div className="education-institution">
                <span className="education-institution-mark">
                  <GraduationCap size={16} />
                </span>
                <span>{item.institution}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="education-footnote">
        <span className="education-footnote-line" />
        <span>Academic journey</span>
        <span className="education-footnote-line" />
      </div>
    </div>
  );
}
