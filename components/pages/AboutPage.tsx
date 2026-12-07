"use client";

import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useLanguage } from "@/context/LanguageContext";

const AboutPage = () => {
  const { t } = useLanguage();
  return (
    <section className="py-6 animate-ease-in-out">
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-4xl font-bold mb-8 text-center xl:text-left">
            {t("about.title")}
          </h1>

          <div className="bg-[#27272c] rounded-xl p-6 sm:p-10 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl mb-4 text-accent">
                {t("about.businessIdentity.title")}
              </h2>
              <p className="text-white/60 text-md sm:text-lg leading-relaxed mb-4">
                {t("about.businessIdentity.description.prefix")}{" "}
                <span className="text-white font-semibold">
                  {t("about.businessIdentity.businessName")}
                </span>
                {t("about.businessIdentity.description.suffix")}
              </p>

              <div className="mt-6 p-4 bg-[#1c1c22] rounded-lg border border-white/5">
                <div className="space-y-3 text-white/60 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt className="text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-semibold mb-1">
                        {t("about.businessIdentity.address.label")}
                      </p>
                      <p className="text-white/70">
                        D-14 Swastik Vihar, Rau, Indore (Pincode - 453331), MP,
                        India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaPhoneAlt className="text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-semibold mb-1">
                        {t("about.businessIdentity.phone.label")}
                      </p>
                      <Link
                        href="tel:+919754762232"
                        className="text-white/70 hover:text-accent transition-colors"
                      >
                        +91 9754762232
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaEnvelope className="text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-semibold mb-1">
                        {t("about.businessIdentity.email.label")}
                      </p>
                      <Link
                        href="mailto:anujgb11@gmail.com"
                        className="text-white/70 hover:text-accent transition-colors"
                      >
                        anujgb11@gmail.com
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-4">
                  <Link
                    href="https://www.linkedin.com/in/anujyadav11/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/80 hover:text-accent underline transition-colors duration-300 text-sm sm:text-base"
                  >
                    <FaLinkedin className="text-accent" />
                    <span>LinkedIn</span>
                  </Link>
                  <Link
                    href="https://github.com/anujyadav11"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/80 hover:text-accent underline transition-colors duration-300 text-sm sm:text-base"
                  >
                    <FaGithub className="text-accent" />
                    <span>GitHub</span>
                  </Link>
                  <Link
                    href="https://leetcode.com/u/anujgb11/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/80 hover:text-accent underline transition-colors duration-300 text-sm sm:text-base"
                  >
                    <SiLeetcode className="text-accent" />
                    <span>LeetCode (2,249+ Solved)</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <h2 className="text-xl sm:text-2xl mb-4 text-accent">
                {t("about.portfolio.title")}
              </h2>
              <p className="text-white/60 text-md sm:text-lg leading-relaxed mb-4">
                {t("about.portfolio.paragraph1")}
              </p>
              <p className="text-white/60 text-md sm:text-lg leading-relaxed mb-4">
                {t("about.portfolio.paragraph2")}
              </p>
              <p className="text-white/60 text-md sm:text-lg leading-relaxed mb-4">
                {t("about.portfolio.paragraph3")}
              </p>
              <p className="text-white/60 text-md sm:text-lg leading-relaxed mb-4">
                {t("about.portfolio.paragraph4")}
              </p>
              <p className="text-white/60 text-md sm:text-lg leading-relaxed mb-4">
                {t("about.portfolio.paragraph5")}
              </p>
              <p className="text-white/60 text-md sm:text-lg leading-relaxed">
                {t("about.portfolio.paragraph6")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
