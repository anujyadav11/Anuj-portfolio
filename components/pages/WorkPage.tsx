"use client";

import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";
import { Grid3x3, List } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import type { Swiper as SwiperType } from "swiper";

import { useTypewriter } from "../../hooks/useTypewriter";
import { useLanguage } from "@/context/LanguageContext";

interface ProjectStack {
  name: string;
}

interface Project {
  num: string;
  category: string;
  title: string;
  description: string;
  stack: ProjectStack[];
  image: string;
  live: string;
  github: string;
}

const projects: Project[] = [
  {
    num: "01",
    category: "Backend / Distributed Systems",
    title: "work.project.01.title",
    description: "work.project.01.description",
    stack: [
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Apache Kafka" },
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "Docker" },
      { name: "Kubernetes" },
    ],
    image: "/assets/work/event-streaming.jpg",
    live: "https://github.com/anujyadav11/Real-Time-Event-Streaming-Platform",
    github: "https://github.com/anujyadav11/Real-Time-Event-Streaming-Platform",
  },
  {
    num: "02",
    category: "Backend / Distributed Systems",
    title: "work.project.02.title",
    description: "work.project.02.description",
    stack: [
      { name: "Java 17" },
      { name: "Spring Boot" },
      { name: "TCP Data Plane" },
      { name: "Consistent Hashing" },
      { name: "WAL Recovery" },
      { name: "JUnit 5" },
    ],
    image: "/assets/work/distributed-cache.jpg",
    live: "https://github.com/anujyadav11/Distributed-In-Memory-Cache",
    github: "https://github.com/anujyadav11/Distributed-In-Memory-Cache",
  },
  {
    num: "03",
    category: "Frontend",
    title: "work.project.03.title",
    description: "work.project.03.description",
    stack: [
      { name: "React.js" },
      { name: "Syncfusion" },
      { name: "Tailwind CSS" },
      { name: "Context API" },
      { name: "React Router" },
    ],
    image: "/assets/work/ultimate-dashboard.png",
    live: "https://anuj-dashboard-app.netlify.app/",
    github: "https://github.com/anujyadav11",
  },
  {
    num: "04",
    category: "Frontend",
    title: "work.project.04.title",
    description: "work.project.04.description",
    stack: [
      { name: "React.js" },
      { name: "React Bootstrap" },
      { name: "CSS3" },
      { name: "Animate.css" },
    ],
    image: "/assets/work/personal-portfolio.png",
    live: "https://anuj-personal-portfolio.netlify.app/",
    github: "https://github.com/anujyadav11",
  },
  {
    num: "05",
    category: "Fullstack",
    title: "work.project.05.title",
    description: "work.project.05.description",
    stack: [
      { name: "React.js" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "JWT" },
      { name: "Bootstrap" },
    ],
    image: "/assets/work/inotebook.png",
    live: "https://anuj-notebook-app.netlify.app/",
    github: "https://github.com/anujyadav11",
  },
  {
    num: "06",
    category: "Frontend",
    title: "work.project.06.title",
    description: "work.project.06.description",
    stack: [
      { name: "React.js" },
      { name: "NewsAPI" },
      { name: "Bootstrap" },
      { name: "Infinite Scroll" },
    ],
    image: "/assets/work/newsfreak.png",
    live: "https://anuj-newsfreak-app.netlify.app/",
    github: "https://github.com/anujyadav11",
  },
  {
    num: "07",
    category: "Frontend",
    title: "work.project.07.title",
    description: "work.project.07.description",
    stack: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "Bootstrap" },
    ],
    image: "/assets/work/trendsterz.png",
    live: "https://anuj-trendsterz-web.netlify.app/",
    github: "https://github.com/anujyadav11",
  },
];

