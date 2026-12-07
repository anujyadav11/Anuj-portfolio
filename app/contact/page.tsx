/** Contact route — form posts to /api/send-email and /api/send-auto-reply. */
import type { Metadata } from "next";
import ContactPage from "../../components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact | Anuj Yadav | Software Engineer & Java Backend Developer",
  description:
    "Contact Anuj Yadav for Software Engineer, Java Backend Developer, or freelance opportunities. Based in Rau, Indore, India.",
  keywords: [
    "Contact Anuj Yadav",
    "Hire Java Backend Developer",
    "Software Engineer Indore",
    "Spring Boot Developer Contact",
  ],
  openGraph: {
    title: "Contact | Anuj Yadav | Software Engineer",
    description:
      "Get in touch with Anuj Yadav (+91 9754762232, anujgb11@gmail.com) for Software Engineering and Java Backend opportunities.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Anuj Yadav | Software Engineer",
    description:
      "Get in touch with Anuj Yadav for Java, Spring Boot, and web development roles.",
  },
  alternates: {
    canonical: "/contact",
  },
  authors: [{ name: "Anuj Yadav", url: "https://github.com/anujyadav11" }],
};

export default function Contact() {
  return <ContactPage />;
}
