
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  Clock3,
  Sparkles,
} from "lucide-react";

const blogPosts = [
  {
    id: "01",
    category: "Wellness",
    date: "December 12, 2026",
    readTime: "5 Min Read",
    title: "The Art of Relaxation: Finding Your Inner Peace",
    description:
      "Discover how mindful relaxation and soothing spa rituals can help restore your natural energy and bring balance to your everyday life.",
    image:
      "/images/about-treatment.jpg",
    slug: "/blog/art-of-relaxation",
  },
  {
    id: "02",
    category: "Skincare",
    date: "December 08, 2026",
    readTime: "4 Min Read",
    title: "Unlock the Secret to Naturally Glowing Skin",
    description:
      "Explore simple skincare rituals, botanical ingredients and professional facial treatments for healthy, radiant-looking skin.",
    image:
      "/images/about-treatment.jpg",
    slug: "/blog/naturally-glowing-skin",
  },
  {
    id: "03",
    category: "Lifestyle",
    date: "December 02, 2026",
    readTime: "6 Min Read",
    title: "Self-Care Is Not a Luxury, It's a Lifestyle",
    description:
      "Learn why taking time for yourself matters and how little wellness habits can make a beautiful difference in your daily routine.",
    image:
      "/images/about-treatment.jpg",
    slug: "/blog/self-care-lifestyle",
  },
];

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
    y: 55,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="relative isolate overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12 w-full"
    >
      {/* Background Image */}

      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.045]"
        style={{
          backgroundImage:
            "url('/images/about-treatment.jpg')",
        }}
      />

      {/* Decorative Background */}

      <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#E8C5C5]/30 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-[#ff3f5d]/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* SECTION HEADING */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium tracking-wide text-[#79545B] shadow-2xs mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff3f5d]" />
              Our Blog
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] tracking-tight text-[#2B1E20]">
              Beauty, {" "}
              <span className="text-[#ff3f5d] font-normal">wellness</span>{" "}
              <span className="text-[#ff3f5d]"> & inspiration.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-5"
          >
            <p className="text-sm sm:text-base leading-relaxed text-[#A79589] max-w-md lg:text-right">
              Explore our latest stories, wellness tips and beauty inspirations to bring more balance, confidence and relaxation into your everyday life.
            </p>

            <div className="flex items-center gap-3">

              <a
                href="/blog"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ff3f5d] pl-2 pr-6 py-2 text-sm font-medium text-[#FFFFFF] transition-all duration-300 hover:bg-[#79545B] shadow-xs"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#ff3f5d] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#79545B]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span>View All Blog</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* BLOG CARDS */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {blogPosts.map((blog, index) => (
            <motion.article
              key={blog.id}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.35 },
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8C5C5]/60 bg-white shadow-[0_8px_35px_rgba(121,84,91,0.045)] transition-shadow duration-500 hover:shadow-[0_25px_55px_rgba(121,84,91,0.13)]"
            >
              {/* Image Area */}

              <Link
                href={blog.slug}
                className="relative block overflow-hidden"
              >
                <div className="relative h-[250px] overflow-hidden sm:h-[270px] lg:h-[255px]">

                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    priority={index === 0}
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

                <Link href={blog.slug}>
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
                    href={blog.slug}
                    className="inline-flex items-center gap-3 text-[13px] font-semibold text-[#79545B] transition-all duration-300 group-hover:gap-5 group-hover:text-[#ff3f5d]"
                  >
                    Read Article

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

        {/* MOBILE VIEW ALL BUTTON */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex justify-center sm:hidden"
        >
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 rounded-full bg-[#79545B] py-3 pl-3 pr-7 text-sm font-medium text-white transition-all duration-300 hover:bg-[#ff3f5d]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#79545B] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={19} />
            </span>

            View All Blog
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
