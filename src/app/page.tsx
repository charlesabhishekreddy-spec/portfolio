"use client";

import { useEffect } from "react";

const stats = [
  { value: "AI & DS", label: "undergraduate specializing in intelligent systems and automation" },
  { value: "CTO", label: "developer and technical lead on Aerovanta" },
  { value: "Security", label: "focus on OWASP, testing, and secure web applications" },
];

const storyCards = [
  {
    title: "Build",
    number: "01",
    text: "I create web applications, AI-driven tools, and business systems with a focus on useful outcomes and technical quality.",
  },
  {
    title: "Secure",
    number: "02",
    text: "My work includes penetration testing, vulnerability assessment, and secure code review using OWASP-aligned practices.",
  },
  {
    title: "Ship",
    number: "03",
    text: "I move from idea to deployment through design, development, testing, optimization, and production support.",
  },
];

const projects = [
  {
    title: "Aerovanta",
    category: "Developer & CTO",
    description:
      "Farmer-friendly AI mobile application for plant disease diagnosis, treatment suggestions, logging, scheduling, and crop timelines.",
    accent: "from-orange-400 to-amber-200",
  },
  {
    title: "SentinelNet",
    category: "AI security",
    description:
      "AI-powered network intrusion detection system for real-time threat identification and anomaly analysis.",
    accent: "from-sky-400 to-cyan-200",
  },
  {
    title: "Secure Code Review System",
    category: "OWASP Top 10",
    description:
      "Static analysis platform for detecting insecure APIs, exposed credentials, input validation flaws, and remediation guidance.",
    accent: "from-rose-400 to-fuchsia-200",
  },
];

const processSteps = [
  {
    title: "Analyze the problem",
    detail: "I start with the business need, technical constraints, users, and security concerns that shape the solution.",
  },
  {
    title: "Engineer the system",
    detail: "I develop the frontend, APIs, automation, and AI components while keeping the product maintainable and scalable.",
  },
  {
    title: "Test and improve",
    detail: "I validate the work through debugging, security checks, optimization, and iterative refinement before launch.",
  },
];

const skills = [
  "Python",
  "JavaScript",
  "React",
  "Node.js",
  "PHP",
  "SQL",
  "TensorFlow",
  "Microsoft Power Platform",
  "Salesforce",
  "OWASP ZAP",
  "Burp Suite",
  "Nmap",
  "Kali Linux",
  "AWS",
];

const certifications = [
  "AWS Certified Cloud Practitioner",
  "Tata iQ – Generative AI Strategy & Analytics",
  "Tata Group Data Analytics Job Simulation on Forage",
  "Deloitte Australia Cyber Job Simulation on Forage",
  "Infosys Springboard – AI & Cloud Technologies",
  "NVIDIA AI & Deep Learning Certifications",
  "Generative AI – LinkedIn Learning",
];

const experience = [
  {
    role: "Developer & CTO",
    company: "Aerovanta",
    period: "02/2024",
    location: "Nellore, Andhra Pradesh",
    detail:
      "Built a farmer-focused AI app for plant disease diagnosis, treatment guidance, logging, notifications, and crop timeline management.",
  },
  {
    role: "Intern",
    company: "Digital Kuppam",
    period: "06/2025 – 07/2025",
    location: "Kuppam, Andhra Pradesh",
    detail:
      "Developed an interactive registration platform, automated emails with EmailJS, and improved responsiveness using PHP, Python, MySQL, HTML, CSS, and JavaScript.",
  },
  {
    role: "Intern",
    company: "Infosys Springboard",
    period: "09/2025 – 11/2025",
    location: "Online",
    detail:
      "Worked on SentinelNet, an AI-driven NIDS that detects and classifies network threats in real time.",
  },
  {
    role: "Intern",
    company: "ELGI-Digital Innovation Dojo",
    period: "12/2025 – 04/2026",
    location: "Coimbatore, Tamil Nadu",
    detail:
      "Built scalable applications with Microsoft Power Platform and web technologies, including an immersive VR platform and Salesforce-focused enterprise work.",
  },
  {
    role: "Cybersecurity & Ethical Hacking Intern",
    company: "Tamizhan Skills (RISE Internship Program)",
    period: "06/2026 – Present",
    location: "Online",
    detail:
      "Performing web and network security assessments, reconnaissance, vulnerability scanning, and penetration testing using Kali Linux, Nmap, Burp Suite, OWASP ZAP, and Metasploit.",
  },
];

