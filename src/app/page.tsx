import { client } from "@/sanity/lib/client";
import { Suspense } from "react";
import ProjectShowcase from "@/components/project-showcase";
import SiteNavigation from "@/components/site-navigation";
interface Profile {
  name?: string;
  headline?: string;
  location?: string;
  email?: string;
  phone?: string;
  bio?: string;
  resumeUrl?: string;
  socialLinks?: { platform?: string; url?: string }[];
}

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

interface Skill {
  _id: string;
  name?: string;
  category?: string;
}

interface Education {
  _id: string;
  institution?: string;
  qualification?: string;
  specialization?: string;
  startYear?: number;
  endYear?: number;
  score?: string;
}

interface Achievement {
  _id: string;
  title?: string;
  organization?: string;
  date?: string;
  description?: string;
  url?: string;
}

interface PortfolioData {
  profile: Profile | null;
  projects: Project[];
  experiences: Experience[];
  skills: Skill[];
  education: Education[];
  achievements: Achievement[];
}

const query = `{
  "profile": *[_type == "profile"][0]{
    name, headline, location, email, phone, bio,
    "resumeUrl": resume.asset->url,
    socialLinks[]{platform, url}
  },
  "projects": *[_type == "project"] | order(order asc){
    _id, title, summary, description, category,
    status, technologies, githubUrl, liveUrl, featured
  },
  "experiences": *[_type == "experience"] | order(startDate desc){
    _id, company, role, location, startDate, endDate,
    current, description, responsibilities, technologies
  },
  "skills": *[_type == "skill"] | order(order asc){
    _id, name, category
  },
  "education": *[_type == "education"] | order(order asc){
    _id, institution, qualification, specialization,
    startYear, endYear, score
  },
  "achievements": *[_type == "achievement"] | order(order asc){
    _id, title, organization, date, description, url
  }
}`;

function formatDate(date?: string) {
  if (!date) return "";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

async function PortfolioContent()  {
  const data = await client.fetch<PortfolioData>(query);

  const profile = data.profile;
  const groupedSkills = (data.skills ?? []).reduce<
    Record<string, Skill[]>
  >((groups, skill) => {
    const category = skill.category || "Other";
    groups[category] = [...(groups[category] || []), skill];
    return groups;
  }, {});

  const featuredProjects = (data.projects ?? []).filter(
    (project) => project.featured
  );

  return (
    <main>
    <SiteNavigation name={profile?.name || "Shivam Sharma"} />

      <section className="hero">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            SOFTWARE ENGINEER
          </div>

          <p className="hero-intro">Hello, I'm</p>
          <h1>{profile?.name || "Shivam Sharma"}<span>.</span></h1>
          <h2>{profile?.headline || "Software Engineer"}</h2>

          <p className="hero-description">
            {profile?.bio ||
              "I build software solutions with a focus on clean code, problem solving and scalable applications."}
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore my work ↗
            </a>
            <a href="#contact" className="button button-secondary">
              Get in touch
            </a>
          </div>

          
<div className="hero-meta">
  {profile?.location && <span>⌖ {profile.location}</span>}
  <span>Building · Learning · Improving</span>
</div>

{/* Achievement statistics */}
<div className="hero-stats">
  <div>
    <strong>200+</strong>
    <span>LeetCode problems</span>
  </div>
  <div>
    <strong>300+</strong>
    <span>GFG problems</span>
  </div>
  <div>
    <strong>10+</strong>
    <span>Feature enhancements</span>
  </div>
  <div>
    <strong>20+</strong>
    <span>Issues resolved</span>
  </div>
</div>

</div>


        <div className="hero-decoration" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">{"</>"}</div>
          <span className="orbit-label">ENGINEERING</span>
        </div>
      </section>

      <section id="about" className="section about-section">
        <SectionHeading eyebrow="01 / INTRODUCTION" title="About me" />
        <div className="about-content">
          <p>{profile?.bio || "Welcome to my portfolio."}</p>
          <div className="about-facts">
            <div><span>Location</span><strong>{profile?.location || "India"}</strong></div>
            <div><span>Role</span><strong>Software Engineer</strong></div>
            <div><span>Focus</span><strong>Software Development</strong></div>
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <SectionHeading eyebrow="02 / CAREER" title="Experience" />
        <div className="timeline">
          {(data.experiences ?? []).map((item) => (
            <article className="timeline-card" key={item._id}>
              <div className="timeline-date">
                {formatDate(item.startDate)} —{" "}
                {item.current ? "Present" : formatDate(item.endDate)}
              </div>
              <div>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                {item.location && <span className="muted">{item.location}</span>}
                {item.description && <p>{item.description}</p>}
                {item.responsibilities?.length ? (
                  <ul className="contribution-list">
                    {item.responsibilities.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                ) : null}
                <div className="tags">
                  {item.technologies?.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
  <SectionHeading
    eyebrow="03 / SELECTED WORK"
    title="Projects & engineering"
  />

  <p className="projects-intro">
    A selection of engineering projects focused on building
    practical, scalable software solutions.
  </p>

  <ProjectShowcase
    projects={
      featuredProjects.length
        ? featuredProjects
        : data.projects ?? []
    }
  />
</section>

      <section id="skills" className="section">
        <SectionHeading eyebrow="04 / TECHNOLOGIES" title="Technical skills" />
        <div className="skills-grid">
          {Object.entries(groupedSkills).map(([category, skills]) => (
            <div className="skill-card" key={category}>
              <h3>{category}</h3>
              <div className="tags">
                {skills.map((skill) => (
                  <span key={skill._id}>{skill.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <SectionHeading eyebrow="05 / BACKGROUND" title="Education" />
        <div className="education-grid">
          {(data.education ?? []).map((item) => (
            <article className="education-card" key={item._id}>
              <span className="muted">
                {item.startYear} — {item.endYear}
              </span>
              <h3>{item.qualification}</h3>
              <p>{item.specialization}</p>
              <strong>{item.institution}</strong>
              <span className="score">{item.score}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="06 / RECOGNITION" title="Achievements" />
        <div className="achievement-list">
          {(data.achievements ?? []).map((item) => (
            <article className="achievement-card" key={item._id}>
              <div>
                <h3>{item.title}</h3>
                <span className="muted">{item.organization}</span>
                <p>{item.description}</p>
              </div>
              <div className="achievement-date">
                {formatDate(item.date)}
                {item.url && (
                  <a href={item.url} target="_blank" rel="noreferrer">
                    View credential ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <span className="eyebrow">07 / CONTACT</span>
        <h2>Let's build something<br />meaningful together.</h2>
        <p>
          Have an opportunity or an interesting project in mind?
          I'd be happy to connect.
        </p>
        {profile?.email && (
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            Say hello ↗
          </a>
        )}
        {profile?.resumeUrl && (
          <a className="resume-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            View resume ↗
          </a>
        )}
        <div className="social-links">
          {profile?.socialLinks?.map((social, index) => (
            <a key={index} href={social.url} target="_blank" rel="noreferrer">
              {social.platform} ↗
            </a>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile?.name || "Shivam Sharma"}</span>
        <span>Designed & built with Next.js and Sanity</span>
      </footer>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#080d18] text-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-pulse text-blue-400 text-lg">
              Loading portfolio...
            </div>
            <p className="text-slate-400 text-sm mt-3">
              Fetching the latest content
            </p>
          </div>
        </main>
      }
    >
      <PortfolioContent />
    </Suspense>
  );
}
