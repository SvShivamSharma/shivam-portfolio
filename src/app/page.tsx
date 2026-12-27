import { client } from "@/sanity/lib/client";
import { Suspense } from "react";
import InteractiveHero from "@/components/interactive-hero";
import ProjectShowcase from "@/components/project-showcase";
import SiteNavigation from "@/components/site-navigation";
import AboutSection from "@/components/about-section";
import type { Skill } from "@/types/portfolio";
import SkillsSection from "@/components/skills-section";
import ContactSection from "@/components/contact-section";
import EducationSection from "@/components/education-section";
import AchievementSection from "@/components/achievement-section";
import ExperienceSection from "@/components/experience-section";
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

    <InteractiveHero
  name={profile?.name || "Shivam Sharma"}
  headline={profile?.headline || "Software Engineer"}
  bio={
    profile?.bio ||
    "I build software solutions with a focus on clean code, problem solving and scalable applications."
  }
  location={profile?.location}
/>

<section id="about" className="section about-section">
  <SectionHeading eyebrow="01 / INTRODUCTION" title="About me" />

  <AboutSection
    bio={
      profile?.bio ||
      "I am a Software Engineer interested in building practical software solutions, solving engineering problems, and developing scalable applications."
    }
    location={profile?.location}
    role={profile?.headline || "Software Engineer"}
  />
</section>

<section id="experience" className="section experience-section">
  <SectionHeading eyebrow="02 / CAREER" title="Experience" />

  <ExperienceSection experiences={data.experiences ?? []} />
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
<section id="skills" className="section skills-section">
  <SectionHeading eyebrow="04 / TECHNOLOGIES" title="Technical skills" />

  <SkillsSection groupedSkills={groupedSkills} />
</section>

<section id="education" className="section education-section">
  <EducationSection education={data.education ?? []} />
</section>

<section id="achievements" className="section achievement-section">
  <SectionHeading
    eyebrow="06 / RECOGNITION"
    title="Achievements"
  />

  <AchievementSection achievements={data.achievements ?? []} />
</section>

<ContactSection
  email={profile?.email}
  resumeUrl={profile?.resumeUrl}
  socialLinks={profile?.socialLinks}
/>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile?.name || "Shivam Sharma"}</span>
        <span>Designed & built by a budding engineer</span>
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