const WorkPage = () => {
  const [project, setPorject] = useState<Project>(projects[0]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const swiperRef = useRef<SwiperType | null>(null);
  const { t } = useLanguage();

  const { displayText, isComplete } = useTypewriter({
    text: t("work.projectsTitle", { count: projects.length }),
    speed: 200,
    delay: 2000,
  });

  const handleSlidechange = (swiper: SwiperType) => {
    //get current slide index
    const currentIndex = swiper.activeIndex;
    //update project state based on current slide index
    setPorject(projects[currentIndex]);
  };

  return (
    <section className="min-h-[90vh] flex flex-col justify-center py-6 animate-ease-in-out">
      <div className="container mx-auto">
        {/* View Mode Toggle */}
        <div className="flex flex-col gap-4 mb-6">
          {/* Row 1: Typewriter Title and View Mode Buttons */}
          <div className="flex justify-between items-center gap-0">
            {/* Typewriter Title */}
            <h2 className="text-xl xl:text-2xl font-bold text-accent whitespace-nowrap">
              {displayText}
              {!isComplete && <span className="typewriter-cursor"></span>}
            </h2>

            {/* View Mode Buttons */}
            <div className="flex gap-2">
              <TooltipProvider delayDuration={100}>
                <Tooltip>
                  <TooltipTrigger
                    onClick={() => setViewMode("grid")}
                    className={`w-[30px] xl:w-[40px] h-[30px] xl:h-[40px] rounded-md flex justify-center items-center transition-all ${
                      viewMode === "grid"
                        ? "bg-accent text-primary"
                        : "bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    <Grid3x3 className="text-2xl" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{t("work.view.grid")}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider delayDuration={100}>
                <Tooltip>
                  <TooltipTrigger
                    onClick={() => setViewMode("list")}
                    className={`w-[30px] xl:w-[40px] h-[30px] xl:h-[40px] rounded-md flex justify-center items-center transition-all ${
                      viewMode === "list"
                        ? "bg-accent text-primary"
                        : "bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    <List className="text-2xl" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{t("work.view.list")}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          {/* Row 2: GitHub Link */}
          <div className="flex flex-col gap-2">
            <span className="text-sm sm:text-base text-white/80">
              {t("work.githubNote.prefix")}{" "}
              <Link
                href="https://github.com/anujyadav11"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/70 transition-colors duration-300 hover:underline hover:underline-offset-4"
              >
                anujyadav11
              </Link>
            </span>
          </div>
        </div>

        {/* Grid View (Original Swiper) */}
        {viewMode === "grid" && (
          <div className="flex flex-col xl:grid xl:grid-cols-2 xl:gap-8 xl:items-start">
            {/* Number and Buttons - order 1 on mobile, grid position [row 1, col 1] on desktop */}
            <div className="flex justify-between order-1 xl:row-start-1 xl:col-start-1 mb-2 xl:mb-0">
              {/* outline num */}
              <div className="text-5xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>

              {/* buttons */}
              <div className="flex items-center gap-4">
                {/* live project button */}
                <Link
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[50px] h-[50px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsArrowUpRight className="text-white text-3xl group-hover:text-accent" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{t("work.tooltip.live")}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>

                {/* github project button */}
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[50px] h-[50px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsGithub className="text-white text-3xl group-hover:text-accent" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{t("work.tooltip.github")}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              </div>
            </div>

            {/* Title - order 2 on mobile, grid position [row 2, col 1] on desktop */}
            <h2 className="text-md lg:text-lg xl:text-xl font-semibold leading-none text-white group-hover:text-accent transition-all duration-500 capitalize order-2 xl:row-start-2 xl:col-start-1 mb-6 xl:mb-0">
              {t(project.title)}
            </h2>

            {/* Image/Swiper - order 3 on mobile, grid position [row 1, col 2] with row-span to span all rows on desktop */}
            <div className="order-3 xl:row-start-1 xl:row-span-6 xl:col-start-2 mb-2 xl:mb-0 relative xl:self-stretch">
              <div className="relative">
                <Swiper
                  spaceBetween={30}
                  slidesPerView={1}
                  className="xl:h-[520px] mb-12"
                  onSlideChange={handleSlidechange}
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  speed={600}
                  effect="slide"
                  allowTouchMove={true}
                  allowSlideNext={true}
                  allowSlidePrev={true}
                  simulateTouch={true}
                  touchEventsTarget="container"
                  touchRatio={1}
                  threshold={10}
                >
                  {projects.map((project, index) => {
                    return (
                      <SwiperSlide key={index} className="w-full">
                        <div className="h-[460px] relative group justify-center items-center bg-pink-50/20 rounded-lg overflow-hidden">
                          {/* overlay - pointer-events-none to allow clicks through */}
                          <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10 pointer-events-none"></div>

                          {/* image */}
                          <div className="relative w-full h-full">
                            <SafeImage
                              src={project.image}
                              alt={t(project.title)}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                              className="object-cover absolute inset-0"
                            />
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>

                {/* Left Arrow - positioned at the edge of image area, only navigation method */}
                <button
                  type="button"
                  className="flex items-center justify-center absolute left-2 md:left-3 xl:left-4 top-1/2 -translate-y-1/2 z-[100] w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-110 group active:scale-95"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (swiperRef.current) {
                      swiperRef.current.slidePrev();
                    }
                  }}
                  onTouchEnd={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (swiperRef.current) {
                      swiperRef.current.slidePrev();
                    }
                  }}
                  aria-label={t("work.aria.prev")}
                >
                  <PiCaretLeftBold className="text-white text-xl md:text-2xl xl:text-3xl transition-all duration-300 group-hover:text-accent pointer-events-none" />
                </button>

                {/* Right Arrow - positioned at the edge of image area, only navigation method */}
                <button
                  type="button"
                  className="flex items-center justify-center absolute right-2 md:right-3 xl:right-4 top-1/2 -translate-y-1/2 z-[100] w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-110 group active:scale-95"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (swiperRef.current) {
                      swiperRef.current.slideNext();
                    }
                  }}
                  onTouchEnd={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (swiperRef.current) {
                      swiperRef.current.slideNext();
                    }
                  }}
                  aria-label={t("work.aria.next")}
                >
                  <PiCaretRightBold className="text-white text-xl md:text-2xl xl:text-3xl transition-all duration-300 group-hover:text-accent pointer-events-none" />
                </button>
              </div>
            </div>

            {/* Description - order 4 on mobile, grid position [row 3, col 1] on desktop */}
            <p className=" text-white/60 text-start sm:text-justify order-4 xl:row-start-3 xl:col-start-1 mb-6 xl:mb-0">
              {t(project.description)}
            </p>

            {/* Stack - order 5 on mobile, grid position [row 4, col 1] on desktop */}
            <div className="text-start sm:text-justify order-5 xl:row-start-4 xl:col-start-1 mb-6 xl:mb-0">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item, index) => {
                  return (
                    <li key={index} className="text-l text-accent">
                      {item.name}
                      {/* removing the last comma  */}
                      {index !== project.stack.length - 1 && ","}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Border - order 6 on mobile, grid position [row 5, col 1] on desktop */}
            <div className="border border-white/20 order-6 xl:row-start-5 xl:col-start-1"></div>
          </div>
        )}

        {/* List View */}
        {viewMode === "list" && (
          <div className="flex flex-col gap-8">
            {projects.map((proj, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col xl:grid xl:grid-cols-2 xl:gap-8">
                  {/* Number and Buttons - order 1 on mobile, grid position [row 1, col 1] on desktop */}
                  <div className="flex justify-between order-1 xl:row-start-1 xl:col-start-1 mb-2 xl:mb-0">
                    {/* outline num */}
                    <div className="text-5xl leading-none font-extrabold text-transparent text-outline">
                      {proj.num}
                    </div>

                    {/* button */}
                    <div className="flex items-center gap-4">
                      {/* live project button */}
                      <Link
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="w-[50px] h-[50px] rounded-full bg-white/5 flex justify-center items-center group">
                              <BsArrowUpRight className="text-white text-3xl group-hover:text-accent" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{t("work.tooltip.live")}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </Link>

                      {/* github project button */}
                      <Link
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="w-[50px] h-[50px] rounded-full bg-white/5 flex justify-center items-center group">
                              <BsGithub className="text-white text-3xl group-hover:text-accent" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{t("work.tooltip.github")}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </Link>
                    </div>
                  </div>

                  {/* Title - order 2 on mobile, grid position [row 2, col 1] on desktop */}
                  <h2 className="text-md lg:text-lg xl:text-xl font-semibold  leading-none text-white group-hover:text-accent transition-all duration-500 capitalize order-2 xl:row-start-2 xl:col-start-1 mb-6 xl:mb-0">
                    {t(proj.title)}
                  </h2>

                  {/* Image - order 3 on mobile, grid position [row 1-6, col 2] on desktop */}
                  <div className="order-3 xl:row-start-1 xl:row-end-7 xl:col-start-2 mb-2 xl:mb-0">
                    <div className="h-[460px] relative group justify-center items-center bg-pink-50/20 rounded-lg overflow-hidden">
                      {/* overlay */}
                      <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                      {/* image */}
                      <div className="relative w-full h-full">
                        <SafeImage
                          src={proj.image}
                          alt={t(proj.title)}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                          className="object-cover absolute inset-0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Description - order 4 on mobile, grid position [row 3, col 1] on desktop */}
                  <p className="text-white/60 text-start sm:text-justify order-4 xl:row-start-3 xl:col-start-1 mb-6 xl:mb-0">
                    {t(proj.description)}
                  </p>

                  {/* Stack - order 5 on mobile, grid position [row 4, col 1] on desktop */}
                  <div className="text-start sm:text-justify order-5 xl:row-start-4 xl:col-start-1">
                    <ul className="flex flex-wrap gap-2">
                      {proj.stack.map((item, stackIndex) => {
                        return (
                          <li key={stackIndex} className="text-l text-accent">
                            {item.name}
                            {/* removing the last comma  */}
                            {stackIndex !== proj.stack.length - 1 && ","}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Border - order 6 on mobile, grid position [row 5, col 1] on desktop */}
                  {/* <div className="border border-white/20 order-6 xl:row-start-5 xl:col-start-1"></div> */}
                </div>

                {/* Separator between projects (except last one) */}
                {index !== projects.length - 1 && (
                  <div className="w-full border-t-2 border-white/20"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkPage;
