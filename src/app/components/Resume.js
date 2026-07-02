"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const education = [
  {
    period: "2021 - 2025",
    title: "Faculty of Science",
    meta: "Mansoura University, Egypt",
    description:
      "Studying Statistics and Computer Science while building practical front-end projects.",
  },
  {
    period: "2024 - Present",
    title: "Vice Leader, Syntax Team",
    meta: "Mansoura University",
    description:
      "Supporting collaboration, delivery, and the front-end workflow inside the team.",
  },
];

const experience = [
  {
    period: "2021 - 2022",
    title: "Learning HTML, CSS, and JavaScript",
    meta: "Online courses",
    description:
      "Built a foundation in semantic markup, layout structure, and interactive UI behavior.",
  },
  {
    period: "2022 - 2023",
    title: "Learning React and Tailwind",
    meta: "Online courses",
    description:
      "Focused on component-driven interfaces, responsive design, and cleaner development habits.",
  },
  {
    period: "2023 - Present",
    title: "Learning Next.js and shipping projects",
    meta: "Online courses + personal work",
    description:
      "Iterating on dashboards, e-commerce flows, and portfolio builds with a production mindset.",
  },
];

const skills = [
  "Responsive design",
  "Using Figma",
  "Using AI",
  "React.js",
  "Tailwind",
  "HTML & CSS",
  "Next.js",
  "Git & GitHub",
];

const knowledge = [
  "Flexibility",
  "Social media",
  "Communication",
  "Time management",
  "Learning",
];

const focusPoints = [
  "Design systems that stay consistent",
  "Fast, readable React components",
  "Responsive layouts for every screen",
  "Polished delivery with clear structure",
];

function Resume() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030014] font-sans text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.2),_transparent_30%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,transparent_25%,transparent_75%,rgba(255,255,255,0.02)_100%)] opacity-60" />

      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-300">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            Resume
          </div>
          <a
            href="https://drive.google.com/file/d/1iJMsNTgShP6c6D54jChtH93JpZzLSrKr/view?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition duration-300 hover:border-cyan-300 hover:bg-cyan-400/20"
          >
            Download CV
            <Download className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_90px_rgba(99,102,241,0.16)] backdrop-blur-2xl lg:col-span-12 lg:p-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-slate-300">
                  <GraduationCap className="h-4 w-4 text-fuchsia-400" />
                  A quick snapshot of my journey
                </p>
                <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                  I learn by building, refining, and shipping real interfaces.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  My path combines academic study, team leadership, and hands-on
                  front-end work. I like to turn the things I learn into
                  practical projects, then keep improving the details until the
                  result feels polished.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/pages/contactMe"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300 hover:scale-[1.02]"
                  >
                    Contact me
                    <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/pages/Projects"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10"
                  >
                    View projects
                    <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-[28px] border border-white/10 bg-slate-950/60 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                    Focus now
                  </p>
                  <div className="mt-4 space-y-3">
                    {focusPoints.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                        <p className="text-sm leading-6 text-slate-300">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-2xl lg:col-span-6 lg:p-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Education
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  Academic background
                </h2>
              </div>
              <GraduationCap className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="space-y-3">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{item.meta}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-2xl lg:col-span-6 lg:p-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Experience
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  Learning milestones
                </h2>
              </div>
              <Briefcase className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="space-y-3">
              {experience.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{item.meta}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl lg:col-span-12 lg:p-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Working skills
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  Tools and habits I use every day
                </h2>
              </div>
              <CheckCircle2 className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-slate-950/60 p-5">
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-slate-950/60 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Knowledges
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {knowledge.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Resume;
