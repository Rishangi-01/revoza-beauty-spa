
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Heart,
  Flower2,
  Leaf,
  Sun,
  MoveUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { spaContentData } from "@/data";

const wellnessContent = spaContentData.wellness.section;
const wellnessItems = wellnessContent.items;
const wellnessIcons: Record<string, LucideIcon> = {
  Flower2,
  Sparkles,
  Heart,
  Sun,
};

const WellnessSection = () => {
  const shouldReduceMotion = useReducedMotion();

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
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#FFFAF6] py-8 sm:py-12 lg:py-12 px-5 sm:px-8 lg:px-10">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#E8C5C5]/25 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#C5A16D]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[1600px]">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C5C5]/70 bg-white/80 px-5 py-2">
            <Sparkles size={14} className="text-[#ff3f5d]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C98F98]">
              {wellnessContent.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium leading-tight text-[#79545B] sm:text-4xl md:text-4xl">
            {wellnessContent.titleFirst}
            <span className="mt-1 block italic text-[#ff3f5d]">
              {wellnessContent.titleHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#A79589] sm:text-base">
            {wellnessContent.description}
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-[#E8C5C5]" />
            <Flower2 size={17} className="text-[#C5A16D]" />
            <span className="h-px w-12 bg-[#E8C5C5]" />
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.9 }}
            className="relative mx-auto w-full max-w-[550px]"
          >
            {/* Main Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[28px] border-[7px] border-white shadow-[0_25px_70px_rgba(121,84,91,0.13)]">
              <Image
                src={wellnessContent.mainImage}
                alt={wellnessContent.mainImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#79545B]/30 via-transparent to-transparent" />
            </div>

            {/* Floating Image */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -12, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -right-2 z-10 h-36 w-32 overflow-hidden rounded-2xl border-[5px] border-white shadow-xl sm:-right-8 sm:h-48 sm:w-40"
            >
              <Image
                src={wellnessContent.floatingImage}
                alt={wellnessContent.floatingImageAlt}
                fill
                sizes="160px"
                className="object-cover"
              />
            </motion.div>

            {/* Floating Experience Badge */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: [0, 5, 0, -5, 0] }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-3 top-12 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFAF6] text-center shadow-lg sm:-left-9 sm:h-28 sm:w-28"
            >
              <Flower2 size={22} className="mb-1 text-[#C5A16D]" />
              <span className="font-serif text-sm italic text-[#79545B]">
                {wellnessContent.badgeFirst}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C98F98]">
                {wellnessContent.badgeSecond}
              </span>
            </motion.div>

            {/* Decorative Icon */}
            <div className="absolute -right-1 top-12 text-[#C5A16D] sm:-right-7">
              <Sparkles size={30} strokeWidth={1.2} />
            </div>
          </motion.div>

          {/* Right Content */}
          <div className="pt-5 lg:pt-0">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
            >

              <motion.h3
                variants={fadeUp}
                className="max-w-xl font-serif text-3xl font-medium leading-snug text-[#79545B] sm:text-3xl md:text-[32px]"
              >
                {wellnessContent.contentTitleFirst}
                <span className="block italic text-[#C98F98]">
                  {wellnessContent.contentTitleSecond}
                </span>
                
              </motion.h3>

              <motion.p
                variants={fadeUp}
                className="mt-3 max-w-xl text-sm leading-8 text-[#A79589] sm:text-base"
              >
                {wellnessContent.contentDescription}
              </motion.p>

              {/* Wellness Features */}
              <div className="mt-3 space-y-1">
                {wellnessItems.map((item, index) => {
                  const Icon = wellnessIcons[item.icon];

                  return (
                    <motion.div
                      key={index}
                      variants={fadeUp}
                      className="group flex gap-4 border-b border-[#E8C5C5]/50 py-3 transition-all duration-300 hover:translate-x-2"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F8EFE8] text-[#C98F98] transition-all duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                        <Icon size={21} strokeWidth={1.6} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-semibold tracking-widest text-[#C5A16D]">
                            {item.number}
                          </span>
                          <h4 className="font-serif text-lg font-medium text-[#79545B] transition-colors group-hover:text-[#ff3f5d]">
                            {item.title}
                          </h4>
                        </div>

                        <p className="text-sm leading-7 text-[#A79589]">
                          {item.description}
                        </p>
                      </div>

                      <MoveUpRight
                        size={18}
                        className="mt-1 shrink-0 text-[#C5A16D] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                      />
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA */}
              <motion.div variants={fadeUp} className="mt-9">
                <a
                  href={wellnessContent.buttonHref}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#ff3f5d] px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(255,63,93,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#79545B] hover:shadow-[0_14px_30px_rgba(121,84,91,0.2)]"
                >
                  {wellnessContent.buttonLabel}
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WellnessSection;
