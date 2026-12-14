
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowUpRight,
  Hand,
  Sparkles,
  Flower2,
  Heart,
  Waves,
  Leaf,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { spaContentData } from "@/data";

import "swiper/css";

const servicesContent = spaContentData.home.services;
const services = servicesContent.items;

const ITEMS_PER_PAGE = 6;

const serviceIcons: Record<string, LucideIcon> = {
  Hand,
  Sparkles,
  Waves,
  Flower2,
  Leaf,
  Heart,
};

export default function ServicesCard() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentServices = services.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12"
    >
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#E8C5C5]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C5A16D]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* SERVICES GRID */}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
            className="services-slider mt-14 lg:mt-16"
          >
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

              {currentServices.map((service, index) => {
                const Icon = serviceIcons[service.icon] || Sparkles;

                return (
                  <Link
                    key={`${currentPage}-${service.number}`}
                    href={servicesContent.detailHref}
                    className="block"
                  >
                    <motion.article
                      initial={{ opacity: 0, y: 35 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: index * 0.12,
                      }}
                      whileHover={{ y: -5 }}
                      className="service-card group relative min-h-[360px] overflow-hidden rounded-[20px] border border-white/80 bg-[#F8EFE8] p-7 shadow-[0_8px_30px_rgba(121,84,91,0.04)] sm:min-h-[365px] sm:p-8"
                    >

                      {/* Service Image */}

                      <div className="service-image absolute bottom-[-1px] right-[-1px] z-0 h-[46%] w-[49%] overflow-hidden rounded-tl-[50%] rounded-br-[19px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:inset-0 group-hover:h-full group-hover:w-full group-hover:rounded-[19px]">

                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 33vw"
                          className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#211916]/75 via-[#211916]/35 to-[#211916]/20 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                      </div>

                      {/* Service Content */}

                      <div className="relative z-10 flex min-h-[300px] flex-col">

                        <span className="text-[15px] font-bold tracking-wide text-[#292321] transition-colors duration-500 group-hover:text-white">
                          {service.number}
                        </span>

                        <div className="my-5 h-px w-full bg-[#A79589]/30 transition-colors duration-500 group-hover:bg-white/30" />

                        <h3 className="max-w-[280px] text-[16px] font-semibold text-[#292321] transition-colors duration-500 group-hover:text-white sm:text-[17px]">
                          {service.title}
                        </h3>

                        <p className="mt-2 max-w-[290px] text-[13px] leading-[1.8] text-[#82756E] transition-colors duration-500 group-hover:text-white/90">
                          {service.description}
                        </p>

                        <div className="mt-auto flex items-end justify-between pt-8">

                          <Icon
                            size={39}
                            strokeWidth={1.5}
                            className="text-[#79545B] transition-all duration-500 group-hover:scale-110 group-hover:text-white"
                          />

                          <span
                            aria-label={`${servicesContent.cardAction} ${service.title}`}
                            className="flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-white text-[#79545B] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-hover:hover:bg-[#ff3f5d] group-hover:hover:text-white"
                          >
                            <ArrowUpRight size={19} />
                          </span>

                        </div>
                      </div>

                      {/* Bottom Accent */}

                      <div className="absolute bottom-0 left-0 z-20 h-[3px] w-0 bg-gradient-to-r from-[#ff3f5d] to-[#C5A16D] transition-all duration-700 group-hover:w-full" />

                    </motion.article>
                  </Link>
                );
              })}

            </div>
          </motion.div>
        </AnimatePresence>

        {/* PAGINATION */}

        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:mt-14 sm:gap-3"
          >

            {/* Previous */}

            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C5C5] bg-white text-[#79545B] transition-all duration-300 hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E8C5C5] disabled:hover:bg-white disabled:hover:text-[#79545B] sm:h-12 sm:w-12"
            >
              <ChevronLeft
                size={20}
                className="transition-transform group-hover:-translate-x-1"
              />
            </button>

            {/* Page Numbers */}

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                aria-label={`Go to page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 sm:h-12 sm:w-12 ${
                  currentPage === page
                    ? "scale-105 bg-[#ff3f5d] text-white shadow-[0_6px_20px_rgba(255,63,93,0.25)]"
                    : "border border-[#E8C5C5] bg-white text-[#79545B] hover:border-[#ff3f5d] hover:bg-[#F8EFE8] hover:text-[#ff3f5d]"
                }`}
              >
                {page}
              </button>
            ))}

            {/* Next */}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C5C5] bg-white text-[#79545B] transition-all duration-300 hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E8C5C5] disabled:hover:bg-white disabled:hover:text-[#79545B] sm:h-12 sm:w-12"
            >
              <ChevronRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

          </motion.div>
        )}

        {/* PAGE INFORMATION */}

        {totalPages > 1 && (
          <p className="mt-5 text-center text-xs font-medium tracking-wide text-[#A79589]">
            Showing{" "}
            <span className="font-semibold text-[#79545B]">
              {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, services.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#79545B]">
              {services.length}
            </span>{" "}
            services
          </p>
        )}
      </div>
    </section>
  );
}
