"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Sparkles,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Send,
  Heart,
} from "lucide-react";
import {
  PiFlowerLotusDuotone,
  PiInstagramLogoDuotone,
  PiFacebookLogoDuotone,
  PiPinterestLogoDuotone,
  PiWhatsappLogoDuotone,
  PiSparkleDuotone,
} from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";
import { spaContentData } from "@/data";
import type { IconType } from "react-icons";

const luxuryEase = [0.22, 1, 0.36, 1] as const;
const footerContent = spaContentData.footer;
const socialIcons: Record<string, IconType> = {
  PiInstagramLogoDuotone,
  PiWhatsappLogoDuotone,
  PiPinterestLogoDuotone,
  PiFacebookLogoDuotone,
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden pt-16 text-[#79545B]">
      {/* Top Gradient Accent Border */}
      {/* <div className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-[#C98F98] to-transparent" /> */}

       <div className="absolute inset-0 -z-20">
    <Image
      src={footerContent.backgroundImage}
      alt=""
      fill
      priority
      sizes="100vw"
      className="object-cover object-center"
    />
  </div>

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
        backgroundImage: `url('${footerContent.backgroundImage}')`,
        }}
      />

      {/* Ambient Floating Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 25, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#E8C5C5]/50 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.25, 0.45, 0.25],
          x: [0, -25, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-10 bottom-10 h-96 w-96 rounded-full bg-[#C98F98]/25 blur-3xl"
      />

      {/* Ambient Floating Lotus Watermark */}
      <motion.div
        animate={{ rotate: [0, 8, 0], y: [0, -12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-8 bottom-24 hidden text-[#E8C5C5]/55 lg:block"
      >
        <PiFlowerLotusDuotone className="h-44 w-44" />
      </motion.div>

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        {/* 2. FLOATING VIP NEWSLETTER & SANCTUARY INVITE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
          className=""
        ></motion.div>

        {/* 3. MAIN FOOTER NAVIGATION GRID */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-16 grid grid-cols-1 gap-12 border-b border-[#E8C5C5] pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10"
        >
          {/* Brand Column (4 Cols) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: luxuryEase },
              },
            }}
            className="lg:col-span-4"
          >
            <Link
              href={spaContentData.navigation.links[0].href}
              className="relative z-50 flex shrink-0 items-center"
              aria-label={spaContentData.navigation.homeAriaLabel}
            >
              <Image
                src={spaContentData.navigation.logo}
                alt={spaContentData.navigation.logoAlt}
                width={170}
                height={75}
                priority
                className="h-[65px] w-[145px] object-contain sm:w-[165px]"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A79589]">
              {footerContent.about}
            </p>

            {/* Social Media Buttons */}
            <div className="mt-6 flex items-center gap-3">
              {footerContent.socials.map((social, index) => {
                const Icon = socialIcons[social.icon];
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFFFF] text-[#79545B] shadow-2xs transition-colors hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Treatments Links (2.5 Cols -> 3 Cols) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: luxuryEase },
              },
            }}
            className="lg:col-span-3"
          >
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A16D]">
              {footerContent.quickLinksTitle}
            </h4>
            <ul className="mt-5 space-y-3">
              {footerContent.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#79545B]/85 transition-colors hover:text-[#ff3f5d]"
                  >
                    <span className="h-1 w-0 rounded-full bg-[#ff3f5d] transition-all duration-300 group-hover:w-2.5" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Sanctuary Links (2 Cols) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: luxuryEase },
              },
            }}
            className="lg:col-span-2"
          >
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A16D]">
              {footerContent.otherLinksTitle}
            </h4>
            <ul className="mt-5 space-y-3">
              {footerContent.otherLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#79545B]/85 transition-colors hover:text-[#ff3f5d]"
                  >
                    <span className="h-1 w-0 rounded-full bg-[#ff3f5d] transition-all duration-300 group-hover:w-2.5" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Visit & Hours Card (3 Cols) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: luxuryEase },
              },
            }}
            className="lg:col-span-3"
          >
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A16D]">
              {footerContent.visitTitle}
            </h4>
            <div className="mt-5 space-y-4 rounded-2xl border border-[#E8C5C5] bg-[#FFFAF6] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff3f5d]" />
                <p className="text-xs leading-relaxed text-[#79545B]">
                  {footerContent.addressLines[0]}
                  <br />
                  {footerContent.addressLines[1]}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A16D]" />
                <a
                  href={footerContent.phoneHref}
                  className="text-xs font-semibold text-[#79545B] transition-colors hover:text-[#ff3f5d]"
                >
                  {footerContent.phone}
                </a>
              </div>

              <motion.a
                href={footerContent.bookHref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#79545B] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#ff3f5d]"
              >
                {footerContent.bookLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* 4. BOTTOM LEGAL & BACK-TO-TOP BAR */}
        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-[#A79589] sm:flex-row">
          <p className="flex items-center gap-1.5">
            {footerContent.copyrightName}
            <a href={footerContent.copyrightHref} className="font-semibold text-[#ff3f5d]">
              {footerContent.copyrightSuffix}
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={footerContent.privacyHref}
              className="transition-colors hover:text-[#79545B]"
            >
              {footerContent.privacyLabel}
            </a>
            <a href={footerContent.termsHref} className="transition-colors hover:text-[#79545B]">
              {footerContent.termsLabel}
            </a>

            {/* Animated Scroll-to-Top Pill */}
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={footerContent.backToTopLabel}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C98F98] bg-[#FFFFFF] px-3.5 py-1.5 font-semibold text-[#79545B] shadow-2xs transition-colors hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
            >
              {footerContent.topLabel}
              <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
