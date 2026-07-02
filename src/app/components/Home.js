import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Calendar,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Rocket,
  Smartphone,
  Sparkles,
} from "lucide-react";

function HomePage() {
  const quickFacts = [
    {
      label: "Phone",
      value: "+201060733679",
      icon: Smartphone,
    },
    {
      label: "Email",
      value: "ahmedfathy241110@gmail.com",
      icon: Mail,
    },
    {
      label: "Location",
      value: "Egypt, Algharbiah, Elmahalla Elkobra",
      icon: MapPin,
    },
    {
      label: "Birthday",
      value: "October 12, 2002",
      icon: Calendar,
    },
  ];

  const stackPills = [
    "React",
    "Next.js",
    "Tailwind CSS",
    "Supabase",
    "UI systems",
    "Performance",
  ];

  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/ahmed-fathy-16445537a",
      label: "Visit LinkedIn",
      icon: Linkedin,
      color: "text-cyan-300",
    },
    {
      href: "https://github.com/ahmedfathy112",
      label: "Visit Github",
      icon: Github,
      color: "text-fuchsia-300",
    },
    {
      href: "https://wa.me/+201060733679",
      label: "Visit Whatsapp",
      icon: MessageCircle,
      color: "text-indigo-300",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030014] text-white">
      {/* Ambient background glow for the cinematic dark-mode atmosphere */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.24),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.2),_transparent_28%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(255,255,255,0.06)_0%,transparent_25%,transparent_75%,rgba(255,255,255,0.03)_100%)] opacity-40" />

      <section className="mx-auto flex max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Top ribbon */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-300">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            Front-end architect • premium portfolio
          </div>
          <Link
            href="/pages/Projects"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition duration-300 hover:border-cyan-300 hover:bg-cyan-400/20"
          >
            Explore work
            <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Hero storytelling panel */}
          <article className="animate-fade-in group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_90px_rgba(99,102,241,0.16)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_120px_rgba(34,211,238,0.18)] lg:col-span-7 lg:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.24),_transparent_34%)] opacity-80" />
            <div className="relative flex h-full flex-col justify-between gap-8">
              <div className="flex flex-wrap items-center gap-2">
                {stackPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-slate-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="max-w-2xl">
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-slate-300">
                  <Code2 className="h-4 w-4 text-fuchsia-400" />
                  Building immersive interfaces with React, Next.js and Tailwind
                </p>
                <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                  Hi, I’m{" "}
                  <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
                    Ahmed Fathy
                  </span>
                </h1>
                <p className="mt-4 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                  I craft premium front-end experiences that feel cinematic,
                  fast, and intentional — from concept to pixel-perfect
                  deployment.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://drive.google.com/file/d/1iJMsNTgShP6c6D54jChtH93JpZzLSrKr/view?usp=drive_link"
                  download="Ahmed-Fathy-cv.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300 hover:scale-[1.02]"
                >
                  <Download className="h-4 w-4 transition duration-300 group-hover:translate-y-[-1px]" />
                  Download CV
                </a>
                <Link
                  href="/pages/Projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  See Projects
                  <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Portrait and social panel */}
          <article className="animate-fade-in relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-2xl lg:col-span-5 lg:p-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_40%)]" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="overflow-hidden rounded-[24px] border border-white/10">
                <Image
                  src="/myImage.webp"
                  alt="Ahmed Fathy portrait"
                  width={720}
                  height={900}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-1 text-sm text-fuchsia-100">
                  <BrainCircuit className="h-4 w-4" />
                  Available for ambitious builds
                </div>
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map(({ href, label, icon: Icon, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="group rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                    >
                      <Icon
                        className={`h-5 w-5 transition duration-300 group-hover:scale-110 ${color}`}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Focus cards */}
          <article className="animate-fade-in rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl lg:col-span-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Focus
              </p>
              <Rocket className="h-5 w-5 text-cyan-400" />
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm font-semibold text-white">
                  UI architecture
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Design systems, motion language, and scalable interfaces.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm font-semibold text-white">
                  Product thinking
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Every interaction is shaped for clarity and delight.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm font-semibold text-white">
                  Modern delivery
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Fast, responsive builds with polished deployment habits.
                </p>
              </div>
            </div>
          </article>

          {/* Contact info panel */}
          <article className="animate-fade-in rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl lg:col-span-8">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Contact network
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-white">
                  Let&apos;s build something luminous.
                </h3>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 p-2">
                <Sparkles className="h-5 w-5 text-cyan-300" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {quickFacts.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 transition duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon className="h-5 w-5 text-cyan-300" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-100">
                    {value}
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

export default HomePage;
