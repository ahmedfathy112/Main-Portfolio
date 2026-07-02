import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Presentation,
  Smartphone,
  Sparkles,
} from "lucide-react";

const highlights = [
  { label: "Current stack", value: "React, Next.js, Tailwind" },
  { label: "Based in", value: "Egypt" },
  { label: "Availability", value: "Freelance and collaboration" },
];

const strengths = [
  {
    title: "Front-end craft",
    description:
      "I turn ideas into polished interfaces with attention to layout, rhythm, and interaction detail.",
    icon: Code2,
    iconClass: "text-cyan-300",
    glowClass: "from-cyan-400/20 via-cyan-400/5 to-transparent",
  },
  {
    title: "Responsive systems",
    description:
      "I build layouts that feel stable across mobile, tablet, and desktop breakpoints without losing visual character.",
    icon: Smartphone,
    iconClass: "text-fuchsia-300",
    glowClass: "from-fuchsia-400/20 via-fuchsia-400/5 to-transparent",
  },
  {
    title: "Learning agility",
    description:
      "I adapt quickly to new tools, design patterns, and workflows, then bring them into real projects fast.",
    icon: Presentation,
    iconClass: "text-indigo-300",
    glowClass: "from-indigo-400/20 via-indigo-400/5 to-transparent",
  },
];

const values = [
  "Pixel-focused UI",
  "Responsive design",
  "Clean structure",
  "Fast delivery",
  "Continuous learning",
  "Polished details",
];

const workflow = [
  {
    title: "Discovery",
    description:
      "I start by understanding the goal, the audience, and the experience the page should create.",
    icon: Presentation,
  },
  {
    title: "Implementation",
    description:
      "I translate the plan into clean React and Tailwind components that stay easy to maintain.",
    icon: Code2,
  },
  {
    title: "Refinement",
    description:
      "I tune spacing, responsiveness, and motion until the screen feels balanced and intentional.",
    icon: Smartphone,
  },
];

function AboutMe() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030014] font-sans text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.2),_transparent_30%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,transparent_25%,transparent_75%,rgba(255,255,255,0.02)_100%)] opacity-60" />

      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-300">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            About me
          </div>
          <Link
            href="/pages/Projects"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition duration-300 hover:border-cyan-300 hover:bg-cyan-400/20"
          >
            View projects
            <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_90px_rgba(99,102,241,0.16)] backdrop-blur-2xl transition duration-500 lg:col-span-7 lg:p-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-slate-300">
              <Code2 className="h-4 w-4 text-fuchsia-400" />
              Designing thoughtful interfaces with code
            </p>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              I build front-end experiences that feel calm, clean, and
              intentional.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I&apos;m Ahmed Fathy, a front-end developer focused on turning
              ideas into responsive, modern interfaces. I enjoy shaping
              interfaces with React, Next.js, and Tailwind CSS while keeping the
              experience fast and easy to use.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400">
              My work usually starts with clarity. I like defining structure,
              designing the visual rhythm, and then refining the details that
              make a product feel polished on every screen size.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-100">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {values.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-300"
                >
                  {value}
                </span>
              ))}
            </div>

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
                See projects
                <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>

          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-2xl lg:col-span-5 lg:p-7">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  What I bring
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  A practical blend of design and execution.
                </h2>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 p-2">
                <CheckCircle2 className="h-5 w-5 text-cyan-300" />
              </div>
            </div>

            <div className="space-y-3">
              {strengths.map(({ title, description, icon: Icon, iconClass, glowClass }, index) => (
                <div
                  key={title}
                  className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${glowClass} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />
                  <div className="relative">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
                      <Icon className={`h-5 w-5 ${iconClass}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="animate-fade-in rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl lg:col-span-12">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Working style
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  How I like to build
                </h2>
              </div>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-200">
                Detail-first
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {workflow.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon className="h-5 w-5 text-cyan-300" />
                  </div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default AboutMe;
