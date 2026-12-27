
"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
    ArrowDown,
    ArrowUpRight,
    Download,
    Globe2,
    Mail,
    Terminal,
    X,
  } from "lucide-react";

  interface InteractiveHeroProps {
    name: string;
    headline: string;
    bio: string;
    location?: string;
    email?: string;
    resumeUrl?: string;
    socialLinks?: {
      platform?: string;
      url?: string;
    }[];
  }

type Command = {
  input: string;
  output: string[];
};

const commands = ["help", "about", "skills", "projects", "experience", "contact", "clear"];

const commandResponses: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  about       — About the developer",
    "  skills      — Technical skill set",
    "  projects    — Selected engineering work",
    "  experience  — Current professional role",
    "  contact     — Contact information",
    "  clear       — Clear terminal",
  ],
  about: [
    "Shivam Sharma",
    "Software Engineer focused on building practical",
    "software solutions, enterprise applications and APIs.",
    "Currently exploring scalable backend systems and",
    "security-focused engineering.",
  ],
  skills: [
    "LANGUAGES: C++, TypeScript, JavaScript, Python, SQL",
    "FRONTEND: React, Next.js, HTML, CSS, SPFx",
    "BACKEND: Node.js, Express.js, FastAPI, REST APIs",
    "DATABASES: PostgreSQL, MySQL",
    "TOOLS: Git, Docker, Postman, SharePoint Online",
  ],
  projects: [
    "01  PolicyGraph",
    "    Enterprise access-risk and permissions graph.",
    "02  Enterprise Custom Search",
    "    Flexible search experience for SharePoint content.",
    "03  Content Management & Approval Workflow",
    "    Enterprise content and approval workflows.",
    "Scroll to the Projects section to explore details.",
  ],
  experience: [
    "CURRENT ROLE: Software Engineer",
    "COMPANY: Aditya Birla Capital",
    "LOCATION: Mumbai, India",
    "FOCUS: Enterprise applications, APIs and workflows.",
    "Scroll to Experience for professional details.",
  ],
  contact: [
    "Let's connect.",
    "Scroll to the Contact section to find email and",
    "professional social links.",
  ],
};

// function NetworkVisual() {
//   const reduceMotion = useReducedMotion();

//   const nodes = useMemo(
//     () => [
//       { x: 180, y: 40, label: "UI", icon: "code" },
//       { x: 65, y: 115, label: "API", icon: "server" },
//       { x: 295, y: 115, label: "DB", icon: "database" },
//       { x: 180, y: 195, label: "CORE", icon: "layers" },
//       { x: 65, y: 275, label: "WEB", icon: "globe" },
//       { x: 295, y: 275, label: "SYS", icon: "braces" },
//     ],
//     []
//   );

//   const edges = [
//     [0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [1, 4], [2, 5],
//   ];

// //   return (
// //     <div className="network-visual" aria-label="Animated software architecture network">
// //       <div className="network-glow" />
// //       {/* <div className="network-topline">
// //         <span><i /> SYSTEM ARCHITECTURE</span>
// //         <span>LIVE VISUALIZATION</span>
// //       </div> */}

// //       {/* <svg viewBox="0 0 360 320" role="img" aria-label="Connected software engineering nodes">
// //         <defs>
// //           <linearGradient id="networkLine" x1="0" y1="0" x2="1" y2="1">
// //             <stop offset="0%" stopColor="#60a5fa" stopOpacity=".15" />
// //             <stop offset="50%" stopColor="#60a5fa" stopOpacity=".85" />
// //             <stop offset="100%" stopColor="#22d3ee" stopOpacity=".2" />
// //           </linearGradient>
// //           <filter id="networkGlow">
// //             <feGaussianBlur stdDeviation="3" result="blur" />
// //             <feMerge>
// //               <feMergeNode in="blur" />
// //               <feMergeNode in="SourceGraphic" />
// //             </feMerge>
// //           </filter>
// //         </defs>

// //         {edges.map(([from, to], index) => (
// //           <g key={`${from}-${to}`}>
// //             <line
// //               x1={nodes[from].x}
// //               y1={nodes[from].y}
// //               x2={nodes[to].x}
// //               y2={nodes[to].y}
// //               stroke="url(#networkLine)"
// //               strokeWidth="1.4"
// //               strokeDasharray="5 6"
// //             />
// //             {!reduceMotion && (
// //               <motion.circle
// //                 r="3"
// //                 fill="#67e8f9"
// //                 filter="url(#networkGlow)"
// //                 animate={{
// //                   cx: [nodes[from].x, nodes[to].x],
// //                   cy: [nodes[from].y, nodes[to].y],
// //                 }}
// //                 transition={{
// //                   duration: 2.4 + index * 0.25,
// //                   repeat: Infinity,
// //                   repeatType: "loop",
// //                   ease: "linear",
// //                   delay: index * 0.3,
// //                 }}
// //               />
// //             )}
// //           </g>
// //         ))}

// //         {nodes.map((node, index) => (
// //           <motion.g
// //             key={node.label}
// //             initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: index * 0.12, duration: 0.45 }}
// //           >
// //             <circle
// //               cx={node.x}
// //               cy={node.y}
// //               r="23"
// //               fill="#10233d"
// //               stroke="#60a5fa"
// //               strokeOpacity=".65"
// //               strokeWidth="1.2"
// //             />
// //             <circle
// //               cx={node.x}
// //               cy={node.y}
// //               r="17"
// //               fill="#173456"
// //               opacity=".8"
// //             />
// //             <text
// //               x={node.x}
// //               y={node.y + 4}
// //               textAnchor="middle"
// //               fill="#dbeafe"
// //               fontSize="10"
// //               fontWeight="700"
// //             >
// //               {node.label}
// //             </text>
// //           </motion.g>
// //         ))}
// //       </svg> */}

