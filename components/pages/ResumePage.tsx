"use client";

import { useState, useSyncExternalStore, type JSX } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useIsClient } from "@/hooks/use-is-client";

import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaAws,
  FaDocker,
  FaDatabase,
  FaGithub,
  FaExternalLinkAlt,
  FaAward,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiKubernetes,
  SiSpringboot,
  SiSpring,
  SiSpringsecurity,
  SiHibernate,
  SiApachekafka,
  SiRedis,
  SiPostgresql,
  SiSupabase,
  SiMongodb,
  SiGithubactions,
  SiPrometheus,
  SiGrafana,
  SiJunit5,
  SiPostman,
  SiSwagger,
  SiCplusplus,
  SiC,
} from "react-icons/si";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

interface InfoItem {
  fieldName: string;
  fieldValue: string;
}

interface AboutData {
  title: string;
  description: string;
  info: InfoItem[];
}

interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  highlights: string[];
}

interface ExperienceData {
  icon: string;
  title: string;
  description: string;
  items: ExperienceItem[];
}

interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  score: string;
}

interface EducationData {
  icon: string;
  title: string;
  description: string;
  items: EducationItem[];
}

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  pdfUrl?: string;
  note?: string;
}

interface CertificationData {
  title: string;
  description: string;
  items: CertificationItem[];
}

interface SkillItem {
  icon: JSX.Element;
  name: string;
}

interface SkillsData {
  title: string;
  description: string;
  skillList: SkillItem[];
}

const getAboutData = (t: (key: string) => string): AboutData => ({
  title: t("resume.about.title"),
  description: t("resume.about.description"),
  info: [
    {
      fieldName: t("resume.about.field.name"),
      fieldValue: "Anuj Yadav",
    },
    {
      fieldName: t("resume.about.field.phone"),
      fieldValue: "+91 9754762232",
    },
    {
      fieldName: t("resume.about.field.email"),
      fieldValue: "anujgb11@gmail.com",
    },
    {
      fieldName: t("resume.about.field.experience"),
      fieldValue: t("resume.about.value.experience"),
    },
    {
      fieldName: t("resume.about.field.nationality"),
      fieldValue: "Indian",
    },
    {
      fieldName: t("resume.about.field.skype"),
      fieldValue: "2,249+ LeetCode (Java)",
    },
    {
      fieldName: t("resume.about.field.availability"),
      fieldValue: t("resume.about.value.availability"),
    },
    {
      fieldName: t("resume.about.field.languages"),
      fieldValue: "English, Hindi",
    },
  ],
});

const getExperienceData = (t: (key: string) => string): ExperienceData => ({
  icon: "/assets/resume/badge.svg",
  title: t("resume.experience.title"),
  description: t("resume.experience.description"),
  items: [
    {
      company: "Upwork (Client Engagement)",
      position: "Freelance Backend Engineer",
      duration: "Feb 2026 – Jul 2026",
      highlights: [
        "Developed a Spring Boot API Gateway authentication module supporting registration, login, logout, JWT refresh-token handling, and Google/GitHub OAuth2/OIDC authentication.",
        "Implemented role-based access control for User and Admin roles and designed PostgreSQL schemas for users, roles, refresh tokens, and OAuth accounts.",
        "Validated authentication and authorization workflows across approximately 20 test accounts, verifying token handling and protected API access.",
      ],
    },
    {
      company: "Trendsterz.com (Client Project)",
      position: "Web Developer (Freelance)",
      duration: "Client Engagement",
      highlights: [
        "Designed and built a responsive e-commerce storefront for Trendsterz using HTML, CSS, JavaScript, and Bootstrap.",
      ],
    },
    {
      company: "Freelancers.in (Client Project)",
      position: "Python Developer (ML Module)",
      duration: "Client Engagement",
      highlights: [
        "Implemented a face detection attendance module for students using Python with MS Excel attendance export workflows.",
      ],
    },
  ],
});

const getEducationData = (t: (key: string) => string): EducationData => ({
  icon: "/assets/resume/cap.svg",
  title: t("resume.education.title"),
  description: t("resume.education.description"),
  items: [
    {
      institution: "IES IPS Academy, Indore, MP",
      degree: "B.Tech in Computer Science & Engineering",
      duration: "2018 – 2022",
      score: "CGPA: 7.76",
    },
    {
      institution: "Prerna Bal Niketan School, Indore",
      degree: "12th / Higher Secondary (MP Board)",
      duration: "Mar 2020 – Mar 2021",
      score: "Percentage: 70.4%",
    },
    {
      institution: "Prerna Bal Niketan School, Indore",
      degree: "10th Standard (MP Board)",
      duration: "Mar 2016",
      score: "Percentage: 79%",
    },
  ],
});

