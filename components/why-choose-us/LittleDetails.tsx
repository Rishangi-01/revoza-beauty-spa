"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Sparkles,
  Leaf,
  Award,
  HeartHandshake,
  ShieldCheck,
  Clock,
  Flower2,
  Heart,
  CheckCircle2,
  Star,
  Droplets,
  HandHeart,
  Gem,
} from "lucide-react";

import { GiLotus, GiCandleLight } from "react-icons/gi";

const FEATURES = [
  {
    id: "01",
    title: "Certified Holistic Therapists",
    description:
      "Our experienced wellness specialists bring professional expertise, thoughtful attention and personalized care to every treatment.",
    icon: Award,
    tag: "Expert Care",
  },
  {
    id: "02",
    title: "100% Organic Botanical Oils",
    description:
      "Experience the goodness of carefully selected botanical ingredients and nourishing oils that make every ritual feel special.",
    icon: Leaf,
    tag: "Pure Ingredients",
  },
  {
    id: "03",
    title: "Bespoke Wellness Rituals",
    description:
      "Every experience is thoughtfully personalized around your comfort, preferences and individual wellness goals.",
    icon: HeartHandshake,
    tag: "Personalized Care",
  },
  {
    id: "04",
    title: "Private Tranquil Suites",
    description:
      "Enjoy peaceful, beautifully designed treatment spaces where soft lighting and calming details create a relaxing atmosphere.",
    icon: ShieldCheck,
    tag: "Complete Privacy",
  },
  {
    id: "05",
    title: "Thoughtful Attention to Detail",
    description:
      "From your welcome experience to the finishing touches, every little detail is designed to make you feel cared for.",
    icon: Sparkles,
    tag: "Special Experience",
  },
  {
    id: "06",
    title: "A Holistic Approach to Wellness",
    description:
      "We bring together relaxing therapies and mindful rituals to create a more balanced and refreshing spa experience.",
    icon: Flower2,
    tag: "Mind & Body",
  },
];

const BENEFITS = [
  "Personalized treatment recommendations",
  "Premium botanical wellness products",
  "Experienced and caring specialists",
  "Peaceful and hygienic surroundings",
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut" as const,
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardAnimation = {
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

export default function LittleDetails() {
  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden bg-[#FFF] text-[#79545B] w-full"
    >

      <div className="pointer-events-none absolute left-0 bottom-[0%] -z-10 hidden h-[400px] w-[250px] opacity-[0.12] lg:block">
        <Image
          src="/images/top-right.png"
          alt=""
          fill
          sizes="250px"
          className="object-contain object-right"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        <div
          id="why-features"
          className="relative border-t border-[#E8C5C5]/60 py-20 sm:py-24 lg:py-28"
        >
          {/* SECTION HEADING */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-white px-5 py-2.5 shadow-sm">
              <Sparkles size={14} className="text-[#ff3f5d]" />

              <span className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#79545B]">
                Why Revoza
              </span>
            </div>

            <h2 className="text-3xl font-semibold leading-tight text-[#79545B] sm:text-4xl lg:text-5xl">
              Little details.
              <span className="font-serif font-normal italic text-[#ff3f5d]">
                {" "}
                Exceptional care.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#A79589] sm:text-base">
              Discover the thoughtful touches and meaningful details that make
              every Revoza experience special.
            </p>
          </motion.div>

          {/* FEATURES GRID */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {FEATURES.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.id}
                  variants={cardAnimation}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-[26px] border border-[#E8C5C5]/50 bg-white p-7 shadow-[0_8px_30px_rgba(121,84,91,0.035)] transition-all duration-500 hover:border-[#C98F98] hover:shadow-[0_20px_50px_rgba(121,84,91,0.10)] sm:p-8"
                >
                  {/* HOVER BACKGROUND */}

                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#F8EFE8] transition-transform duration-700 group-hover:scale-[2.5]" />

                  <div className="relative z-10">
                    {/* TOP ROW */}

                    <div className="mb-8 flex items-center justify-between">
                      <span className="font-serif text-3xl italic text-[#E8C5C5] transition-colors duration-500 group-hover:text-[#ff3f5d]">
                        {feature.id}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E8C5C5]/70 bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-[#ff3f5d] group-hover:bg-[#ff3f5d] group-hover:text-white">
                        <Icon size={25} strokeWidth={1.6} />
                      </div>
                    </div>

                    {/* TAG */}

                    <span className="inline-flex rounded-full bg-[#F8EFE8] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#C98F98] transition-colors duration-500 group-hover:bg-[#ff3f5d]/10 group-hover:text-[#ff3f5d]">
                      {feature.tag}
                    </span>

                    {/* TITLE */}

                    <h3 className="mt-4 text-xl font-semibold leading-snug text-[#79545B] transition-colors duration-500 group-hover:text-[#ff3f5d]">
                      {feature.title}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="mt-4 text-[13px] leading-7 text-[#A79589]">
                      {feature.description}
                    </p>
                  </div>

                  {/* BOTTOM ACCENT */}

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#ff3f5d] to-[#C5A16D] transition-all duration-700 group-hover:w-full" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