// //       <div className="network-legend">
// //         <span><i className="legend-blue" /> Frontend</span>
// //         <span><i className="legend-cyan" /> APIs & services</span>
// //         <span><i className="legend-purple" /> Data layer</span>
// //       </div>
// //     </div>
// //   );
// }

export default function InteractiveHero({
    name,
    headline,
    bio,
    location,
    email,
    resumeUrl,
    socialLinks = [],
  }: InteractiveHeroProps) {
  const reduceMotion = useReducedMotion();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Command[]>([
    {
      input: "welcome",
      output: [
        `Welcome to ${name}'s developer terminal.`,
        "Type 'help' to explore available commands.",
      ],
    },
  ]);

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const command = input.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = commandResponses[command] ?? [
      `Command not found: ${command}`,
      "Type 'help' to see available commands.",
    ];

    setHistory((previous) => [
      ...previous.slice(-5),
      { input: command, output },
    ]);
    setInput("");
  }

  const quickCommand = (command: string) => {
    if (command === "clear") {
      setHistory([]);
      return;
    }

    setHistory((previous) => [
      ...previous.slice(-5),
      {
        input: command,
        output: commandResponses[command] ?? ["Command not found."],
      },
    ]);
  };

  return (
    <section className="hero hero-advanced" id="home">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-content hero-advanced-content">
        <motion.div
          className="availability"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="status-dot" />
          SOFTWARE ENGINEER <span className="availability-divider">/</span> INDIA
        </motion.div>

        <motion.p
          className="hero-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
        >
          {name}<span>.</span>
        </motion.h1>

        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          {headline}
        </motion.h2>

        <motion.p
          className="hero-description"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
        >
          {bio}
        </motion.p>

        <motion.div
  className="hero-actions"
  initial={reduceMotion ? false : { opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.4 }}
>
  <a href="#projects" className="button button-primary">
    Explore my work <ArrowUpRight size={16} />
  </a>

  <a href="#contact" className="button button-secondary">
    Let's connect
  </a>

  {resumeUrl && (
    <a
      href={resumeUrl}
      target="_blank"
      rel="noreferrer"
      className="button button-secondary hero-resume-button"
    >
      Download resume <Download size={16} />
    </a>
  )}
</motion.div>

<div className="hero-contact-details">
  {email && (
    <a href={`mailto:${email}`} className="hero-contact-link">
      <Mail size={16} />
      <span>{email}</span>
    </a>
  )}

  {socialLinks
    .filter((link) => link.url && /^https?:\/\//i.test(link.url))
    .map((link, index) => (
      <a
        key={`${link.platform}-${index}`}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="hero-contact-link"
      >
        <Globe2 size={16} />
        <span>{link.platform}</span>
        <ArrowUpRight size={12} />
      </a>
    ))}
</div>

        <div className="hero-meta">
          {location && <span>⌖ {location}</span>}
          <span>Building · Learning · Improving</span>
        </div>

        <div className="hero-stats">
          <div><strong>200+</strong><span>LeetCode problems</span></div>
          <div><strong>300+</strong><span>GFG problems</span></div>
          <div><strong>10+</strong><span>Feature enhancements</span></div>
          <div><strong>20+</strong><span>Issues resolved</span></div>
        </div>
      </div>

      <motion.div
        className="hero-interactive-side"
        initial={reduceMotion ? false : { opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        {/* <NetworkVisual /> */}

        <div className="terminal-window">
          <div className="terminal-titlebar">
            <div className="terminal-dots"><i /><i /><i /></div>
            <span><Terminal size={13} /> shivam@portfolio:~</span>
            <span className="terminal-live">ONLINE</span>
          </div>

          <div className="terminal-body" aria-live="polite">
            <AnimatePresence initial={false}>
              {history.map((entry, index) => (
                <motion.div
                  key={`${entry.input}-${index}`}
                  className="terminal-entry"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="terminal-command">
                    <span>shivam@portfolio</span>:~$ {entry.input}
                  </div>
                  {entry.output.map((line, lineIndex) => (
                    <div className="terminal-output" key={lineIndex}>
                      {line}
                    </div>
                  ))}
                </motion.div>
              ))}
            </AnimatePresence>

            <form className="terminal-input-row" onSubmit={runCommand}>
              <label htmlFor="terminal-command-input">
                <span>shivam@portfolio</span>:~$
              </label>
              <input
                id="terminal-command-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="type a command..."
                autoComplete="off"
                spellCheck={false}
                aria-label="Enter a terminal command"
              />
            </form>
          </div>

          <div className="terminal-quick-commands">
            {["help", "skills", "projects", "contact"].map((command) => (
              <button
                type="button"
                key={command}
                onClick={() => quickCommand(command)}
              >
                {command}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <a
  className="hero-scroll-cue"
  href="#about"
  aria-label="Scroll down to explore the portfolio"
>
  <span>DISCOVER WHAT I BUILD</span>
  <span className="hero-scroll-arrow">
    <ArrowDown size={17} />
  </span>
</a>
    </section>
  );
}