const getCertificationsData = (
  t: (key: string) => string,
): CertificationData => ({
  title: t("resume.certifications.title"),
  description: t("resume.certifications.description"),
  items: [
    {
      title: "Software Engineer",
      issuer: "HackerRank Role Certification",
      date: "27 Nov, 2026",
      credentialId: "50EF871B1E67",
      pdfUrl: "/assets/certificates/hackerrank-software-engineer.pdf",
    },
    {
      title: "Rest API (Intermediate)",
      issuer: "HackerRank Skill Certification",
      date: "26 Nov, 2026",
      credentialId: "C5D2A9456BB5",
      pdfUrl: "/assets/certificates/hackerrank-rest-api-intermediate.pdf",
    },
    {
      title: "SQL (Intermediate)",
      issuer: "HackerRank Skill Certification",
      date: "27 Nov, 2026",
      credentialId: "6EA691B28F99",
      pdfUrl: "/assets/certificates/hackerrank-sql-intermediate.pdf",
    },
    {
      title: "Problem Solving (Intermediate)",
      issuer: "HackerRank Skill Certification",
      date: "27 Nov, 2026",
      credentialId: "7A91957F5C31",
      pdfUrl: "/assets/certificates/hackerrank-problem-solving-intermediate.pdf",
    },
    {
      title: "Java (Basic)",
      issuer: "HackerRank Skill Certification",
      date: "26 Nov, 2026",
      credentialId: "7D474C135B25",
      pdfUrl: "/assets/certificates/hackerrank-java-basic.pdf",
    },
    {
      title: "Java Certification",
      issuer: "CoddyTech",
      date: "Completed",
      note: "Certificate PDF coming soon",
    },
  ],
});

const getSkillsData = (t: (key: string) => string): SkillsData => ({
  title: t("resume.skills.title"),
  description: t("resume.skills.description"),
  skillList: [
    { icon: <FaJava />, name: "Java" },
    { icon: <SiSpringboot />, name: "Spring Boot" },
    { icon: <SiSpring />, name: "Spring Cloud" },
    { icon: <SiSpringsecurity />, name: "Spring Security" },
    { icon: <SiHibernate />, name: "Hibernate / JPA" },
    { icon: <SiApachekafka />, name: "Apache Kafka" },
    { icon: <SiRedis />, name: "Redis" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiSupabase />, name: "Supabase" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <FaDatabase />, name: "SQL" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <SiCplusplus />, name: "C++" },
    { icon: <SiC />, name: "C" },
    { icon: <FaPython />, name: "Python" },
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3 />, name: "CSS3" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <FaDocker />, name: "Docker" },
    { icon: <SiKubernetes />, name: "Kubernetes" },
    { icon: <FaAws />, name: "AWS" },
    { icon: <SiGithubactions />, name: "GitHub Actions" },
    { icon: <SiPrometheus />, name: "Prometheus" },
    { icon: <SiGrafana />, name: "Grafana" },
    { icon: <SiJunit5 />, name: "JUnit 5" },
    { icon: <SiPostman />, name: "Postman" },
    { icon: <SiSwagger />, name: "OpenAPI / Swagger" },
    { icon: <FaGithub />, name: "Git & GitHub" },
  ],
});

const VALID_RESUME_TABS = [
  "experience",
  "education",
  "certifications",
  "skills",
  "about",
];

