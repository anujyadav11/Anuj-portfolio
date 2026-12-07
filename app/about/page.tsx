/** About route — server metadata + AboutPage client UI. */
import type { Metadata } from "next";
import AboutPage from "../../components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About | Anuj Yadav | Software Engineer & Java Backend Developer",
  description:
    "Learn more about Anuj Yadav, a Software Engineer specializing in Java, Spring Boot, distributed systems, and React web development based in Indore, India.",
  keywords: [
    "About Anuj Yadav",
    "Java Backend Developer",
    "Software Engineer Indore",
    "Spring Boot Engineer",
  ],
  openGraph: {
    title: "About | Anuj Yadav | Software Engineer",
    description:
      "Learn more about Anuj Yadav, a Software Engineer specializing in Java and Spring Boot.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Anuj Yadav | Software Engineer",
    description:
      "Learn more about Anuj Yadav, Software Engineer and Java Backend Developer.",
  },
  alternates: {
    canonical: "/about",
  },
  authors: [{ name: "Anuj Yadav", url: "https://github.com/anujyadav11" }],
};

export default function About() {
  return <AboutPage />;
}
