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

export default function WhyChooseUsSec() {
  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden bg-[#FFF] text-[#79545B] w-full"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-[#E8C5C5]/40 blur-[130px]" />

      <div className="pointer-events-none absolute top-[40%] -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#F8EFE8] blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#C98F98]/10 blur-[130px]" />

      {/* DECORATIVE BOTANICAL IMAGE */}

      <div className="pointer-events-none absolute right-0 top-[0%] -z-10 hidden h-[400px] w-[250px] opacity-[0.12] lg:block">
        <Image
          src="/images/top-right.png"
          alt=""
          fill
          sizes="250px"
          className="object-contain object-right"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="border-t border-[#E8C5C5]/60 py-12 sm:py-16 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* IMAGE COLLAGE */}

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-[430px] overflow-hidden rounded-[28px] bg-[#F8EFE8] sm:h-[510px]">
                <Image
                  src="/images/about-treatment.jpg"
                  alt="Relaxing botanical spa treatment"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#493239]/45 to-transparent" />
              </div>

              {/* SECOND FLOATING IMAGE */}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute -bottom-10 -right-2 h-44 w-40 overflow-hidden rounded-[22px] border-[6px] border-[#FFFAF6] shadow-xl sm:-right-8 sm:h-56 sm:w-52"
              >
                <Image
                  src="/images/about-relax.jpg"
                  alt="Botanical spa oils and flowers"
                  fill
                  sizes="210px"
                  className="object-cover"
                />
              </motion.div>

              {/* FLOATING LOTUS */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -left-5 top-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#C98F98]/40 bg-[#FFFAF6]/90 text-[#C98F98] shadow-lg sm:-left-9 sm:h-24 sm:w-24"
              >
                <GiLotus size={43} />
              </motion.div>
            </motion.div>

            {/* CONTENT */}

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="pt-8 lg:pt-0"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-white px-4 py-2">
                <Heart size={14} className="text-[#ff3f5d]" />

                <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#79545B]">
                  Our Wellness Philosophy
                </span>
              </div>

              <h2 className="text-3xl font-semibold leading-tight text-[#79545B] sm:text-4xl lg:text-[46px]">
                Because you deserve
                <span className="font-serif font-normal italic text-[#ff3f5d]">
                  {" "}
                  more than a treatment.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#A79589] sm:text-base">
                We believe a spa experience should be more than simply taking
                time out. It should be an opportunity to reconnect with
                yourself, enjoy meaningful care and appreciate the little
                moments of calm.
              </p>

              <p className="mt-4 text-sm leading-8 text-[#A79589]">
                That is why every aspect of Revoza is thoughtfully considered,
                from the atmosphere and products we choose to the personalized
                attention you receive throughout your visit.
              </p>

              {/* PHILOSOPHY POINTS */}

              <div className="mt-9 space-y-5">
                {[
                  {
                    icon: Droplets,
                    title: "Nature-inspired treatments",
                    desc: "Thoughtful botanical rituals and nourishing care.",
                  },
                  {
                    icon: HandHeart,
                    title: "Care that feels personal",
                    desc: "Every guest deserves individual attention.",
                  },
                  {
                    icon: Gem,
                    title: "A premium experience",
                    desc: "Beautiful spaces and carefully selected details.",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.12,
                      }}
                      className="group flex items-center gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#ff3f5d] group-hover:text-white">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-[#79545B]">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-xs leading-6 text-[#A79589]">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
