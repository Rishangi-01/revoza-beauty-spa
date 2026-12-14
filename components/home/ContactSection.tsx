
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Send,
  Heart,
  Flower2,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa6";
import { spaContentData } from "@/data";

const contactContent = spaContentData.contact;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [minimumDate, setMinimumDate] = useState("");

  const setTodayAsMinimumDate = () => {
    setMinimumDate(new Date().toISOString().split("T")[0]);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect this handler to your backend/API.
    setSubmitted(true);
  };

  return (
    <section
      id="contact-us"
      className="relative isolate overflow-hidden bg-[#FFFAF6] py-8 sm:py-12 lg:py-12 w-full"
    >
      {/* BACKGROUND IMAGE */}

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            `url('${contactContent.backgroundImage}')`,
        }}
      />
      {/* DECORATIVE BACKGROUND */}

      <div className="absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#ff3f5d]/15 blur-[130px]" />

      <div className="absolute -bottom-40 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#C98F98]/20 blur-[130px]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* MAIN GRID */}

        <div className="grid items-stretch gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

          {/* LEFT CONTACT INFORMATION */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9 }}
            className="flex flex-col justify-between"
          >

          </motion.div>

          {/* RIGHT CONTACT FORM */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >

            {/* Decorative Border */}

            <div className="absolute -inset-2 rounded-[32px] border border-white/20" />

            <div className="relative rounded-[28px] border border-white/60 bg-[#FFFAF6]/95 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-9 lg:p-10">

              {/* FORM HEADING */}

              <div className="mb-8">

                <h3 className="mt-3 text-3xl font-semibold text-[#ff3f5d] sm:text-4xl">
                  {contactContent.formTitle}
                </h3>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[400px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E8C5C5]/40 text-[#ff3f5d]">
                    <CheckCircle2 size={42} />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-[#79545B]">
                    {contactContent.successTitle}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#A79589]">
                    {contactContent.successDescription}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 rounded-full bg-[#79545B] px-7 py-3 text-sm text-white transition hover:bg-[#ff3f5d]"
                  >
                    {contactContent.sendAnotherLabel}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>

                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* NAME */}

                    <div className="group">
                      <label
                        htmlFor="contact-name"
                        className="mb-2.5 block text-xs font-semibold text-[#79545B]"
                      >
                        {contactContent.nameLabel}
                      </label>

                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder={contactContent.namePlaceholder}
                        className="w-full rounded-xl border border-[#E8C5C5] bg-white px-4 py-3 text-sm text-[#79545B] outline-none transition-all duration-300 placeholder:text-[#A79589]/70 hover:border-[#C98F98] focus:border-[#ff3f5d] focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>

                    {/* PHONE */}

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-2.5 block text-xs font-semibold text-[#79545B]"
                      >
                        {contactContent.phoneLabel}
                      </label>

                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder={contactContent.phonePlaceholder}
                        className="w-full rounded-xl border border-[#E8C5C5] bg-white px-4 py-3 text-sm text-[#79545B] outline-none transition-all duration-300 placeholder:text-[#A79589]/70 hover:border-[#C98F98] focus:border-[#ff3f5d] focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>

                    {/* EMAIL */}

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2.5 block text-xs font-semibold text-[#79545B]"
                      >
                        {contactContent.emailLabel}
                      </label>

                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder={contactContent.emailPlaceholder}
                        className="w-full rounded-xl border border-[#E8C5C5] bg-white px-4 py-3 text-sm text-[#79545B] outline-none transition-all duration-300 placeholder:text-[#A79589]/70 hover:border-[#C98F98] focus:border-[#ff3f5d] focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>

                    {/* SERVICE */}

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-2.5 block text-xs font-semibold text-[#79545B]"
                      >
                        {contactContent.serviceLabel}
                      </label>

                      <select
                        id="contact-service"
                        name="service"
                        required
                        defaultValue=""
                        className="w-full appearance-none rounded-xl border border-[#E8C5C5] bg-white px-4 py-4 text-sm text-[#79545B] outline-none transition-all duration-300 hover:border-[#C98F98] focus:border-[#ff3f5d] focus:ring-4 focus:ring-[#ff3f5d]/10"
                      >
                        <option value="" disabled>
                          {contactContent.subjectPlaceholder}
                        </option>
                        {contactContent.serviceOptions.map((service, index) => (
                          <option key={index}>{service}</option>
                        ))}
                      </select>
                    </div>

                    {/* DATE */}

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="mb-2.5 block text-xs font-semibold text-[#79545B]"
                      >
                        {contactContent.dateLabel}
                      </label>

                      <input
                        id="contact-date"
                        name="date"
                        type="date"
                        required
                        min={minimumDate || undefined}
                        onFocus={setTodayAsMinimumDate}
                        className="w-full rounded-xl border border-[#E8C5C5] bg-white px-4 py-3 text-sm text-[#79545B] outline-none transition-all duration-300 hover:border-[#C98F98] focus:border-[#ff3f5d] focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>

                    {/* TIME */}

                    <div>
                      <label
                        htmlFor="contact-time"
                        className="mb-2.5 block text-xs font-semibold text-[#79545B]"
                      >
                        {contactContent.timeLabel}
                      </label>

                      <select
                        id="contact-time"
                        name="time"
                        defaultValue=""
                        className="w-full rounded-xl border border-[#E8C5C5] bg-white px-4 py-3 text-sm text-[#79545B] outline-none transition-all duration-300 hover:border-[#C98F98] focus:border-[#ff3f5d] focus:ring-4 focus:ring-[#ff3f5d]/10"
                      >
                        <option value="" disabled>
                          {contactContent.timePlaceholder}
                        </option>
                        {contactContent.timeOptions.map((time, index) => (
                          <option key={index}>{time}</option>
                        ))}
                      </select>
                    </div>

                    {/* MESSAGE */}

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="mb-2.5 block text-xs font-semibold text-[#79545B]"
                      >
                        {contactContent.messageLabel}
                      </label>

                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder={contactContent.messagePlaceholder}
                        className="w-full resize-none rounded-xl border border-[#E8C5C5] bg-white px-4 py-4 text-sm text-[#79545B] outline-none transition-all duration-300 placeholder:text-[#A79589]/70 hover:border-[#C98F98] focus:border-[#ff3f5d] focus:ring-4 focus:ring-[#ff3f5d]/10"
                      />
                    </div>

                  </div>

                  {/* SUBMIT BUTTON */}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="group mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#ff3f5d] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(255,63,93,0.2)] transition-all duration-500 hover:bg-[#79545B] hover:shadow-[0_12px_30px_rgba(121,84,91,0.2)]"
                  >
                    {contactContent.submitLabel}

                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#79545B]">
                      <ArrowUpRight size={18} />
                    </span>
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
