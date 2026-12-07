
/**
 * Home route — thin server shell. SEO lives in `metadata`; UI is HomePage (client).
 */
import type { Metadata } from "next";
import HomePage from "../components/pages/HomePage";

export const metadata: Metadata = {
  title:
    "Anuj Yadav | Java Backend Developer | Spring Boot, Microservices & Cloud",

  description:
    "Java Backend Developer specializing in Java, Spring Boot, microservices, REST APIs, and distributed systems. Experienced in building scalable backend applications, event-driven architectures, and cloud-native solutions using Kafka, Redis, PostgreSQL, Docker, Kubernetes, and AWS. Passionate about system design, performance optimization, backend engineering, and building reliable production-ready software.",

  keywords: [
    "Anuj Yadav",
    "Anuj Yadav Developer",
    "Java Backend Developer",
    "Java Developer India",
    "Backend Software Engineer",
    "Spring Boot Developer",
    "Java Software Engineer",
    "Microservices Developer",
    "Distributed Systems",
    "REST API Development",
    "System Design",
    "Event-Driven Architecture",
    "Apache Kafka",
    "Redis",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "Kubernetes",
    "AWS",
    "Amazon EKS",
    "Amazon ECR",
    "Helm",
    "ArgoCD",
    "Spring Security",
    "JWT Authentication",
    "CI/CD",
    "Prometheus",
    "Grafana",
  ],

  openGraph: {
    title:
      "Anuj Yadav | Java Backend Developer | Spring Boot & Distributed Systems",

    description:
      "Explore Anuj Yadav's portfolio featuring Java backend development, Spring Boot microservices, distributed systems, Kafka, Redis, Kubernetes, and AWS cloud-native applications.",

    url: "https://your-domain.com",

    type: "website",

    images: [
      {
        url: "/profile-photo.png",
        width: 369,
        height: 461,
        alt: "Anuj Yadav – Java Backend Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Anuj Yadav | Java Backend Developer | Spring Boot & Microservices",

    description:
      "Java Backend Developer focused on Spring Boot, microservices, distributed systems, Kafka, Kubernetes, and AWS.",

    images: ["/profile-photo.png"],
  },

  authors: [
    {
      name: "Anuj Yadav",
      url: "https://your-domain.com",
    },
  ],

  creator: "Anuj Yadav",

  alternates: {
    canonical: "https://your-domain.com/",
  },
};

export default function Home() {
  return <HomePage />;
}
