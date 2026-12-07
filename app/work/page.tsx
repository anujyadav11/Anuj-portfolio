/** Work/projects showcase route. */
import type { Metadata } from "next";
import WorkPage from "../../components/pages/WorkPage";

export const metadata: Metadata = {
  title: "Work & Projects | Anuj Yadav | Java Backend & Web Portfolio",
  description:
    "Explore Anuj Yadav's Java backend, distributed systems, and React web development projects including Real-Time Event Streaming Platform, Distributed In-Memory Cache, Ultimate Dashboard, iNoteBook, NewsFreak, and Trendsterz.",
  keywords: [
    "Anuj Yadav Projects",
    "Real-Time Event Streaming Platform",
    "Distributed In-Memory Cache",
    "Java Spring Boot Projects",
    "Apache Kafka Microservices",
    "React Projects",
    "GitHub Portfolio",
  ],
  openGraph: {
    title: "Work & Projects | Anuj Yadav Portfolio",
    description:
      "Explore distributed systems, Java/Spring Boot backends, and React web applications built by Anuj Yadav.",
    url: "/work",
  },
  alternates: {
    canonical: "/work",
  },
  authors: [{ name: "Anuj Yadav", url: "https://github.com/anujyadav11" }],
};

export default function Work() {
  return <WorkPage />;
}
