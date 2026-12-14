
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Quote,
  Star,
  Sparkles,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { spaContentData } from "@/data";

const testimonialContent = spaContentData.testimonialPage;
const testimonials = testimonialContent.items;

const ITEMS_PER_PAGE = 6;

export default function TestimonialCard() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(testimonials.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentTestimonials = testimonials.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("testimonials")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="testimonials"
      className="relative isolate w-full overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12"
    >
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#E8C5C5]/40 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#C98F98]/15 blur-[130px]" />

      <div className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-[350px] w-[250px] overflow-hidden lg:block">
        <div
          className="h-full w-full bg-cover bg-left-bottom"
          style={{
            backgroundImage: `url('${testimonialContent.backgroundImage}')`,
          }}
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* TESTIMONIAL GRID */}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -15,
              transition: { duration: 0.2 },
            }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {currentTestimonials.map((item, index) => (
              <motion.div
                key={`${currentPage}-${item.name}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                className="!h-auto"
              >
                <motion.div
                  whileHover={{ y: -9 }}
                  transition={{
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[26px] border border-[#E8C5C5]/70 bg-white p-6 shadow-[0_10px_40px_rgba(121,84,91,0.04)] transition-all duration-500 hover:border-[#C98F98] hover:shadow-[0_25px_55px_rgba(121,84,91,0.12)] sm:p-7"
                >

                  {/* TOP DECORATION */}

                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#F8EFE8] transition-transform duration-700 group-hover:scale-150" />

                  {/* QUOTE ICON */}

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <Quote size={27} />
                    </div>

                    <div className="relative flex gap-1 pt-2 text-[#C5A16D]">
                      {Array.from({ length: item.rating }).map(
                        (_, starIndex) => (
                          <Star
                            key={starIndex}
                            size={14}
                            fill="currentColor"
                          />
                        )
                      )}
                    </div>
                  </div>

                  {/* TREATMENT LABEL */}

                  <div className="relative mt-7">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F8EFE8] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#C98F98]">
                      <Sparkles size={12} />
                      {item.treatment}
                    </span>
                  </div>

                  {/* REVIEW */}

                  <p className="relative mt-5 flex-1 text-[13px] leading-[2] text-[#79545B]/80 sm:text-sm">
                    "{item.review}"
                  </p>

                  {/* DIVIDER */}

                  <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[#E8C5C5] to-transparent" />

                  {/* CLIENT PROFILE */}

                  <div className="relative flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="h-12 w-12 shrink-0 rounded-full border-2 border-[#E8C5C5] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{
                          backgroundImage: `url(${item.image})`,
                        }}
                      />

                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-semibold text-[#79545B] transition-colors group-hover:text-[#ff3f5d]">
                          {item.name}
                        </h4>

                        <p className="mt-1 truncate text-[10px] text-[#A79589]">
                          {item.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8EFE8] text-[#C98F98] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <Heart size={16} />
                    </div>
                  </div>

                  {/* BOTTOM ACCENT */}

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#ff3f5d] to-[#C5A16D] transition-all duration-700 group-hover:w-full" />

                </motion.div>
              </motion.div>
            ))}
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

            {/* PREVIOUS */}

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

            {/* PAGE NUMBERS */}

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

            {/* NEXT */}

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
              {startIndex + 1}–
              {Math.min(startIndex + ITEMS_PER_PAGE, testimonials.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#79545B]">
              {testimonials.length}
            </span>{" "}
            testimonials
          </p>
        )}

      </div>
    </section>
  );
}
