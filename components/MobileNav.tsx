"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { CiMenuFries } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { useLanguage } from "@/context/LanguageContext";

const links: { nameKey: string; path: string }[] = [
  { nameKey: "nav.home", path: "/" },
  { nameKey: "nav.expertise", path: "/services" },
  { nameKey: "nav.experience", path: "/resume" },
  { nameKey: "nav.projects", path: "/work" },
  { nameKey: "nav.contact", path: "/contact" },
];

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className="text-[32px] text-accent" />
      </SheetTrigger>
      <SheetContent className="flex flex-col [&>button]:hidden">
        <SheetTitle className="sr-only">{t("mobileNav.title")}</SheetTitle>
        <SheetDescription className="sr-only">
          {t("mobileNav.description")}
        </SheetDescription>
        {/* mobile sheet header (logo + close) */}
        <div className="mt-4 flex items-center justify-between">
          <SheetClose asChild>
            <Link href="/" onClick={handleLinkClick}>
              <h1 className="text-2xl font-semibold">
                Anuj<span className="text-accent">.</span>
              </h1>
            </Link>
          </SheetClose>

          <SheetClose asChild>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 outline-none transition-colors hover:bg-white/5"
              aria-label="Close menu"
            >
              <IoMdClose className="text-3xl text-accent" />
            </button>
          </SheetClose>
        </div>

        <div
          className="mt-10 flex-1 min-h-0 overflow-y-auto pb-10 overscroll-contain touch-pan-y"
          data-radix-scroll-area-viewport=""
        >
          {/* nav */}
          <nav className="flex flex-col justify-center items-center gap-4">
            {links.map((link, index) => (
              <SheetClose asChild key={index}>
                <Link
                  href={link.path}
                  className={`${
                    link.path === pathname ? "text-accent" : ""
                  } text-md capitalize hover:text-accent transition-all`}
                  onClick={handleLinkClick}
                >
                  {t(link.nameKey)}
                </Link>
              </SheetClose>
            ))}
          </nav>

          {/* hire me button */}
          <div className="mt-8 flex justify-center">
            <SheetClose asChild>
              <Button
                asChild
                className="w-[160px] whitespace-nowrap justify-center"
              >
                <Link href="/contact" onClick={handleLinkClick}>
                  {t("header.cta")}
                </Link>
              </Button>
            </SheetClose>
          </div>

          {/* separator */}
          <div className="mt-8 w-full border-t border-white/10" />

          {/* about link */}
          <div className="mt-8 flex flex-col justify-center items-center gap-4">
            <SheetClose asChild>
              <Link
                href="/about"
                className="text-md capitalize hover:text-accent transition-all"
                onClick={handleLinkClick}
              >
                {t("footer.about")}
              </Link>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
