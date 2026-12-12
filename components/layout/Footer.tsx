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

const luxuryEase = [0.22, 1, 0.36, 1] as const;

const footerLinks = {
  treatments: [
    { label: "Signature Aromatherapy", href: "#treatments" },
    { label: "Hot Stone & Deep Tissue", href: "#treatments" },
    { label: "Botanical Glow Facials", href: "#treatments" },
    { label: "Couples Private Suites", href: "#treatments" },
    { label: "Ayurvedic Herbal Rituals", href: "#treatments" },
  ],
  sanctuary: [
    { label: "Our Philosophy", href: "#about" },
    { label: "Wellness Specialists", href: "#team" },
    { label: "Gift Vouchers & Memberships", href: "#gift-cards" },
    { label: "Frequently Asked Questions", href: "#faq" },
    { label: "Concierge & Reservations", href: "#contact" },
  ],
};

const marqueeKeywords = [
  "Holistic Serenity",
  "100% Organic Botanicals",
  "Private Sanctuary Suites",
  "Bespoke Aromatherapy",
  "Mindful Restoration",
  "Warm Candlelight Rituals",
];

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
      src="/images/footer-bg.png"
      alt="Luxury spa footer background"
      fill
      priority
      sizes="100vw"
      className="object-cover object-center"
    />
  </div>

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/footer-bg.png')`,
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

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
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
              href="/"
              className="relative z-50 flex shrink-0 items-center"
              aria-label="Revoza Logo"
            >
              <Image
                src="/images/revoza-logo.png"
                alt="Revoza Logo"
                width={170}
                height={75}
                priority
                className="h-[65px] w-[145px] object-contain sm:w-[165px]"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A79589]">
              An intimate sanctuary dedicated to slow living, organic botanical
              alchemy, and deeply restorative bodywork designed to quiet the
              mind and illuminate the skin.
            </p>

            {/* Social Media Buttons */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: PiInstagramLogoDuotone, label: "Instagram", href: "#" },
                { icon: PiWhatsappLogoDuotone, label: "WhatsApp", href: "#" },
                { icon: PiPinterestLogoDuotone, label: "Pinterest", href: "#" },
                { icon: PiFacebookLogoDuotone, label: "Facebook", href: "#" },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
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
              Curated Rituals
            </h4>
            <ul className="mt-5 space-y-3">
              {footerLinks.treatments.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#79545B]/85 transition-colors hover:text-[#ff3f5d]"
                  >
                    <span className="h-1 w-0 rounded-full bg-[#ff3f5d] transition-all duration-300 group-hover:w-2.5" />
                    <span>{link.label}</span>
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
              Sanctuary
            </h4>
            <ul className="mt-5 space-y-3">
              {footerLinks.sanctuary.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#79545B]/85 transition-colors hover:text-[#ff3f5d]"
                  >
                    <span className="h-1 w-0 rounded-full bg-[#ff3f5d] transition-all duration-300 group-hover:w-2.5" />
                    <span>{link.label}</span>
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
              Visit Us
            </h4>
            <div className="mt-5 space-y-4 rounded-2xl border border-[#E8C5C5] bg-[#FFFAF6] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff3f5d]" />
                <p className="text-xs leading-relaxed text-[#79545B]">
                  42 Rosewater Promenade,
                  <br />
                  Serenity District, Suite 200
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A16D]" />
                <a
                  href="tel:+18005550194"
                  className="text-xs font-semibold text-[#79545B] transition-colors hover:text-[#ff3f5d]"
                >
                  +1 (800) 555-0194
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C98F98]" />
                <p className="text-xs leading-relaxed text-[#A79589]">
                  Daily: 9:00 AM – 9:00 PM
                  <br />
                  <span className="text-[#79545B]">
                    Twilight Hours Fri–Sat till 10 PM
                  </span>
                </p>
              </div>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#79545B] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#ff3f5d]"
              >
                Book Your Escape
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* 4. BOTTOM LEGAL & BACK-TO-TOP BAR */}
        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-[#A79589] sm:flex-row">
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} Velour Botanical Spa. Crafted with{" "}
            <Heart className="h-3.5 w-3.5 fill-[#ff3f5d] text-[#ff3f5d]" /> for
            mindful serenity.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy-policy"
              className="transition-colors hover:text-[#79545B]"
            >
              Privacy Policy
            </a>
            <a href="/terms-and-conditions" className="transition-colors hover:text-[#79545B]">
              Terms & Conditions
            </a>

            {/* Animated Scroll-to-Top Pill */}
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C98F98] bg-[#FFFFFF] px-3.5 py-1.5 font-semibold text-[#79545B] shadow-2xs transition-colors hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
