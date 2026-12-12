
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Award,
  Sparkles,
  Heart,
  Flower2,
  CheckCircle2,
  Clock,
  Star,
  Quote,
} from "lucide-react";

import { GiLotus } from "react-icons/gi";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa6"

const teamMember = {
  name: "Aarohi Deshmukh",
  role: "Lead Holistic Esthetician",
  experience: "12+ Years of Experience",
  certification: "CIDESCO Certified",
  location: "Revoza Wellness Studio",
  image: "/images/olivia-bennett.webp",

  description:
    "With over 12 years of experience in holistic skincare and wellness, Aarohi believes that true beauty begins with balance, care and connection. Her approach combines professional skincare expertise with calming botanical rituals to create personalized experiences for every guest.",

  secondDescription:
    "Passionate about natural skin renewal and mindful wellness, she specializes in botanical sculpting, lymphatic facial techniques and restorative treatments. Her attention to detail and warm approach help every guest feel comfortable, confident and cared for.",

  specialties: [
    "Botanical Sculpting",
    "Lymphatic Facial Therapy",
    "Organic Skin Renewal",
    "Holistic Wellness Rituals",
  ],

  achievements: [
    "CIDESCO Certified Esthetician",
    "Advanced Holistic Skincare Training",
    "Specialist in Botanical Facial Rituals",
  ],
};

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function TeamDetailsSection() {
  return (
    <section
      id="team-details"
      className="relative isolate overflow-hidden bg-[#FFFAF6] py-20 text-[#79545B] sm:py-24 lg:py-28 w-full"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#E8C5C5]/35 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#F8EFE8] blur-[120px]" />

      {/* DECORATIVE FLOWER IMAGE */}

      <div
        className="pointer-events-none absolute right-0 top-10 -z-10 hidden h-[400px] w-[250px] bg-contain bg-right-top bg-no-repeat opacity-[0.13] lg:block"
        style={{
          backgroundImage: "url('/images/flower-decoration.png')",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* MAIN TWO COLUMN LAYOUT */}

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">

          {/* ==================================
              LEFT SIDE - TEAM MEMBER IMAGE
          ================================== */}

          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[510px] lg:col-span-5"
          >
            {/* OUTER DECORATIVE BORDER */}

            <div className="absolute -inset-3 rotate-2 rounded-[35px] border border-[#E8C5C5]" />

            <div className="absolute -inset-1 -rotate-2 rounded-[32px] border border-[#C98F98]/40" />

            {/* MAIN IMAGE */}

            <div className="group relative h-[480px] overflow-hidden rounded-[28px] bg-[#F8EFE8] sm:h-[590px]">

              <Image
                src={teamMember.image}
                alt={teamMember.name}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
            </div>

            {/* FLOATING EXPERIENCE BADGE */}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-3 top-10 flex items-center gap-3 rounded-2xl border border-white bg-[#FFFAF6]/95 p-4 shadow-xl backdrop-blur-md sm:-left-12 sm:p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d]">
                <Award size={25} />
              </div>

              <div>
                <p className="text-xl font-bold text-[#79545B]">
                  12+
                </p>

                <p className="text-[10px] font-medium text-[#A79589]">
                  Years Experience
                </p>
              </div>
            </motion.div>

            {/* FLOATING CERTIFICATION BADGE */}

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -right-2 flex items-center gap-3 rounded-2xl border border-[#E8C5C5]/70 bg-white p-4 shadow-xl sm:-right-9 sm:p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EFE8] text-[#C5A16D]">
                <Sparkles size={23} />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#79545B]">
                  Certified Expert
                </p>

                <p className="mt-1 text-[10px] text-[#A79589]">
                  Professional Wellness Care
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ==================================
              RIGHT SIDE - TEAM MEMBER CONTENT
          ================================== */}

          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="lg:col-span-7"
          >

            {/* NAME & DESIGNATION */}

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#79545B] sm:text-5xl lg:text-[47px]">

              <span className="block font-serif font-normal text-[#ff3f5d]">
                {teamMember.name}
              </span>
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#F8EFE8] px-4 py-2 text-xs font-semibold text-[#C98F98]">
                {teamMember.role}
              </span>

              <span className="flex items-center gap-1.5 text-xs font-medium text-[#A79589]">
                <Clock size={14} className="text-[#C5A16D]" />
                {teamMember.experience}
              </span>
            </div>

            {/* DECORATIVE DIVIDER */}

            <div className="my-8 flex items-center gap-3">
              <div className="h-[2px] w-12 rounded-full bg-[#ff3f5d]" />

              <div className="h-1.5 w-1.5 rounded-full bg-[#C5A16D]" />

              <div className="h-px flex-1 bg-[#E8C5C5]" />
            </div>

            {/* BIOGRAPHY */}

            <div className="space-y-5">
              <p className="text-sm leading-[2] text-[#A79589] sm:text-[15px]">
                {teamMember.description}
              </p>

              <p className="text-sm leading-[2] text-[#A79589] sm:text-[15px]">
                {teamMember.secondDescription}
              </p>
            </div>

            {/* SPECIALTIES */}

            <div className="mt-9">
              <h3 className="mb-5 flex items-center gap-2 text-base font-semibold text-[#79545B]">
                <Sparkles size={17} className="text-[#ff3f5d]" />
                Areas of Expertise
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {teamMember.specialties.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    whileHover={{ x: 5 }}
                    className="group flex items-center gap-3 rounded-xl border border-[#E8C5C5]/60 bg-white px-4 py-3.5 transition-all duration-300 hover:border-[#C98F98] hover:shadow-md"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <CheckCircle2 size={16} />
                    </span>

                    <span className="text-xs font-medium text-[#79545B]">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* BOTTOM DETAILS */}

            <div className="mt-9 flex flex-col gap-6 border-t border-[#E8C5C5] pt-7 sm:flex-row sm:items-center sm:justify-between">

              {/* CTA */}

              <motion.a
                href="/contact-us"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#ff3f5d] py-2 pl-2 pr-6 text-sm font-semibold text-white shadow-lg shadow-[#ff3f5d]/15 transition-all duration-300 hover:bg-[#79545B]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#ff3f5d] transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={19} />
                </span>

                Book a Consultation
              </motion.a>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
