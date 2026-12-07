/** Services route — Software Developer, Web Developer, Java Development, Football Coach. */
import type { Metadata } from "next";
import ServicesPage from "../../components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Services | Anuj Yadav | Software & Java Backend Developer",
  description:
    "Software development, web development, Java & Spring Boot backend engineering, and football coaching services by Anuj Yadav.",
  keywords: [
    "Anuj Yadav Services",
    "Software Developer",
    "Web Developer",
    "Java Development",
    "Spring Boot Backend Developer",
    "Microservices",
    "Football Coach",
  ],
  openGraph: {
    title: "Services | Anuj Yadav Portfolio",
    description:
      "Software development, web development, Java & Spring Boot development, and football coaching by Anuj Yadav.",
    url: "/services",
  },
  alternates: {
    canonical: "/services",
  },
  authors: [{ name: "Anuj Yadav", url: "https://github.com/anujyadav11" }],
};

export default function Services() {
  return <ServicesPage />;
}
