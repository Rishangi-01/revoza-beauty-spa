
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Heart,
  Flower2,
  Eye,
  Target,
  Leaf,
  Star,
} from "lucide-react";
import { spaContentData } from "@/data";

const MissionVisionSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const content = spaContentData.missionVision.sectionPage;

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.75,
        ease: "easeOut" as const,
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#FFFAF6] py-8 sm:py-12 lg:py-12 px-5 sm:px-8 lg:px-10 w-full">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#E8C5C5]/25 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#C5A16D]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[1600px]">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-8 max-w-2xl text-center md:mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C5C5]/60 bg-white px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C98F98] shadow-sm"
          >
            <Sparkles size={14} className="text-[#C5A16D]" />
            {content.eyebrow}
          </motion.div>

          <h2 className="font-serif text-4xl font-medium leading-tight text-[#79545B] sm:text-5xl md:text-6xl">
            {content.titleFirst}{" "}
            <span className="italic text-[#ff3f5d]">{content.titleHighlight}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#A79589] sm:text-base">
            {content.description}
          </p>
        </motion.div>

        {/* Mission & Vision Cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-9"
        >

          <motion.div
            variants={fadeUp}
            whileHover={shouldReduceMotion ? undefined : { y: -8 }}
            transition={{ duration: 0.35 }}
            className="group relative overflow-hidden rounded-[30px] border border-[#E8C5C5]/50 bg-white p-7 shadow-[0_15px_50px_rgba(121,84,91,0.06)] transition-shadow duration-500 hover:shadow-[0_25px_65px_rgba(121,84,91,0.12)] sm:p-10 md:p-12"
          >

            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#E8C5C5]/40 transition-transform duration-700 group-hover:scale-110" />
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#C5A16D]/30" />

            <div className="relative z-10">

              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#ff3f5d] group-hover:text-white">
                  <Target size={29} strokeWidth={1.5} />
                </div>

                <span className="font-serif text-6xl font-light text-[#E8C5C5]/60">
                  {content.missionNumber}
                </span>
              </div>

              <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C5A16D]">
                {content.missionEyebrow}
              </span>

              <h3 className="font-serif text-3xl font-medium text-[#79545B] sm:text-4xl">
                {content.missionTitle}
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#A79589] sm:text-base">
                {content.missionDescription}
              </p>

              <div className="mt-7 space-y-4">
                {content.missionPoints.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F8EFE8] text-[#ff3f5d]">
                      <Heart size={11} />
                    </div>
                    <p className="text-sm leading-6 text-[#79545B]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex items-center gap-3 border-t border-[#F8EFE8] pt-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8EFE8] text-[#C5A16D]">
                  <Leaf size={19} />
                </span>
                <span className="text-xs font-medium tracking-wide text-[#C98F98]">
                  {content.missionFooter}
                </span>
              </div>
            </div>
          </motion.div>


          <motion.div
            variants={fadeUp}
            whileHover={shouldReduceMotion ? undefined : { y: -8 }}
            transition={{ duration: 0.35 }}
            className="group relative overflow-hidden rounded-[30px] border border-[#E8C5C5]/50 bg-[#F8EFE8] p-7 shadow-[0_15px_50px_rgba(121,84,91,0.06)] transition-shadow duration-500 hover:shadow-[0_25px_65px_rgba(121,84,91,0.12)] sm:p-10 md:p-12"
          >
            
            <div className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-[#C5A16D]/30 transition-transform duration-700 group-hover:scale-110" />
            <div className="pointer-events-none absolute -bottom-10 -right-8 h-44 w-44 rounded-full border border-[#C98F98]/30" />

            <div className="relative z-10">
            
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#C5A16D] transition-all duration-500 group-hover:-rotate-6 group-hover:bg-[#C5A16D] group-hover:text-white">
                  <Eye size={29} strokeWidth={1.5} />
                </div>

                <span className="font-serif text-6xl font-light text-[#E8C5C5]/80">
                  {content.visionNumber}
                </span>
              </div>

              <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C5A16D]">
                {content.visionEyebrow}
              </span>

              <h3 className="font-serif text-3xl font-medium text-[#79545B] sm:text-4xl">
                {content.visionTitle}
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#A79589] sm:text-base">
                {content.visionDescription}
              </p>

              <div className="mt-7 space-y-4">
                {content.visionPoints.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#C5A16D]">
                      <Star size={11} />
                    </div>
                    <p className="text-sm leading-6 text-[#79545B]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex items-center gap-3 border-t border-[#E8C5C5]/60 pt-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#C5A16D]">
                  <Sparkles size={19} />
                </span>
                <span className="text-xs font-medium tracking-wide text-[#C98F98]">
                  {content.visionFooter}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

      
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="group relative mt-10 h-[260px] overflow-hidden rounded-[28px] sm:h-[320px] md:mt-14 md:h-[360px]"
        >
          <Image
            src={content.image}
            alt={content.imageAlt}
            fill
            priority={false}
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#79545B]/85 via-[#79545B]/50 to-transparent" />

          <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center px-7 sm:px-12 md:px-16">
            <div className="mb-4 flex items-center gap-2 text-[#E8C5C5]">
              <Sparkles size={17} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
                {content.promiseEyebrow}
              </span>
            </div>

            <h3 className="font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
              {content.promiseTitleFirst}
              <span className="block italic text-[#E8C5C5]">
                {content.promiseTitleHighlight}
              </span>
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
              {content.promiseDescription}
            </p>

            <div className="mt-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white">
              <span>{content.promiseLinkLabel}</span>
              <ArrowUpRight size={17} />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default MissionVisionSection;
