/** Resume route — tabs persist via URL hash on the client (ResumePage). */
import type { Metadata } from "next";
import ResumePage from "../../components/pages/ResumePage";

export const metadata: Metadata = {
  title: "Resume | Anuj Yadav | Software Engineer & Java Backend Developer",
  description:
    "View Anuj Yadav's resume: Experience, Education, HackerRank Certifications, Technical Skills (Java, Spring Boot, Kafka, Redis, Docker, Kubernetes, React), and About Me.",
  keywords: [
    "Anuj Yadav Resume",
    "Java Backend Developer CV",
    "Software Engineer Experience",
    "Spring Boot Developer",
    "HackerRank Certifications",
    "IES IPS Academy Indore",
  ],
  openGraph: {
    title: "Resume | Anuj Yadav | Software Engineer",
    description:
      "Experience, Education, Certifications, Skills, and Profile of Anuj Yadav - Software Engineer specializing in Java & Spring Boot.",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Anuj Yadav | Software Engineer",
    description:
      "Experience, Education, Certifications, and Technical Skills of Anuj Yadav.",
  },
  alternates: {
    canonical: "/resume",
  },
  authors: [{ name: "Anuj Yadav", url: "https://github.com/anujyadav11" }],
};

export default function Resume() {
  return <ResumePage />;
}
