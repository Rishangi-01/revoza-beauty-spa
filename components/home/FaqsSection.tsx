"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Sparkles, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PiFlowerLotusDuotone } from "react-icons/pi";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    id: "first-visit",
    category: "Experience",
    question: "What should I expect during my first spa visit?",
    answer:
      "During your first visit, our team will welcome you with a warm herbal infusion and guide you through our private sanctuary facilities. A dedicated therapist will briefly discuss your wellness goals and tailor treatments that suit your exact preferences.",
  },
  {
    id: "advance-booking",
    category: "Reservations",
    question: "Do I need to book an appointment in advance?",
    answer:
      "We strongly recommend reserving your sanctuary session at least 48 hours in advance—especially for weekend rituals and couples' suites—to ensure your preferred therapist and treatment time are exclusively held for you.",
  },
  {
    id: "what-to-wear",
    category: "Preparation",
    question: "What should I wear during a spa treatment?",
    answer:
      "Come in whatever feels most effortless. Upon arrival, you will be provided with a plush organic cotton robe, cushioned slippers, and disposable undergarments. Throughout every treatment, your therapist uses expert draping techniques for complete comfort and privacy.",
  },
  {
    id: "arrival-time",
    category: "Timing",
    question: "How early should I arrive for my appointment?",
    answer:
      "Please arrive 20 to 30 minutes prior to your scheduled treatment. This allows unhurried time to unwind in our aromatherapy relaxation lounge, enjoy the steam suite, and transition calmly before your session begins.",
  },
  {
    id: "natural-products",
    category: "Formulations",
    question: "Are your spa products natural and safe for the skin?",
    answer:
      "Yes. Every elixir, botanical oil, and clay mask is 100% cruelty-free, dermatologically tested, and crafted from cold-pressed organic botanicals—free from parabens, synthetic fragrances, and harsh sulfates, making them gentle even for sensitive skin.",
  },
];

// Custom smooth luxury easing curve
const luxuryEase = [0.22, 1, 0.36, 1] as const;

export default function FaqsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12 text-[#79545B] w-full"
    >
      {/* Ambient Floating Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.55, 0.35],
          x: [0, 25, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#E8C5C5]/40 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.25, 0.45, 0.25],
          x: [0, -30, 0],
          y: [0, 25, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-[#ff3f5d]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT COLUMN: Editorial Header & Parallax Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: luxuryEase }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E8C5C5] bg-[#FFFFFF] px-4 py-1.5 shadow-[0_4px_20px_-6px_rgba(121,84,91,0.12)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff3f5d] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff3f5d]" />
              </span>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#79545B]">
                Frequently Asked Questions
              </span>
            </motion.div>

            {/* Staggered Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.1, ease: luxuryEase }}
              className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#79545B] sm:text-4xl"
            >
              Everything you need to know{" "}
              <span className="relative inline-block italic font-normal text-[#ff3f5d]">
                before experience
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.45, ease: luxuryEase }}
                  className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#ff3f5d] via-[#C5A16D] to-transparent"
                />
              </span>
            </motion.h2>

            {/* Image Card with Shimmer Border & Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.25, ease: luxuryEase }}
              className="group relative mt-8"
            >
              {/* Soft Decorative Offset Frame */}
              <div className="absolute -inset-2 rounded-[26px] border border-[#E8C5C5]/70 bg-gradient-to-br from-[#F8EFE8] to-[#E8C5C5]/30 transition-transform duration-500 group-hover:scale-[1.015]" />

              <div className="relative overflow-hidden rounded-[22px] bg-[#F8EFE8] shadow-[0_20px_50px_-15px_rgba(121,84,91,0.25)]">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: luxuryEase }}
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=85"
                  alt="Relaxing spa head massage with warm candlelight"
                  className="h-[290px] w-full object-cover sm:h-[330px]"
                />
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive Animated Accordion */}
          <div className="lg:col-span-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
              className="space-y-4"
            >
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <motion.div
                    key={faq.id}
                    variants={{
                      hidden: { opacity: 0, y: 22 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.65, ease: luxuryEase },
                      },
                    }}
                    layout
                    transition={{ layout: { duration: 0.4, ease: luxuryEase } }}
                    className={`group relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                      isOpen
                        ? "border-[#ff3f5d] bg-[#FFFFFF] shadow-[0_18px_40px_-15px_rgba(121,84,91,0.16)]"
                        : "border-[#E8C5C5]/70 bg-[#F8EFE8]/85 hover:border-[#ff3f5d]/80 hover:bg-[#FFFFFF]"
                    }`}
                  >
                    {/* Active Left Accent Indicator Bar */}
                    <motion.div
                      initial={false}
                      animate={{
                        scaleY: isOpen ? 1 : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.35, ease: luxuryEase }}
                      className="absolute top-0 bottom-0 left-0 w-1.5 origin-top bg-gradient-to-b from-[#ff3f5d] via-[#ff3f5d] to-[#C5A16D]"
                    />

                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-3 text-left sm:px-7 sm:py-3 focus:outline-none"
                    >
                      <div className="flex flex-col gap-1.5 pr-2">
                        <h3
                          className={`text-base font-semibold transition-colors duration-300 sm:text-lg ${
                            isOpen
                              ? "text-[#79545B]"
                              : "text-[#79545B]/90 group-hover:text-[#79545B]"
                          }`}
                        >
                          {faq.question}
                        </h3>
                      </div>

                      {/* Rotating Plus -> Close Button */}
                      <motion.span
                        animate={{
                          rotate: isOpen ? 45 : 0,
                          backgroundColor: isOpen ? "#ff3f5d" : "#FFFFFF",
                          borderColor: isOpen ? "#ff3f5d" : "#E8C5C5",
                          color: isOpen ? "#FFFFFF" : "#79545B",
                        }}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.35, ease: luxuryEase }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-xs"
                      >
                        <Plus className="h-4 w-4 stroke-[2.4]" />
                      </motion.span>
                    </button>

                    {/* Smooth Expand/Collapse Answer Body */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: {
                              height: { duration: 0.42, ease: luxuryEase },
                              opacity: { duration: 0.3, delay: 0.1 },
                            },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: { duration: 0.32, ease: luxuryEase },
                              opacity: { duration: 0.2 },
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                            <div className="mb-4 h-px w-full bg-gradient-to-r from-[#E8C5C5] via-[#F8EFE8] to-transparent" />
                            <motion.p
                              initial={{ y: -6 }}
                              animate={{ y: 0 }}
                              transition={{ duration: 0.35, ease: luxuryEase }}
                              className="text-[15px] leading-relaxed text-[#A79589]"
                            >
                              {faq.answer}
                            </motion.p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}