const ResumePage = () => {
  const { t } = useLanguage();
  const mounted = useIsClient();
  const hashTab = useSyncExternalStore(
    () => () => {},
    () => {
      const hash = window.location.hash.slice(1);
      return VALID_RESUME_TABS.includes(hash) ? hash : "experience";
    },
    () => "experience",
  );
  const [tabOverride, setTabOverride] = useState<string | null>(null);
  const activeTab = tabOverride ?? hashTab;

  const about = getAboutData(t);
  const experience = getExperienceData(t);
  const education = getEducationData(t);
  const certifications = getCertificationsData(t);
  const skills = getSkillsData(t);

  const handleTabChange = (value: string) => {
    setTabOverride(value);
    window.history.replaceState(null, "", `#${value}`);
  };

  if (!mounted) {
    return (
      <div className="min-h-[90vh] flex items-center justify-center py-6 animate-ease-in-out">
        <div className="container mx-auto">
          <div className="flex flex-col xl:flex-row gap-16 animate-ease-in-out">
            <div className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
              <div className="inline-flex items-center w-full bg-accent justify-center whitespace-nowrap text-primary rounded-lg p-3 text-base font-bold shadow-sm">
                {t("resume.tab.experience")}
              </div>
              <div className="inline-flex items-center w-full bg-[#27272c] justify-center whitespace-nowrap text-white rounded-lg p-3 text-base font-medium">
                {t("resume.tab.education")}
              </div>
              <div className="inline-flex items-center w-full bg-[#27272c] justify-center whitespace-nowrap text-white rounded-lg p-3 text-base font-medium">
                {t("resume.tab.certifications")}
              </div>
              <div className="inline-flex items-center w-full bg-[#27272c] justify-center whitespace-nowrap text-white rounded-lg p-3 text-base font-medium">
                {t("resume.tab.skills")}
              </div>
              <div className="inline-flex items-center w-full bg-[#27272c] justify-center whitespace-nowrap text-white rounded-lg p-3 text-base font-medium">
                {t("resume.tab.about")}
              </div>
            </div>
            <div className="min-h-[90vh] w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-6 animate-ease-in-out page-content-no-scrollbar">
      <div className="container mx-auto">
        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className="flex flex-col xl:flex-row gap-16 animate-ease-in-out"
        >
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
            <TabsTrigger value="experience">
              {t("resume.tab.experience")}
            </TabsTrigger>
            <TabsTrigger value="education">
              {t("resume.tab.education")}
            </TabsTrigger>
            <TabsTrigger value="certifications">
              {t("resume.tab.certifications")}
            </TabsTrigger>
            <TabsTrigger value="skills">{t("resume.tab.skills")}</TabsTrigger>
            <TabsTrigger value="about">{t("resume.tab.about")}</TabsTrigger>
          </TabsList>

          {/* content */}
          <div className="min-h-[90vh] w-full page-content-no-scrollbar">
            {/* experience */}
            <TabsContent
              value="experience"
              className="w-full text-center xl:text-left"
            >
              <div
                className="flex flex-col gap-[30px] text-center xl:text-left animate-ease-in-out"
                style={{ animationDelay: "0s" }}
              >
                <h3 className="text-2xl sm:text-3xl font-bold">
                  {experience.title}
                </h3>
                <p className="max-w-[1000px] text-white/60 text-start sm:text-justify text-md sm:text-lg mx-auto xl:mx-0">
                  {experience.description}
                </p>
                <ul className="grid grid-cols-1 gap-4">
                  {experience.items.map((item, index) => {
                    return (
                      <li
                        key={index}
                        className="bg-[#232329] py-6 px-6 rounded-xl flex flex-col justify-center items-start gap-2 text-left"
                      >
                        <span className="text-accent text-sm font-medium">
                          {item.duration}
                        </span>
                        <h4 className="text-xl font-semibold text-white">
                          {item.position}
                        </h4>
                        <div className="flex items-center gap-3">
                          <span className="w-[6px] h-[6px] rounded-full bg-accent flex-shrink-0"></span>
                          <p className="text-white/80">{item.company}</p>
                        </div>
                        <ul className="mt-2 space-y-1.5 text-sm text-white/60 list-disc list-inside">
                          {item.highlights.map((hl, idx) => (
                            <li key={idx}>{hl}</li>
                          ))}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>

            {/* education */}
            <TabsContent value="education" className="w-full">
              <div
                className="flex flex-col gap-[30px] text-center xl:text-left animate-ease-in-out"
                style={{ animationDelay: "0s" }}
              >
                <h3 className="text-2xl sm:text-3xl font-bold">
                  {education.title}
                </h3>
                <p className="max-w-[1000px] text-white/60 text-start sm:text-justify text-md sm:text-lg mx-auto xl:mx-0">
                  {education.description}
                </p>
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[14px]">
                  {education.items.map((item, index) => {
                    return (
                      <li
                        key={index}
                        className="bg-[#232329] min-h-[200px] py-6 px-6 rounded-xl flex flex-col justify-center items-center gap-2"
                      >
                        <span className="text-accent text-sm">
                          {item.duration}
                        </span>
                        <h4 className="max-w-[600px] text-center font-semibold text-lg text-white">
                          {item.degree}
                        </h4>
                        <p className="text-accent/90 text-sm">{item.score}</p>
                        <div className="flex items-center gap-3 text-center">
                          <span className="w-[6px] h-[6px] rounded-full bg-accent flex-shrink-0"></span>
                          <p className="text-white/60">{item.institution}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>

            {/* certifications */}
            <TabsContent value="certifications" className="w-full">
              <div
                className="flex flex-col gap-[30px] text-center xl:text-left animate-ease-in-out"
                style={{ animationDelay: "0s" }}
              >
                <h3 className="text-2xl sm:text-3xl font-bold">
                  {certifications.title}
                </h3>
                <p className="max-w-[1000px] text-white/60 text-start sm:text-justify text-md sm:text-lg mx-auto xl:mx-0">
                  {certifications.description}
                </p>
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[14px]">
                  {certifications.items.map((cert, index) => (
                    <li
                      key={index}
                      className="bg-[#232329] min-h-[190px] py-6 px-6 rounded-xl flex flex-col justify-between items-start gap-2 text-left"
                    >
                      <div className="w-full flex items-center justify-between gap-2">
                        <span className="text-accent text-sm">{cert.date}</span>
                        <FaAward className="text-accent text-xl flex-shrink-0" />
                      </div>
                      <h4 className="text-lg font-semibold text-white">
                        {cert.title}
                      </h4>
                      <div className="flex items-center gap-3">
                        <span className="w-[6px] h-[6px] rounded-full bg-accent flex-shrink-0"></span>
                        <p className="text-white/70 text-sm">{cert.issuer}</p>
                      </div>
                      {cert.credentialId && (
                        <p className="text-white/50 text-xs">
                          Credential ID: {cert.credentialId}
                        </p>
                      )}
                      {cert.pdfUrl ? (
                        <Link
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-2 text-sm text-accent hover:underline"
                        >
                          <span>{t("resume.certifications.viewPdf")}</span>
                          <FaExternalLinkAlt className="text-xs" />
                        </Link>
                      ) : (
                        cert.note && (
                          <span className="mt-2 text-xs text-white/50 italic">
                            {cert.note}
                          </span>
                        )
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            {/* skills */}
            <TabsContent value="skills" className="w-full h-full">
              <div
                className="flex flex-col gap-[30px] animate-ease-in-out"
                style={{ animationDelay: "0s" }}
              >
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-2xl sm:text-3xl font-bold">
                    {skills.title}
                  </h3>
                  <p className="max-w-[1000px] text-white/60 text-start sm:text-justify text-md sm:text-lg mx-auto xl:mx-0">
                    {skills.description}
                  </p>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 xl:gap-[16px]">
                  {skills.skillList.map((skill, index) => {
                    return (
                      <li key={index}>
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="w-full h-[135px] bg-[#232329] rounded-xl flex flex-col justify-center items-center gap-3 px-3 group hover:bg-[#2a2a32] transition-colors">
                              <div className="text-5xl group-hover:text-accent transition-all duration-300">
                                {skill.icon}
                              </div>
                              <span className="text-xs sm:text-sm text-white/80 group-hover:text-accent transition-colors text-center">
                                {skill.name}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{skill.name}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>

            {/* About me */}
            <TabsContent
              value="about"
              className="w-full text-center xl:text-left"
            >
              <div
                className="flex flex-col gap-[30px] animate-ease-in-out"
                style={{ animationDelay: "0s" }}
              >
                <h3 className="text-2xl sm:text-3xl font-bold">
                  {about.title}
                </h3>
                <p className="max-w-[1000px] text-white/60 text-start sm:text-justify text-md sm:text-lg mx-auto xl:mx-0">
                  {about.description}
                </p>
                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-4 gap-x-8 max-w-[800px] mx-auto xl:mx-0">
                  {about.info.map((item, index) => {
                    return (
                      <li
                        key={index}
                        className="flex items-center justify-center xl:justify-start gap-4"
                      >
                        <span className="text-white/60 text-md sm:text-lg">
                          {item.fieldName}
                        </span>
                        <span className="text-md sm:text-lg text-white">
                          {item.fieldValue}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default ResumePage;
