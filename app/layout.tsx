
/**
 * Root layout (Server Component).
 * Sets site-wide SEO metadata, html lang from proxy.ts headers, and wraps
 * every page with i18n, analytics, transitions, and the chat widget.
 */

import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

import { I18nProvider } from "@/components/I18nProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { Analytics } from "@vercel/analytics/next";
import Footer from "../components/Footer";
import GoogleAnalytics from "../components/GoogleAnalytics";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";
import ScrollToTop from "../components/ScrollToTop";
import StairTransition from "../components/StairTranstion";
import { Providers } from "./providers";

// Update this when you purchase or configure your portfolio domain.
const siteUrl = "https://your-domain.com";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
  display: "swap",
});

// SEO description
const mainDescription =
  "Anuj Yadav is a Java Backend Developer specializing in Java, Spring Boot, microservices, REST APIs, distributed systems, Kafka, Redis, Docker, Kubernetes, and AWS. Explore backend engineering projects, cloud-native applications, and scalable software solutions.";

// SEO title
const mainTitle =
  "Anuj Yadav | Java Backend Developer | Spring Boot & Microservices";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: mainTitle,

  description: mainDescription,

  keywords: [
    "Anuj Yadav",
    "Java Backend Developer",
    "Java Developer",
    "Backend Software Engineer",
    "Software Engineer",
    "Spring Boot Developer",
    "Java 21",
    "Java 25",
    "Microservices Architecture",
    "Distributed Systems",
    "System Design",
    "REST API Development",
    "Spring Security",
    "JWT Authentication",
    "Apache Kafka",
    "Redis",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "Kubernetes",
    "AWS",
    "Amazon EKS",
    "Amazon ECR",
    "AWS Application Load Balancer",
    "Helm",
    "ArgoCD",
    "CI/CD",
    "GitHub Actions",
    "Prometheus",
    "Grafana",
    "Zipkin",
    "Spring AI",
    "Backend Development India",
  ],

  authors: [
    {
      name: "Anuj Yadav",
      url: siteUrl,
    },
  ],

  creator: "Anuj Yadav",
  publisher: "Anuj Yadav",
  category: "technology",

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/profile-photo.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  applicationName: "Anuj Yadav Portfolio",

  openGraph: {
    title: mainTitle,
    description: mainDescription,
    url: siteUrl,
    siteName: "Anuj Yadav Portfolio",

    images: [
      {
        url: "/profile-photo.png",
        width: 369,
        height: 461,
        alt: "Anuj Yadav – Java Backend Developer",
      },
    ],

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: mainTitle,
    description: mainDescription,
    images: ["/profile-photo.png"],
  },

  alternates: {
    canonical: `${siteUrl}/`,
  },

  // Google Search Console verification
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  }),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let initialLanguage = "en";
  let pathname = "/";

  try {
    const hdrs = await headers();

    const lang = hdrs.get("x-initial-language");

    if (lang && (lang === "en" || lang === "de")) {
      initialLanguage = lang;
    }

    pathname = hdrs.get("x-pathname") ?? "/";
  } catch {}

  const canonicalUrl =
    pathname === "/"
      ? `${siteUrl}/`
      : `${siteUrl}${pathname}`;

  return (
    <html lang={initialLanguage} suppressHydrationWarning>
      <head>
        {/* Canonical URL */}
        <link rel="canonical" href={canonicalUrl} />

        {/* Prevent language flicker before React hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__INITIAL_LANGUAGE__="${initialLanguage}";`,
          }}
        />

        {/* Prevent Radix UI dialog from introducing scrollbar layout shifts */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function init() {
                  const html = document.documentElement;
                  const body = document.body;

                  if (!html || !body) {
                    if (document.readyState === 'loading') {
                      document.addEventListener('DOMContentLoaded', init);
                      return;
                    }
                    setTimeout(init, 10);
                    return;
                  }

                  const style = document.createElement('style');

                  style.textContent = \`
                    html, body {
                      scrollbar-width: none !important;
                      -ms-overflow-style: none !important;
                      padding-right: 0 !important;
                      margin-right: 0 !important;
                    }

                    html::-webkit-scrollbar,
                    body::-webkit-scrollbar {
                      display: none !important;
                      width: 0 !important;
                      height: 0 !important;
                    }
                  \`;

                  document.head.appendChild(style);

                  function removePadding() {
                    const htmlEl = document.documentElement;
                    const bodyEl = document.body;

                    if (!htmlEl || !bodyEl) return;

                    if (htmlEl.style.paddingRight) {
                      htmlEl.style.paddingRight = '0px';
                    }

                    if (htmlEl.style.marginRight) {
                      htmlEl.style.marginRight = '0px';
                    }

                    if (bodyEl.style.paddingRight) {
                      bodyEl.style.paddingRight = '0px';
                    }

                    if (bodyEl.style.marginRight) {
                      bodyEl.style.marginRight = '0px';
                    }
                  }

                  removePadding();

                  const observer = new MutationObserver(function() {
                    removePadding();
                  });

                  observer.observe(html, {
                    attributes: true,
                    attributeFilter: [
                      'style',
                      'class',
                      'data-scroll-locked'
                    ]
                  });

                  observer.observe(body, {
                    attributes: true,
                    attributeFilter: [
                      'style',
                      'class',
                      'data-scroll-locked'
                    ]
                  });

                  function monitorPadding() {
                    removePadding();
                    requestAnimationFrame(monitorPadding);
                  }

                  requestAnimationFrame(monitorPadding);
                }

                if (document.readyState === 'loading') {
                  document.addEventListener('DOMContentLoaded', init);
                } else {
                  init();
                }
              })();
            `,
          }}
        />

        {/* Bing Webmaster Tools verification */}
        {process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION && (
          <meta
            name="msvalidate.01"
            content={process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION}
          />
        )}

        {/* Structured Data: Person Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",

              name: "Anuj Yadav",

              jobTitle: "Java Backend Developer",

              description: mainDescription,

              url: siteUrl,

              email: "anujgb11@gmail.com",

              sameAs: [
                "https://www.linkedin.com/in/anujyadav11/",
                "https://github.com/anujyadav11",
                "https://leetcode.com/u/anujgb11/",
              ],

              knowsAbout: [
                "Java",
                "Spring Boot",
                "Spring Security",
                "Microservices Architecture",
                "REST APIs",
                "Distributed Systems",
                "System Design",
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
                "CI/CD",
                "GitHub Actions",
                "Prometheus",
                "Grafana",
                "Zipkin",
                "Spring AI",
              ],
            }),
          }}
        />
      </head>

      <body
        className={jetbrainsMono.variable}
        suppressHydrationWarning
      >
        <Providers>
          <I18nProvider initialLanguage={initialLanguage}>
            <LanguageProvider initialLanguage={initialLanguage}>
              <GoogleAnalytics />
              <Analytics />
              <ScrollToTop />
              <StairTransition />

              <Header />

              <PageTransition>
                {children}
              </PageTransition>

              <Footer />
            </LanguageProvider>
          </I18nProvider>
        </Providers>
      </body>
    </html>
  );
}
