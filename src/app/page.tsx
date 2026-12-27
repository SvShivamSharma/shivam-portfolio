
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
import { ArrowUpRight } from "lucide-react";
import { ScrollProgress, ScrollReveal } from "@/components/scroll-effects";
import ExperienceSection from "@/components/experience-section";
import ParticleBackground from "@/components/particle-background";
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

async function PortfolioContent() {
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
    <>
      <ScrollProgress />
      <ParticleBackground />

      <main>
      
        <SiteNavigation name={profile?.name || "Shivam Sharma"} />

        <InteractiveHero
          name={profile?.name || "Shivam Sharma"}
          headline={profile?.headline || "Software Engineer"}
          bio={profile?.bio || "Building practical software solutions."}
          location={profile?.location}
          email={profile?.email}
          resumeUrl={profile?.resumeUrl}
          socialLinks={profile?.socialLinks}
        />

        <ScrollReveal>
          <section id="about" className="section about-section">
            <SectionHeading
              eyebrow="01 / INTRODUCTION"
              title="About me"
            />

            <AboutSection
              bio={
                profile?.bio ||
                "I am a Software Engineer interested in building practical software solutions, solving engineering problems, and developing scalable applications."
              }
              location={profile?.location}
              role={profile?.headline || "Software Engineer"}
            />
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section
            id="experience"
            className="section experience-section"
          >
            <SectionHeading
              eyebrow="02 / CAREER"
              title="Experience"
            />

            <ExperienceSection
              experiences={data.experiences ?? []}
            />
          </section>
        </ScrollReveal>

        <ScrollReveal>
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
        </ScrollReveal>

        <ScrollReveal>
          <section id="skills" className="section skills-section">
            <SectionHeading
              eyebrow="04 / TECHNOLOGIES"
              title="Technical skills"
            />

            <SkillsSection groupedSkills={groupedSkills} />
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section
            id="education"
            className="section education-section"
          >
            <EducationSection
              education={data.education ?? []}
            />
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section
            id="achievements"
            className="section achievement-section"
          >
            <SectionHeading
              eyebrow="06 / RECOGNITION"
              title="Achievements"
            />

            <AchievementSection
              achievements={data.achievements ?? []}
            />
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <ContactSection
            email={profile?.email}
            resumeUrl={profile?.resumeUrl}
            socialLinks={profile?.socialLinks}
          />
        </ScrollReveal>

        <footer className="site-footer">
          <div className="footer-main">
            <a href="#home" className="footer-brand">
              <span className="footer-brand-mark">S.</span>
              <span>Shivam Sharma</span>
            </a>

            <p className="footer-statement">
              Building meaningful software.
              <span>
                {" "}Solving real problems. Growing through engineering.
              </span>
            </p>

            <a href="#home" className="footer-back-top">
              Back to top <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Shivam Sharma
            </span>

            <span className="footer-build-note">
              Designed & engineered with purpose.
            </span>

            <a
              href={
                profile?.email
                  ? `mailto:${profile.email}`
                  : "mailto:svshivamsharma100@gmail.com"
              }
            >
              Get in touch
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#080d18] text-white flex items-center justify-center px-6">
          <div className="w-full max-w-xl text-center">
            <div className="mb-8 flex items-center justify-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-400/10 text-lg font-bold text-blue-400">
                S.
              </span>

              <span className="text-sm tracking-[0.2em] text-slate-300 uppercase">
                Shivam Sharma
              </span>
            </div>

            <p className="mb-4 text-xs tracking-[0.3em] text-blue-400 uppercase">
              Software Engineering · Problem Solving · Innovation
            </p>

            <h1 className="text-3xl font-light leading-relaxed tracking-tight sm:text-5xl">
              Turning complex problems
              <span className="block font-semibold text-blue-400">
                into thoughtful software.
              </span>
            </h1>

            <p className="mt-5 text-sm text-slate-400">
              Something interesting is taking shape. Stay curious.
            </p>

            <div className="mx-auto mt-10 h-0.5 w-40 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-400" />
            </div>

            <p className="mt-4 text-[10px] tracking-[0.25em] text-slate-500 uppercase">
              Preparing the experience
            </p>
          </div>
        </main>
      }
    >
      <PortfolioContent />
    </Suspense>
  );
}
