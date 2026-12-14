
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  UserRound,
  MessageCircle,
  ChevronRight,
  Search,
  Tag,
  Heart,
  Sparkles,
  Quote,
  BookOpen,
  Leaf,
  MoveUpRight,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { spaContentData } from "@/data";

const blogDetailsContent = spaContentData.blogDetailsPage;
const recentBlogs = blogDetailsContent.recentBlogs;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function BlogDetailSec() {
  return (
    <section className="relative bg-[#FFFAF6] py-12 sm:py-16 lg:py-20">

      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-8 px-4 sm:px-7 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 lg:px-10 xl:grid-cols-[320px_minmax(0,1fr)]">

        {/* ======================================
             LEFT STICKY ASIDE
        ====================================== */}

        <aside className="relative z-20 w-full space-y-6 lg:sticky lg:top-24 lg:self-start">

          {/* RECENT BLOGS */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[20px] border border-[#E8C5C5]/40 bg-[#F8EFE8] shadow-[0_8px_30px_rgba(121,84,91,0.04)]"
          >

            <div className="flex items-center justify-between bg-[#ff3f5d] px-5 py-4">
              <h3 className="text-[14px] font-semibold text-white">
                {blogDetailsContent.recentBlogsTitle}
              </h3>

              <BookOpen size={17} className="text-[#E8C5C5]" />
            </div>

            <div className="space-y-4 p-4">

              {recentBlogs.map((blog, index) => (
                <Link
                  href={blog.href}
                  key={index}
                  className="group flex items-center gap-3 border-b border-[#A79589]/20 pb-4 last:border-none last:pb-0"
                >

                  <div className="relative h-[72px] w-[76px] shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      sizes="76px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h4 className="line-clamp-2 text-[11px] font-semibold leading-[1.6] text-[#79545B] transition-colors duration-300 group-hover:text-[#ff3f5d]">
                      {blog.title}
                    </h4>

                    <span className="mt-2 block text-[9px] text-[#A79589]">
                      {blog.date}
                    </span>

                  </div>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-[#A79589] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff3f5d]"
                  />

                </Link>
              ))}

            </div>
          </motion.div>

          {/* CONTACT CTA */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative min-h-[235px] overflow-hidden rounded-[20px] bg-[#79545B]"
          >

            <Image
              src={blogDetailsContent.contactImage}
              alt={blogDetailsContent.contactImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#24191B]/75 via-[#24191B]/45 to-[#24191B]/80" />

            <div className="relative z-10 flex min-h-[235px] flex-col p-5">

              <Sparkles size={24} className="text-[#E8C5C5]" />

              <h3 className="mt-4 text-[17px] font-semibold text-white">
                {blogDetailsContent.contactTitle}
              </h3>

              <p className="mt-2 text-[11px] leading-[1.8] text-white/80">
                {blogDetailsContent.contactDescription}
              </p>

              <Link
                href={blogDetailsContent.contactHref}
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[10px] font-bold text-[#79545B] transition-all duration-300 hover:bg-[#ff3f5d] hover:text-white"
              >

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8EFE8] text-[#79545B]">
                  <ArrowUpRight size={16} />
                </span>

                {blogDetailsContent.contactLabel}

              </Link>

            </div>

          </motion.div>

        </aside>

        {/* ======================================
              RIGHT BLOG DETAILS CONTENT
        ====================================== */}

        <article className="min-w-0">

          {/* BLOG HERO IMAGE */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative h-[280px] overflow-hidden rounded-[20px] bg-[#F8EFE8] sm:h-[380px] lg:h-[440px]"
          >

            <Image
              src={blogDetailsContent.heroImage}
              alt={blogDetailsContent.heroImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />

          </motion.div>

          {/* BLOG META INFORMATION */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3"
          >

          </motion.div>

          {/* BLOG TITLE */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-3"
          >

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#ff3f5d]">
              {blogDetailsContent.category}
            </span>

            <h1 className="mt-3 text-[30px] font-semibold leading-[1.2] tracking-tight text-[#30272A] sm:text-[38px] lg:text-[42px]">
              {blogDetailsContent.titleFirst}{" "}
              <span className="text-[#ff3f5d]">
                {blogDetailsContent.titleHighlight}
              </span>
            </h1>

            <p className="mt-3 text-[13px] leading-[2] text-[#A79589] sm:text-[14px]">
              {blogDetailsContent.summary}
            </p>

          </motion.div>

          {/* BLOG DESCRIPTION */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-5 space-y-5"
          >

            <motion.p
              variants={fadeUp}
              className="text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]"
            >
              {blogDetailsContent.introduction[0]}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]"
            >
              {blogDetailsContent.introduction[1]}
            </motion.p>

          </motion.div>

          {/* CONTENT HEADING 1 */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-6"
          >

            <h2 className="text-[23px] font-semibold text-[#30272A] sm:text-[29px]">
              {blogDetailsContent.firstSectionTitle}
            </h2>

            <p className="mt-4 text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]">
              {blogDetailsContent.firstSectionDescription}
            </p>

          </motion.div>

          {/* CONTENT HEADING 2 */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-6"
          >

            <h2 className="text-[23px] font-semibold text-[#30272A] sm:text-[29px]">
              {blogDetailsContent.secondSectionTitle}
            </h2>

            <p className="mt-4 text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]">
              {blogDetailsContent.secondSectionDescription}
            </p>

          </motion.div>

          {/* TIPS LIST */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 space-y-4"
          >

            {blogDetailsContent.tips.map((item, index) => (
              <motion.div
                // variants={fadeUp}
                key={index}
                whileHover={{ x: 5 }}
                className="group flex items-start gap-4 rounded-xl border border-[#E8C5C5]/30 bg-[#F8EFE8] p-4 transition-all duration-300 hover:bg-white hover:shadow-[0_8px_25px_rgba(121,84,91,0.06)] sm:p-5"
              >

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#ff3f5d] transition-all duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                  <span className="text-[11px] font-bold">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-[13px] font-semibold text-[#79545B]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.9] text-[#A79589]">
                    {item.description}
                  </p>
                </div>

              </motion.div>
            ))}

          </motion.div>

          {/* QUOTE BOX */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mt-10 overflow-hidden rounded-[18px] bg-[#ff3f5d] p-6 sm:p-8"
          >

            <Quote
              size={45}
              className="absolute right-6 top-5 text-white/10"
            />

            <div className="relative z-10">

              <Quote size={28} className="text-[#fff]" />

              <p className="mt-4 max-w-[650px] text-[17px] font-medium italic leading-[1.8] text-white sm:text-[21px]">
                "{blogDetailsContent.quote}"
              </p>

              <div className="mt-5 h-[2px] w-12 bg-[#fff]" />

              <span className="mt-3 block text-[10px] font-semibold tracking-wide text-[#E8C5C5]">
                {blogDetailsContent.quoteSignature}
              </span>

            </div>

          </motion.div>

          {/* FINAL DESCRIPTION */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-8"
          >

            <h2 className="text-[23px] font-semibold text-[#30272A] sm:text-[28px]">
              {blogDetailsContent.finalTitle}
            </h2>

            <p className="mt-3 text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]">
              {blogDetailsContent.finalDescription}
            </p>

          </motion.div>

        </article>

      </div>
    </section>
  );
}
