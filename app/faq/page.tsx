/** FAQ route — content also feeds chatbot RAG (`lib/faqs.ts`). */
import type { Metadata } from "next";
import FAQPage from "../../components/pages/FAQPage";

export const metadata: Metadata = {
  title: "FAQ | Anuj Yadav | Frequently Asked Questions",
  description:
    "Frequently asked questions about hiring Anuj Yadav for Software Engineering, Java & Spring Boot backend development, and full-stack web projects.",
  keywords: [
    "FAQ Anuj Yadav",
    "Java Backend Developer FAQ",
    "Software Engineer FAQ",
  ],
  openGraph: {
    title: "FAQ | Anuj Yadav | Frequently Asked Questions",
    description:
      "Frequently asked questions about Anuj Yadav's skills, projects, certifications, and availability.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ | Anuj Yadav | Frequently Asked Questions",
    description:
      "Learn about Anuj Yadav's Java backend experience, projects, certifications, and contact info.",
  },
  alternates: {
    canonical: "/faq",
  },
  authors: [{ name: "Anuj Yadav", url: "https://github.com/anujyadav11" }],
};

export default function FAQ() {
  return <FAQPage />;
}
