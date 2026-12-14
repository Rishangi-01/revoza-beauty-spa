
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { spaContentData } from "@/data";

const TEAM_MEMBERS = spaContentData.teamPage.members;

const ITEMS_PER_PAGE = 6;

export default function TeamCards() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(TEAM_MEMBERS.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentMembers = TEAM_MEMBERS.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("our-team")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="our-team"
      className="relative w-full overflow-hidden bg-[#FFF] text-[#2B1E20] px-5 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-12"
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 h-96 w-96 rounded-full bg-[#F8EFE8] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#E8C5C5]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1600px]">

        {/* TEAM GRID */}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {currentMembers.map((member, index) => (
              <div
                key={`${currentPage}-${member.name}`}
                className="h-auto"
              >
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -6 }}
                  className="group flex h-full flex-col justify-between rounded-[26px] border border-transparent bg-[#F8EFE8] p-4 shadow-2xs transition-all duration-300 hover:border-[#E8C5C5] hover:bg-white hover:shadow-lg"
                >

                  <div>

                    {/* Member Image */}

                    <div className="relative mb-5 aspect-[4/4.6] w-full overflow-hidden rounded-[20px] bg-[#E8C5C5]/40">

                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Bottom Vignette */}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E20]/65 via-transparent to-transparent opacity-80 transition-opacity duration-300" />

                    </div>

                    {/* Member Details */}

                    <Link
                      className="px-1.5"
                      href={spaContentData.teamPage.detailHref}
                    >
                      <p className="mb-1 text-xs font-medium tracking-wide text-[#ff3f5d]">
                        {member.role}
                      </p>

                      <h3 className="text-lg font-semibold text-[#2B1E20] transition-colors group-hover:text-[#ff3f5d]">
                        {member.name}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-[#A79589]">
                        {member.bio}
                      </p>
                    </Link>

                  </div>

                </motion.article>
              </div>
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

            {/* Previous Button */}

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

            {/* Next Button */}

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
              {Math.min(startIndex + ITEMS_PER_PAGE, TEAM_MEMBERS.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#79545B]">
              {TEAM_MEMBERS.length}
            </span>{" "}
            team members
          </p>
        )}

      </div>
    </section>
  );
}
