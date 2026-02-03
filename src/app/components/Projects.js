"use client";
import { useState } from "react";
import { Eye, Book } from "lucide-react";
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

  return (
    <>
      <section className="bg-black rounded-[20px] flex flex-col w-full !min-h-[350vh] p-[30px] pt-10  max-md:min-h-auto max-md:pb-40">
        <article className="flex flex-row w-full justify-start">
          <h2 className="text-white text-[40px] font-bold font-['Roboto Slab'] max-md:mb-10">
            Projects
          </h2>
          <div className="w-72 h-[0px] mt-[35px] ml-[20px] border-2 border-red-500"></div>
        </article>
        <article className="flex flex-col w-full">
          <nav className="flex flex-row justify-end w-full">
            <div
              onClick={() => handleButtonClick("all")}
              className="text-red-500 text-base font-medium font-['Poppins'] capitalize cursor-pointer mr-4"
            >
              All
            </div>
            <div
              onClick={() => handleButtonClick("design")}
              className="text-neutral-400 text-base font-medium font-['Poppins'] capitalize cursor-pointer mr-4"
            >
              HTML & Css
            </div>
            <div
              onClick={() => handleButtonClick("js")}
              className="text-neutral-400 text-base font-medium font-['Poppins'] capitalize cursor-pointer mr-4"
            >
              HTML & Css & Js
            </div>
            <div
              onClick={() => handleButtonClick("reactjs")}
              className="text-neutral-400 text-base font-medium font-['Poppins'] capitalize cursor-pointer mr-4"
            >
              ReactJS
            </div>
          </nav>
          <div className="flex justify-center flex-row flex-wrap w-full mt-[35px] overflow-x-hidden pb-[100px] max-md:pb-0">
            {filteredCards.map((card) => {
              return (
                <div
                  key={card.id}
                  className="w-1/4 h-auto bg-stone-950 rounded-xl border-2 border-neutral-800 p-4 m-5 max-md:w-9/10"
                  data-aos={card?.dataos}
                >
                  {/* card image */}
                  <Image
                    loading="lazy"
                    src={card.image}
                    className="h-[200px] w-9/10"
                    alt="CardImage "
                    width={500}
                    height={500}
                  />
                  {/* project tech */}
                  <span className="text-neutral-400 text-xs font-normal font-['Poppins'] capitalize mt-5">
                    {card.span}
                  </span>
                  {/* project name */}
                  <h2 className="text-white text-base font-medium font-['Poppins'] capitalize mt-1">
                    {card.nameCard}
                  </h2>
                  {/* project desc */}
                  <p className="text-neutral-400 text-sm font-normal font-['Poppins'] mt-2">
                    {card.desc}
                  </p>
                  {/* demo and repo */}
                  <div className="flex justify-center mt-5 w-full">
                    <a
                      href={card.url}
                      target="_blank"
                      className="text-center flex justify-between text-white mr-4 text-sm bg-[#241c01ab] py-2.5 px-4 rounded-xl gap-1.5 hover:bg-[#441c01ab] transition-all duration-300"
                      aria-label="url"
                    >
                      Demo <Eye />
                    </a>
                    <a
                      href={card.repo}
                      target="_blank"
                      className="text-center flex justify-between text-white mr-4 text-sm bg-[#241c01ab] py-2.5 px-3 rounded-xl gap-1.5 hover:bg-[#441c01ab] transition-all duration-300"
                      aria-label="repo"
                    >
                      Rebo <Book />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>
    </>
  );
}

export default Projects;
