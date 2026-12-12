"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  {
    name: "Pages",
    href: "#",
    dropdown: true,
    children: [
      {
        name: "Our Team",
        href: "/team",
      },
      {
        name: "Testimonials",
        href: "/testimonials",
      },
      {
        name: "Why Choose Us",
        href: "/why-choose-us",
      },
      {
        name: "FAQs",
        href: "/faqs",
      },
      {
        name: "Gallery",
        href: "/gallery",
      },
      {
        name: "Get A Quote",
        href: "/get-a-quote",
      },
      {
        name: "Privacy & Policy",
        href: "/privacy-policy",
      },
      {
        name: "Terms & Conditions",
        href: "/terms-and-conditions",
      },
      {
        name: "Disclaimer",
        href: "/disclaimer",
      },
    ],
  },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute left-0 top-0 z-50 w-full px-4 pt-5 sm:px-6 lg:px-10"
    >
      <nav className="mx-auto flex max-w-[1380px] items-center justify-between rounded-full border border-white/15 bg-white/[0.07] px-4 py-3 backdrop-blur-xl sm:px-6">
        <Link
          href="/"
          className="relative z-50 flex shrink-0 items-center"
          aria-label="Revoza Logo"
        >
          <Image
            src="/images/revoza-logo.png"
            alt="Revoza Logo"
            width={170}
            height={75}
            priority
            className="h-[65px] w-[145px] object-contain sm:w-[165px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <div
              key={link.name}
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
                  className="group relative flex items-center gap-1 py-3 text-[13px] font-medium text-white/90 transition-colors duration-300 hover:text-[#ff3f5d]"
                >
                  {link.name}

                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${
                      pagesOpen ? "rotate-180" : ""
                    }`}
                  />

                  <span className="absolute -bottom-0.5 left-0 h-[1px] w-0 bg-[#ff3f5d] transition-all duration-300 group-hover:w-full" />
                </button>
              ) : (
                <Link
                  href={link.href}
                  className="group relative flex items-center gap-1 py-3 text-[13px] font-medium text-white/90 transition-colors duration-300 hover:text-[#ff3f5d]"
                >
                  {link.name}

                  <span className="absolute -bottom-0.5 left-0 h-[1px] w-0 bg-[#ff3f5d] transition-all duration-300 group-hover:w-full" />
                </Link>
              )}

              {/* Pages Dropdown */}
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
                        {link.children?.map((item) => {
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.name}
                              href={item.href}
                              onClick={() => setPagesOpen(false)}
                              className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-300 hover:bg-white"
                            >

                              <span className="flex flex-col">
                                <span className="text-[13px] font-semibold text-white transition-colors group-hover:text-[#ff3f5d]">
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
          ))}
        </div>

        <Link
          href="/contact"
          className="group hidden items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#ff3f5d] hover:shadow-[0_5px_25px_rgba(255,63,93,0.3)] sm:flex"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#79545B] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={19} />
          </span>
          Book Appointment
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-[#ff3f5d] lg:hidden"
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
            className="mx-auto mt-3 max-w-[1380px] overflow-hidden rounded-3xl border border-white/15 bg-[#79545B]/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.dropdown ? (
                    <>
                      <button
                        onClick={() => setMobilePagesOpen(!mobilePagesOpen)}
                        className="flex w-full items-center justify-between border-b border-white/10 py-4 text-sm font-medium text-white transition-colors hover:text-[#ff3f5d]"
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
                              {link.children?.map((item) => {
                                const Icon = item.icon;

                                return (
                                  <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => {
                                      setMenuOpen(false);
                                      setMobilePagesOpen(false);
                                    }}
                                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/85 transition-all duration-300 hover:bg-white/10 hover:text-[#ff3f5d]"
                                  >
                                    <Icon size={17} />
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
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between border-b border-white/10 py-4 text-sm font-medium text-white transition-colors hover:text-[#ff3f5d]"
                    >
                      {link.name}
                      <ArrowUpRight size={15} className="opacity-40" />
                    </Link>
                  )}
                </div>
              ))}

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex items-center justify-center gap-3 rounded-full bg-[#ff3f5d] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-[#79545B]"
              >
                Book Appointment
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
