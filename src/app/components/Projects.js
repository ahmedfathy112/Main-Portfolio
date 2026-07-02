"use client";
import { useState } from "react";
import { ArrowUpRight, Filter, Github, Sparkles } from "lucide-react";
import Image from "next/image";
function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const handleButtonClick = (category) => {
    setActiveCategory(category);
  };
  const CardsData = [
    {
      id: 1,
      image: "/SystemHospital.webp",
      category: "reactjs",
      span: "Next.Js Tailwind",
      nameCard: "Hospital System",
      desc: "A hospital system is a software application designed to manage and streamline various aspects of healthcare operations, including patient records, appointments, billing, and communication between healthcare providers. It aims to improve efficiency, enhance patient care, and facilitate better coordination among medical staff.",
      url: "https://hosbtal-system.vercel.app/",
      repo: "https://github.com/ahmedfathy112/Hosbtal-System",
      dataos: "fade-right",
    },
    {
      id: 23,
      image: "/CarRepair.webp",
      category: "reactjs",
      span: "React.Js Tailwind Supabase",
      nameCard: "Car Repair Center",
      desc: "Automotive Service & Inventory Management System built with React and Supabase, featuring real-time order tracking and automated billing\nA high-performance dashboard with Redux-managed inventory and cloud storage integration for a seamless, data-driven workshop experience.",
      url: "https://car-repair-center.vercel.app/",
      repo: "https://github.com/ahmedfathy112/car-repair-center",
      dataos: "fade-down-left",
    },
    {
      id: 25,
      image: "/E-commerce-resturant.webp",
      category: "reactjs",
      span: "Next.Js Tailwind Supabase",
      nameCard: "E-commerce Resturant",
      desc: "A modern e-commerce platform for restaurants built with Next.js, Tailwind CSS, and Supabase. Features include real-time inventory management, user authentication, and a seamless online ordering experience.",
      url: "https://e-commerce-resturant-peach.vercel.app/",
      repo: "https://github.com/ahmedfathy112/E-commerce-Resturant",
      dataos: "fade-down-right",
    },
    {
      id: 24,
      image: "/Richi.webp",
      category: "reactjs",
      span: "Next.Js Tailwind Supabase",
      nameCard: "Richi Glasses",
      url: "https://richi-glasses.vercel.app/",
      desc: "A modern e-commerce platform for eyewear built with Next.js, Tailwind CSS, and Supabase. Features include real-time inventory management, and a online shopping experience.",
      repo: "https://github.com/ahmedfathy112/Richi-Glasses",
      dataos: "fade-up",
    },
    {
      id: 19,
      image: "/damro-resturant.webp",
      category: "reactjs",
      span: "Next.Js Tailwind Supabase",
      nameCard: "Damro Resturants",
      desc: "Damro Restaurants is a comprehensive restaurant marketplace designed to streamline online ordering, featuring dedicated dashboards for customers to manage orders and for restaurant owners to track sales and analytics",
      url: "https://damro-resturants.vercel.app/",
      repo: "https://github.com/ahmedfathy112/Damro-Resturants.git",
      dataos: "fade-left",
    },
    {
      id: 22,
      image: "/Nursary.webp",
      category: "reactjs",
      span: "Next.Js Tailwind Supabase",
      desc: "A specialized Nursery ERP system designed to digitize childcare management, featuring complex financial modules for tracking student tuition, staff salaries, and monthly operational expenses with detailed reporting.",
      nameCard: "Nursary Future",
      url: "https://nursary-future.vercel.app/",
      repo: "https://github.com/ahmedfathy112/nursary-future.git",
      dataos: "fade-up",
    },
    {
      id: 2,
      image: "/latestNews.webp",
      category: "reactjs",
      span: "Next.Js Tailwind",
      nameCard: "Latest News",
      desc: "A news website built with Next.js and Tailwind CSS, featuring a clean and responsive design. It provides users with the latest news articles across various categories, ensuring an engaging and informative browsing experience and a dashboard for managing content.",
      url: "https://news-two-rouge.vercel.app/",
      repo: "https://github.com/ahmedfathy112/News.git",
      dataos: "fade-up-left",
    },
    {
      id: 9,
      image: "/FullEcommerce.webp",
      category: "reactjs",
      span: "React.Js Tailwind",
      nameCard: "Full E-commerce",
      desc: "A full e-commerce website built with React and Tailwind CSS, featuring a modern and responsive design. It offers a seamless shopping experience with features like product browsing, shopping cart functionality",
      url: "https://ahmedfathy112.github.io/Full-E-commerce/",
      repo: "https://github.com/ahmedfathy112/Full-E-commerce.git",
      dataos: "fade-up-right",
    },
    {
      id: 17,
      image: "/Shootha Goal.webp",
      category: "reactjs",
      span: "React.Js Tailwind",
      nameCard: "Shootha Goal",
      desc: "A football website built with React and Tailwind CSS, providing users with the latest football news, live scores, and match updates in a sleek and user-friendly interface.",
      url: "https://shoothagoal.vercel.app/",
      repo: "https://github.com/ahmedfathy112/Football_Website",
      dataos: "fade-down-left",
    },
    {
      id: 18,
      image: "/StudentHostel.webp",
      category: "reactjs",
      span: "React.Js Tailwind",
      nameCard: "Student Hostel",
      desc: "A student hostel management system built with React and Tailwind CSS, featuring a user-friendly interface for managing room bookings, and student information efficiently.",
      url: "https://ahmedfathy112.github.io/MansouraHousing/",
      repo: "https://github.com/ahmedfathy112/MansouraHousing",
      dataos: "fade-down-right",
    },
    {
      id: 10,
      image: "/coffeeShop.webp",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Coffee Shop",
      desc: "A coffee shop website built with HTML, CSS, and JavaScript, featuring a modern design that showcases the menu, and contact information for the coffee shop.",
      url: "https://ahmedfathy112.github.io/CoffeeShop/",
      repo: "https://github.com/ahmedfathy112/CoffeeShop.git",
      dataos: "fade-up",
    },
    {
      id: 11,
      image: "/stopWatch.webp",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Stop Watch",
      desc: "An online stopwatch application built with HTML, CSS, and JavaScript, allowing users to track time with start, stop, and reset functionalities in a sleek interface.",
      url: "https://ahmedfathy112.github.io/Online-Stopwatch/",
      repo: "https://github.com/ahmedfathy112/Online-Stopwatch.git",
      dataos: "fade-right",
    },
    {
      id: 91,
      image: "/whether.webp",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Whether",
      desc: "A weather application built with HTML, CSS, and JavaScript that provides real-time weather updates and forecasts for various locations, featuring a user-friendly interface and dynamic weather icons.",
      url: "https://ahmedfathy112.github.io/Weather-Dark/",
      repo: "https://github.com/ahmedfathy112/Weather-Dark.git",
      dataos: "fade-left",
    },
    {
      id: 8,
      image:
        "https://ahmedfathy112.github.io/island-food/images/island-img/landing.jpg",
      category: "design",
      span: "HTML & Css",
      nameCard: "Island Food",
      desc: "A restaurant website design built with HTML and CSS, featuring a visually appealing layout that highlights the menu, ambiance, and contact information for Island Food.",
      url: "https://ahmedfathy112.github.io/island-food/",
      repo: "https://github.com/ahmedfathy112/island-food",
      dataos: "fade-down",
    },
    {
      id: 3,
      image: "https://ahmedfathy112.github.io/cave-dev/5.jpg",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Cave Dev",
      desc: "A tech blog website built with HTML, CSS, and JavaScript, tutorials, and resources for developers in a clean and organized layout.",
      url: "https://ahmedfathy112.github.io/cave-dev/",
      repo: "https://github.com/ahmedfathy112/cave-dev",
      dataos: "fade-up-right",
    },
    {
      id: 4,
      image:
        "https://ahmedfathy112.github.io/Sure-Wheels/Audi%20background.jpg",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Sure Wheels",
      desc: "A car dealership website built with HTML, CSS, and JavaScript, showcasing a variety of vehicles, features, and contact information for Sure Wheels.",
      url: "https://ahmedfathy112.github.io/Sure-Wheels/",
      repo: "https://github.com/ahmedfathy112/Sure-Wheels",
      dataos: "fade-up-left",
    },

    {
      id: 200,
      image:
        "https://ahmedfathy112.github.io/Mooviie/images/elbeat%20beaty.jpg",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Moviees",
      desc: "A movie website built with HTML, CSS, and JavaScript, featuring a modern design that showcases the latest movies and trailers.",
      url: "https://ahmedfathy112.github.io/Mooviie/",
      repo: "https://github.com/ahmedfathy112/Mooviie",
      dataos: "fade-down-right",
    },
    {
      id: 500,
      image: "/Rawaq.webp",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Rawaq",
      desc: "A restaurant website built with HTML, CSS, and JavaScript, featuring a modern design that showcases the menu, ambiance, and contact information for Rawaq Restaurant.",
      url: "https://ahmedfathy112.github.io/rawaq-resturant/",
      repo: "https://github.com/ahmedfathy112/rawaq-resturant",
      dataos: "fade-up",
    },
    {
      id: 6,
      image:
        "https://ahmedfathy112.github.io/Muslim/images/%D8%AF%D8%B9%D8%A7%D8%A6%D9%8A.png",
      category: "js",
      span: "HTML & Css & Js",
      nameCard: "Muslim",
      desc: "A comprehensive Islamic website built with HTML, CSS, and JavaScript, offering a variety of features such as  Quranic verses, and Islamic articles in a user-friendly interface.",
      url: "https://ahmedfathy112.github.io/Muslim/",
      repo: "https://github.com/ahmedfathy112/Muslim",
      dataos: "fade-down",
    },
  ];

  const filteredCards =
    activeCategory === "all"
      ? CardsData
      : CardsData.filter((card) => card.category === activeCategory);

  const categoryFilters = [
    { key: "all", label: "All", count: CardsData.length },
    {
      key: "design",
      label: "HTML & CSS",
      count: CardsData.filter((card) => card.category === "design").length,
    },
    {
      key: "js",
      label: "HTML & CSS & JS",
      count: CardsData.filter((card) => card.category === "js").length,
    },
    {
      key: "reactjs",
      label: "ReactJS",
      count: CardsData.filter((card) => card.category === "reactjs").length,
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030014] font-sans text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.2),_transparent_30%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,transparent_25%,transparent_75%,rgba(255,255,255,0.02)_100%)] opacity-60" />

      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-300">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            Projects
          </div>
          <div className="inline-flex items-center gap-2 text-sm text-slate-300">
            <Filter className="h-4 w-4 text-cyan-400" />
            {filteredCards.length} live pieces
          </div>
        </div>

        <article className="animate-fade-in rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_90px_rgba(99,102,241,0.16)] backdrop-blur-2xl lg:p-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-slate-300">
                <ArrowUpRight className="h-4 w-4 text-fuchsia-400" />
                Selected work built with care
              </p>
              <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                A mix of dashboards, e-commerce builds, and experimental UI
                work.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Each project focuses on a clean structure, responsive behavior,
                and a polished visual finish. I like creating interfaces that
                feel useful, fast, and intentional on every screen size.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:ahmedfathy241110@gmail.com"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300 hover:scale-[1.02]"
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="https://github.com/ahmedfathy112"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  GitHub
                  <Github className="h-4 w-4 transition duration-300 group-hover:scale-110" />
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
              <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Projects
                </p>
                <p className="mt-2 text-3xl font-black text-white">
                  {CardsData.length}
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Categories
                </p>
                <p className="mt-2 text-3xl font-black text-white">4</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Visible now
                </p>
                <p className="mt-2 text-3xl font-black text-white">
                  {filteredCards.length}
                </p>
              </div>
            </div>
          </div>
        </article>

        <article className="animate-fade-in rounded-[32px] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-2xl lg:p-8">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            {categoryFilters.map((filter) => {
              const isActive = activeCategory === filter.key;

              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => handleButtonClick(filter.key)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-300 ${
                    isActive
                      ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                      : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-white"
                  }`}
                >
                  {filter.label}
                  <span className="rounded-full bg-black/20 px-2 py-0.5 text-xs">
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredCards.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCards.map((card, index) => (
                <div
                  key={card.id}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70 shadow-[0_0_40px_rgba(0,0,0,0.2)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_0_40px_rgba(34,211,238,0.12)] animate-fade-in"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div className="relative overflow-hidden">
                    <Image
                      loading="lazy"
                      src={card.image}
                      alt={card.nameCard}
                      width={1200}
                      height={800}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/80 via-transparent to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">
                      {card.span}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-white">
                      {card.nameCard}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                      {card.desc}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={card.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 transition duration-300 hover:bg-cyan-400/20"
                        aria-label={`Open demo for ${card.nameCard}`}
                      >
                        Demo
                        <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      <a
                        href={card.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                        aria-label={`Open repository for ${card.nameCard}`}
                      >
                        Repo
                        <Github className="h-4 w-4 transition duration-300 group-hover:scale-110" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-10 text-center text-slate-400">
              No projects found for this filter.
            </div>
          )}
        </article>
      </section>
    </main>
  );
}

export default Projects;
