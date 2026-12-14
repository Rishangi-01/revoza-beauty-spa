"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { spaContentData } from "@/data";

const navigationContent = spaContentData.navigation;

const navLinks = navigationContent.links.map((link) => ({
  name: link.name,
  href: link.href,
  dropdown: "dropdown" in link ? link.dropdown : undefined,
}));

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  
  const isActive = (href: string) => {
    if (!href || href.startsWith("#")) return false;

    const currentPath = pathname.replace(/\/$/, "") || "/";
    const targetPath = href.split("?")[0].replace(/\/$/, "") || "/";

    return (
      currentPath === targetPath ||
      (targetPath !== "/" && currentPath.startsWith(`${targetPath}/`))
    );
  };

  const isDropdownActive = (dropdown?: { href: string }[]) => {
    return dropdown?.some((item) => isActive(item.href)) ?? false;
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        isScrolled ? "px-0 pt-0" : "px-4 pt-5 sm:px-6 lg:px-10"
      }`}
    >
      <nav
        aria-label={navigationContent.ariaLabel}
        className={`mx-auto flex w-full max-w-[1600px] items-center justify-between border transition-all duration-500 px-8 sm:px-12 ${
          isScrolled
            ? "rounded-none border-[#E8C5C5]/60 bg-[#FFFAF6]/95 px-0 py-2 shadow-lg shadow-[#79545B]/10 backdrop-blur-xl"
            : "rounded-full border-white/15 bg-white/[0.07] px-4 py-3 backdrop-blur-xl sm:px-6"
        }`}
      >
        <Link
          href={navigationContent.links[0].href}
          className="relative z-50 flex shrink-0 items-center"
          aria-label={navigationContent.homeAriaLabel}
        >
          <Image
            src={navigationContent.logo}
            alt={navigationContent.logoAlt}
            width={170}
            height={75}
            priority
            className="h-[65px] w-[145px] object-contain sm:w-[165px]"
          />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link, index) => {
            const active =
              isActive(link.href) || isDropdownActive(link.dropdown);

            return (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => {
                  if (link.dropdown) setPagesOpen(true);
                }}
                onMouseLeave={() => {
                  if (link.dropdown) setPagesOpen(false);
                }}
              >
                {link.dropdown ? (
                  <button
                    type="button"
                    onClick={() => setPagesOpen((prev) => !prev)}
                    aria-expanded={pagesOpen}
                    className={`group relative flex items-center gap-1 py-3 text-[13px] font-medium transition-colors duration-300 ${
                      active
                        ? "text-[#ff3f5d]"
                        : isScrolled
                          ? "text-[#79545B] hover:text-[#ff3f5d]"
                          : "text-white/90 hover:text-[#ff3f5d]"
                    }`}
                  >
                    {link.name}

                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${
                        pagesOpen ? "rotate-180" : ""
                      }`}
                    />

                    <span
                      className={`absolute -bottom-0.5 left-0 h-[1px] bg-[#ff3f5d] transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`group relative flex items-center gap-1 py-3 text-[13px] font-medium transition-colors duration-300 ${
                      isActive(link.href)
                        ? "text-[#ff3f5d]"
                        : isScrolled
                        ? "text-[#79545B] hover:text-[#ff3f5d]"
                        : "text-white/90 hover:text-[#ff3f5d]"
                    }`}
                  >
                    {link.name}

                    <span
                      className={`absolute -bottom-0.5 left-0 h-[1px] bg-[#ff3f5d] transition-all duration-300 ${
                        isActive(link.href)
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                )}

                
                {link.dropdown && (
                  <AnimatePresence>
                    {pagesOpen && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          scale: 0.97,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          y: 10,
                          scale: 0.97,
                        }}
                        transition={{
                          duration: 0.2,
                          ease: "easeOut",
                        }}
                        className="absolute left-1/2 top-full z-[100] w-[220px] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#79545b]/95 p-2 shadow-2xl backdrop-blur-2xl">
                          {link.dropdown?.map((item, index) => {
                            const active = isActive(item.href);

                            return (
                              <Link
                                key={index}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                onClick={() => setPagesOpen(false)}
                                className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-300 ${
                                  active ? "bg-white" : "hover:bg-white"
                                }`}
                              >
                                <span className="flex flex-col">
                                  <span
                                    className={`text-[13px] font-semibold transition-colors ${
                                      active
                                        ? "text-[#ff3f5d]"
                                        : "text-white group-hover:text-[#ff3f5d]"
                                    }`}
                                  >
                                    {item.name}
                                  </span>
                                </span>

                                <ArrowUpRight
                                  size={15}
                                  className="ml-auto text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff3f5d]"
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>

        
        <Link
          href={navigationContent.contactHref}
          className={`group hidden items-center gap-3 rounded-full border border-white/15 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold transition-all duration-300 sm:flex ${
            isActive(navigationContent.contactHref)
              ? "bg-[#ff3f5d] text-white"
              : isScrolled
                ? "border-[#E8C5C5] bg-[#F8EFE8] text-[#79545B] hover:bg-[#ff3f5d] hover:text-white"
                : "bg-white/10 text-white hover:bg-[#ff3f5d] hover:shadow-[0_5px_25px_rgba(255,63,93,0.3)]"
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#79545B] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={19} />
          </span>
          {navigationContent.contactLabel}
        </Link>

        
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={navigationContent.toggleLabel}
          aria-expanded={menuOpen}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition hover:bg-[#ff3f5d] hover:text-white lg:hidden ${
            isScrolled
              ? "border-[#E8C5C5] text-[#f38b9e]"
              : "border-white/20 text-white"
          }`}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 w-full max-w-[1600px] overflow-hidden rounded-3xl border border-white/15 bg-[#79545B]/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col">
              {navLinks.map((link, index) => {
                const active =
                  isActive(link.href) || isDropdownActive(link.dropdown);

                return (
                  <div key={index}>
                    {link.dropdown ? (
                      <>
                        <button
                          onClick={() => setMobilePagesOpen(!mobilePagesOpen)}
                          className={`flex w-full items-center justify-between border-b border-white/10 py-4 text-sm font-medium transition-colors ${
                            active
                              ? "text-[#ff3f5d]"
                              : "text-white hover:text-[#ff3f5d]"
                          }`}
                        >
                          {link.name}

                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-300 ${
                              mobilePagesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {mobilePagesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-3 border-l border-[#ff3f5d]/50 py-2 pl-4">
                                {link.dropdown?.map((item, index) => {
                                  const active = isActive(item.href);

                                  return (
                                    <Link
                                      key={index}
                                      href={item.href}
                                      aria-current={active ? "page" : undefined}
                                      onClick={() => {
                                        setMenuOpen(false);
                                        setMobilePagesOpen(false);
                                      }}
                                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-300 ${
                                        active
                                          ? "bg-white/10 text-[#ff3f5d]"
                                          : "text-white/85 hover:bg-white/10 hover:text-[#ff3f5d]"
                                      }`}
                                    >
                                      <Sparkles size={17} />
                                      {item.name}

                                      <ArrowUpRight
                                        size={14}
                                        className="ml-auto"
                                      />
                                    </Link>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between border-b border-white/10 py-4 text-sm font-medium transition-colors ${
                          isActive(link.href)
                            ? "text-[#ff3f5d]"
                            : "text-white hover:text-[#ff3f5d]"
                        }`}
                      >
                        {link.name}

                        <ArrowUpRight size={15} className="opacity-40" />
                      </Link>
                    )}
                  </div>
                );
              })}

              
              <Link
                href={navigationContent.contactHref}
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex items-center justify-center gap-3 rounded-full bg-[#ff3f5d] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-[#79545B]"
              >
                {navigationContent.mobileActionLabel}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
