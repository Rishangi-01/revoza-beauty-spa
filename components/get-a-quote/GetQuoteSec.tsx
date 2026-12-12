
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Send,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function GetQuoteSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-hidden bg-[#FFFAF6] px-5 py-20 sm:px-8 lg:py-28">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#E8C5C5]/25 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#C5A16D]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Left Content */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C98F98]/30 bg-white/70 px-4 py-2">
              <Sparkles size={15} className="text-[#ff3f5d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#79545B]">
                Let's Create Something Beautiful
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-[1.15] text-[#79545B] sm:text-5xl lg:text-6xl">
              Get a Quote
              <span className="mt-2 block italic text-[#ff3f5d]">
                For Your Wellness Journey.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#A79589] sm:text-base">
              Your journey to relaxation and rejuvenation starts here.
              Tell us what you are looking for, and let us create a
              personalized experience just for you.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EFE8] text-[#ff3f5d]">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#79545B]">
                  Personalized Wellness Experience
                </p>
                <p className="mt-1 text-xs text-[#A79589]">
                  Designed around your needs and preferences.
                </p>
              </div>
            </div>

            <div className="mt-8 h-px max-w-sm bg-[#E8C5C5]/70" />

            <p className="mt-6 font-serif text-xl italic text-[#C98F98]">
              Your time. Your wellness. Your experience.
            </p>
          </motion.div>

          {/* Quote Form */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-[#E8C5C5]/50" />

            <div className="relative rounded-[1.7rem] border border-white bg-white p-6 shadow-[0_20px_70px_rgba(121,84,91,0.09)] sm:p-10">
              <div className="mb-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C5A16D]">
                  Start Your Experience
                </p>
                <h3 className="mt-3 font-serif text-3xl text-[#79545B]">
                  Request a Quote
                </h3>
                <p className="mt-2 text-sm text-[#A79589]">
                  Fill in your details and we'll get back to you.
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[300px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 size={48} className="text-[#ff3f5d]" />
                  <h4 className="mt-5 font-serif text-2xl text-[#79545B]">
                    Thank You!
                  </h4>
                  <p className="mt-3 text-sm text-[#A79589]">
                    Your request has been submitted successfully.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-semibold text-[#ff3f5d] underline underline-offset-4"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#79545B]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#E8C5C5]/60 bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#79545B] outline-none transition-all placeholder:text-[#A79589]/70 focus:border-[#ff3f5d] focus:bg-white focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#79545B]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#E8C5C5]/60 bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#79545B] outline-none transition-all placeholder:text-[#A79589]/70 focus:border-[#ff3f5d] focus:bg-white focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#79545B]">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 00000 00000"
                        className="w-full rounded-xl border border-[#E8C5C5]/60 bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#79545B] outline-none transition-all placeholder:text-[#A79589]/70 focus:border-[#ff3f5d] focus:bg-white focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#79545B]">
                        Select Service *
                      </label>
                      <select
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-[#E8C5C5]/60 bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#79545B] outline-none transition-all focus:border-[#ff3f5d] focus:bg-white focus:ring-4 focus:ring-[#ff3f5d]/10"
                      >
                        <option value="" disabled>
                          Choose a service
                        </option>
                        <option>Holistic Facial</option>
                        <option>Body Massage</option>
                        <option>Skin Treatment</option>
                        <option>Body Wellness</option>
                        <option>Other Services</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#79545B]">
                      Your Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us a little about what you need..."
                      className="w-full resize-none rounded-xl border border-[#E8C5C5]/60 bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#79545B] outline-none transition-all placeholder:text-[#A79589]/70 focus:border-[#ff3f5d] focus:bg-white focus:ring-4 focus:ring-[#ff3f5d]/10"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#ff3f5d] px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#ff3f5d]/20 transition-all duration-300 hover:bg-[#79545B]"
                  >
                    Send Your Request
                    <Send
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
