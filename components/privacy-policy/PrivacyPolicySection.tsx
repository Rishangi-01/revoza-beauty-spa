
"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Cookie,
  Database,
  Mail,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { spaContentData } from "@/data";

const legalContent = spaContentData.legalPages.privacy;
const policySections = legalContent.sections;
const sectionIcons: Record<string, LucideIcon> = {
  UserRound,
  Database,
  LockKeyhole,
  Cookie,
  ShieldCheck,
  FileText,
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function PrivacyPolicySection() {
  return (
    <section className="relative overflow-hidden bg-[#FFFAF6] px-5 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-12 w-full">
      {/* Soft background decoration */}
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-[#E8C5C5]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#C5A16D]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[5xl]">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mb-12 text-center sm:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-white/80 px-4 py-2">
            <ShieldCheck size={15} className="text-[#ff3f5d]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#79545B]">
              {legalContent.eyebrow}
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-tight text-[#79545B] sm:text-5xl lg:text-6xl">
            {legalContent.titleFirst}{" "}
            <span className="italic text-[#ff3f5d]">{legalContent.titleHighlight}</span>
          </h1>

          <div className="mx-auto my-6 h-[2px] w-16 rounded-full bg-[#C5A16D]" />

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[#A79589] sm:text-base">
            {legalContent.description}
          </p>
        </motion.div>

        {/* Intro */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-8 rounded-2xl border border-[#E8C5C5]/70 bg-white p-6 shadow-[0_12px_40px_rgba(121,84,91,0.05)] sm:p-8"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d]">
              <LockKeyhole size={20} />
            </div>
            <h2 className="font-serif text-xl font-semibold text-[#79545B] sm:text-2xl">
              {legalContent.introTitle}
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#A79589] sm:text-base">
            {legalContent.introDescription}
          </p>
        </motion.div>

        {/* Policy content */}
        <div className="space-y-4">
          {policySections.map((item, index) => {
            const Icon = sectionIcons[item.icon];

            return (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className="group rounded-2xl border border-[#E8C5C5]/60 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C98F98] hover:shadow-[0_15px_35px_rgba(121,84,91,0.08)] sm:p-7"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="pt-1 font-serif text-lg text-[#C5A16D]">
                    {item.number}
                  </span>

                  <div className="flex-1">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d] transition-colors duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                        <Icon size={19} strokeWidth={1.7} />
                      </div>

                      <h3 className="font-serif text-lg font-semibold text-[#79545B] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-7 text-[#A79589] sm:text-base">
                      {item.content}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
