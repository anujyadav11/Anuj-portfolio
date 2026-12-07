"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="py-8 xl:py-12 mt-4 sm:mt-8">
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row justify-between items-center gap-4">
          {/* Left side - Copyright */}
          <div className="text-white/60 text-sm sm:text-base">
            © {currentYear} {t("footer.rights")}
          </div>

          {/* Right side - About link */}
          <div className="flex gap-6 sm:gap-8">
            <Link
              href="/about"
              className="text-white/60 hover:text-accent transition-colors duration-300 text-sm sm:text-base capitalize"
            >
              {t("footer.about")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