const education = [
  {
    name: "B.Tech AI & DS Hons.",
    school: "Jansons Institute of Technology",
    period: "08/2024 – 06/2028",
    location: "Coimbatore, Tamil Nadu",
  },
  {
    name: "10+2",
    school: "PM Shri Jawahar Navodaya Vidyalaya",
    period: "07/2017 – 03/2024",
    location: "Krishnapuram, Nellore, Andhra Pradesh",
  },
];

const languages = ["English", "Telugu", "Hindi", "Tamil"];
const interests = ["AI", "Robotics", "Traveling", "Reading", "Learning"];

function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (!elements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useScrollReveal();

  return (
    <main className="relative overflow-hidden bg-[#fbf7f2] text-slate-950">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.18),transparent_30%),radial-gradient(circle_at_right,rgba(14,165,233,0.16),transparent_28%),linear-gradient(180deg,#fff7ef_0%,#fffdf9_42%,#f8fafc_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[linear-gradient(180deg,rgba(15,23,42,0.05),transparent)] [mask-image:linear-gradient(180deg,black,transparent)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 [mask-image:linear-gradient(180deg,black,transparent)]" />

      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-4 sm:px-10 lg:px-12">
        <header className="sticky top-4 z-30 mb-6 rounded-full border border-slate-900/10 bg-white/75 px-5 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.08)] backdrop-blur">
          <div data-reveal className="reveal flex items-center justify-between gap-4">
            <a href="#top" className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-700">
              Undela Charles Abhishek Reddy
            </a>
            <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
              <a className="transition hover:text-slate-950" href="#about">
                About
              </a>
              <a className="transition hover:text-slate-950" href="#experience">
                Experience
              </a>
              <a className="transition hover:text-slate-950" href="#projects">
                Projects
              </a>
              <a className="transition hover:text-slate-950" href="#skills">
                Skills
              </a>
              <a className="transition hover:text-slate-950" href="#contact">
                Contact
              </a>
            </nav>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Let’s talk
            </a>
          </div>
        </header>

        <div id="top" className="grid flex-1 items-center gap-14 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div data-reveal className="reveal max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/75 px-4 py-2 text-sm text-slate-600 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Web Developer | Entrepreneur | AI & Data Science Undergraduate
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              I build secure web apps, AI systems, and digital products that solve real-world problems.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              I specialize in intelligent systems, application security, and enterprise automation, with hands-on experience in React, Node.js, Python, Microsoft Power Platform, Salesforce, and cybersecurity workflows.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-950/15"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-900/15 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-900 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-slate-900/25 hover:bg-white hover:shadow-lg hover:shadow-slate-950/10"
              >
                Contact me
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map((item, index) => (
                <div
                  key={item.label}
                  data-reveal
                  className="reveal rounded-3xl border border-slate-900/10 bg-white/75 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:-translate-y-1"
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="text-3xl font-semibold tracking-tight text-slate-950">{item.value}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside data-reveal className="reveal relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-slate-950 p-6 text-white shadow-[0_30px_90px_rgba(15,23,42,0.22)]">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_35%,rgba(255,255,255,0.06))]" />
              <div className="relative rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-300">
                  <span>Current position snapshot</span>
                  <span>2026</span>
                </div>
                <div className="mt-8 space-y-6">
                  <div>
                    <p className="text-sm text-slate-300">Cybersecurity & Ethical Hacking Intern</p>
                    <p className="mt-2 text-2xl font-semibold leading-tight">
                      Web app testing, threat analysis, and secure problem solving.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.28em] text-slate-400">Focus areas</div>
                      <p className="mt-2 text-sm text-slate-200">OWASP Top 10, vulnerability assessment</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.28em] text-slate-400">Tooling</div>
                      <p className="mt-2 text-sm text-slate-200">Kali Linux, Nmap, Burp Suite, ZAP</p>
                    </div>
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(251,146,60,0.5),transparent_28%),radial-gradient(circle_at_70%_70%,rgba(14,165,233,0.35),transparent_30%),linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.85))] p-5">
                    <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-slate-200 w-fit">
                      Current stack
                    </div>
                    <div className="mt-4 h-px w-full bg-white/15" />
                    <div className="mt-4 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        {['Python', 'JavaScript', 'React', 'Node.js'].map((item) => (
                          <span key={item} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-center text-[11px] text-slate-200">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {['Power Platform', 'Salesforce', 'AWS', 'TensorFlow'].map((item) => (
                          <span key={item} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-center text-[11px] text-slate-200">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-1">
                        <div className="h-10 w-10 rounded-2xl bg-white/20" />
                        <div className="h-10 flex-1 rounded-2xl bg-white/10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="about" className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-white/75 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">About</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              AI and Data Science undergraduate focused on secure, intelligent, and scalable digital systems.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Experienced in building AI-driven platforms including intrusion detection systems, autonomous routing engines, and secure code analysis tools aligned with OWASP standards. Currently contributing to digital transformation initiatives using Microsoft Power Platform and Salesforce.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {storyCards.map((card, index) => (
              <article
                key={card.number}
                data-reveal
                className="reveal group rounded-[2rem] border border-slate-900/10 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.1)]"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>{card.number}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-orange-500 to-sky-500 opacity-70 transition group-hover:scale-125" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-slate-950">{card.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-slate-900/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Selected projects</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Projects that show AI, security, and full-stack engineering.
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              data-reveal
              className="reveal group overflow-hidden rounded-[2rem] border border-slate-900/10 bg-white/80 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_80px_rgba(15,23,42,0.12)]"
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className={`h-52 bg-gradient-to-br ${project.accent} p-5 text-slate-950`}>
                <div className="flex items-center justify-between text-sm font-medium uppercase tracking-[0.28em] text-slate-800/70">
                  <span>{project.category}</span>
                  <span>0{index + 1}</span>
                </div>
                <div className="mt-10 space-y-3">
                  <div className="h-3 w-3/4 rounded-full bg-white/70" />
                  <div className="h-3 w-1/2 rounded-full bg-white/55" />
                  <div className="mt-8 flex gap-2">
                    <div className="h-10 w-10 rounded-2xl bg-white/65 shadow-sm" />
                    <div className="h-10 flex-1 rounded-2xl bg-white/35" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-white/80 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Experience</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              Internships and leadership roles across AI, web, and cybersecurity.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
            </p>
          </div>

          <div className="space-y-4">
            {experience.map((item, index) => (
              <article
                key={`${item.company}-${item.period}`}
                data-reveal
                className="reveal rounded-[2rem] border border-slate-900/10 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                    {item.role} · {item.company}
                  </h3>
                  <span className="text-sm font-medium text-slate-500">{item.period}</span>
                </div>
                <p className="mt-2 text-sm uppercase tracking-[0.24em] text-slate-500">{item.location}</p>
                <p className="mt-4 text-base leading-7 text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="methodology" className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-slate-950 p-8 text-white shadow-[0_22px_70px_rgba(15,23,42,0.2)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">Methodology</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">A structured approach from problem analysis to delivery.</h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
              I approach each project by clarifying the goal, engineering the solution, and validating the result with testing and refinement.
            </p>
          </div>

          <div className="space-y-4">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                data-reveal
                className="reveal flex gap-4 rounded-[2rem] border border-slate-900/10 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-base leading-7 text-slate-600">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl px-6 py-8 pb-16 sm:px-10 lg:px-12">
        <div data-reveal className="reveal overflow-hidden rounded-[2rem] border border-slate-900/10 bg-gradient-to-r from-orange-500 via-rose-500 to-sky-500 p-8 text-white shadow-[0_24px_80px_rgba(249,115,22,0.25)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to discuss a web, AI, or cybersecurity project?
              </h2>
              <p className="mt-4 text-white/85">
                I’m based in Nellore, Andhra Pradesh and available for roles or projects involving web development, product engineering, automation, AI, and security.
              </p>
            </div>
            <a
              href="mailto:charlesabhishekreddy@gmail.com"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-white/90"
            >
              charlesabhishekreddy@gmail.com
            </a>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-3">
          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-white/80 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Technical skills</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-white/80 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Certifications</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              {certifications.map((item) => (
                <li key={item} className="border-b border-slate-900/5 pb-3 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-white/80 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Links</p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <a className="block transition hover:text-slate-950" href="https://github.com/charlesabhishekreddy-spec" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="block transition hover:text-slate-950" href="https://linkedin.com/in/charles-abhishek-reddy-undela-a19907215" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="block transition hover:text-slate-950" href="mailto:charlesabhishekreddy@gmail.com">
                Email
              </a>
              <a className="block transition hover:text-slate-950" href="tel:+916302748889">
                Phone
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-white/80 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Education</p>
            <div className="mt-5 space-y-4">
              {education.map((item) => (
                <div key={item.name} className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4">
                  <h3 className="text-lg font-semibold text-slate-950">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.school}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.period} · {item.location}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="reveal rounded-[2rem] border border-slate-900/10 bg-white/80 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Languages & interests</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-950">Languages</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {languages.map((item) => (
                    <span key={item} className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-950">Interests</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {interests.map((item) => (
                    <span key={item} className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
