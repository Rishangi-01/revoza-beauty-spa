
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { spaContentData } from "@/data";

const blogContent = spaContentData.home.blog;
const blogPosts = blogContent.posts;

const POSTS_PER_PAGE = 6;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function BlogCards() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

  const currentPosts = blogPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("blog")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="blog"
      className="relative isolate w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-12"
    >
      {/* Background Image */}

      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.045]"
        style={{
          backgroundImage: `url('${blogContent.backgroundImage}')`,
        }}
      />

      {/* Decorative Background */}

      <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#E8C5C5]/30 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-[#ff3f5d]/10 blur-[120px]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* BLOG CARDS */}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{
              opacity: 0,
              y: 15,
              transition: { duration: 0.2 },
            }}
            className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {currentPosts.map((blog, index) => (
              <motion.article
                key={`${currentPage}-${index}`}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.35 },
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8C5C5]/60 bg-white shadow-[0_8px_35px_rgba(121,84,91,0.045)] transition-shadow duration-500 hover:shadow-[0_25px_55px_rgba(121,84,91,0.13)]"
              >

                {/* Blog Image */}

                <Link
                  href={blogContent.listingHref}
                  className="relative block overflow-hidden"
                >
                  <div className="relative h-[250px] overflow-hidden sm:h-[270px] lg:h-[255px]">

                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      priority={currentPage === 1 && index === 0}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
                    />

                    {/* Image Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#38272D]/40 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Category Badge */}

                    <div className="absolute left-5 top-5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-[#FFFAF6]/95 px-4 py-2 text-[11px] font-medium text-[#79545B] shadow-sm backdrop-blur-md transition-all duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                        <Sparkles size={12} />
                        {blog.category}
                      </span>
                    </div>

                    {/* Hover Arrow */}

                    <div className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-4 items-center justify-center rounded-full bg-white text-[#ff3f5d] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={21} />
                    </div>

                  </div>
                </Link>

                {/* Content */}

                <div className="flex flex-1 flex-col p-6 sm:p-7">

                  {/* Title */}

                  <Link href={blogContent.listingHref}>
                    <h3 className="min-h-[64px] text-xl font-semibold leading-[1.5] text-[#79545B] transition-colors duration-300 group-hover:text-[#ff3f5d] sm:text-[21px]">
                      {blog.title}
                    </h3>
                  </Link>

                  {/* Description */}

                  <p className="mt-2 line-clamp-3 text-[13px] leading-7 text-[#A79589]">
                    {blog.description}
                  </p>

                  {/* Divider */}

                  <div className="my-3 h-px w-full bg-[#E8C5C5]/70" />

                  {/* Read More */}

                  <div className="mt-auto flex items-center justify-between">

                    <Link
                      href={blogContent.listingHref}
                      className="inline-flex items-center gap-3 text-[13px] font-semibold text-[#79545B] transition-all duration-300 group-hover:gap-5 group-hover:text-[#ff3f5d]"
                    >
                      {blogContent.readArticleLabel}

                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>

                  </div>
                </div>

              </motion.article>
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

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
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
              )
            )}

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
            <span className="text-[#79545B]">
              {startIndex + 1}–{Math.min(startIndex + POSTS_PER_PAGE, blogPosts.length)}
            </span>{" "}
            of{" "}
            <span className="text-[#79545B]">{blogPosts.length}</span>{" "}
            articles
          </p>
        )}

      </div>
    </section>
  );
}
