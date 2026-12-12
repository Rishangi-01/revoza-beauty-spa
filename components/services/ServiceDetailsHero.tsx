
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

export default function ServiceDetailsHero() {
  return (
    <section className="group relative flex min-h-[260px] w-full items-center lg:items-end overflow-hidden bg-[#79545B] sm:min-h-[290px] lg:min-h-[420px]">

      
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg-image-royal.jpg"
          alt="Relaxing luxury spa massage experience"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_45%] transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
        />
      </div>

      
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-black/10" />

      
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/5" />

      
      <div className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-[#ff3f5d]/10 blur-[100px]" />

      
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 py-20 sm:px-8 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          className="max-w-[650px]"
        >
      
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="text-4xl font-semibold tracking-[-1.5px] text-white sm:text-5xl lg:text-[54px] lg:leading-[1.15]"
          >
            Service Details
          </motion.h1>

      
          <motion.nav
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            aria-label="Breadcrumb"
            className="mt-3 flex items-center gap-2 text-[12px] font-medium sm:text-[13px]"
          >
            <Link
              href="/"
              className="flex items-center gap-1.5 text-white/85 transition-colors duration-300 hover:text-[#ff3f5d]"
            >
              <Home size={13} />
              Home
            </Link>

            <ChevronRight
              size={14}
              className="text-white/60"
            />

            <Link
              href="/services"
              className="flex items-center gap-1.5 text-white/85 transition-colors duration-300 hover:text-[#ff3f5d]"
            >
              <Home size={13} />
              Service
            </Link>

            <ChevronRight
              size={14}
              className="text-white/60"
            />

            <span className="text-white">
              Service Details
            </span>
          </motion.nav>

        </motion.div>
      </div>

      {/* Bottom Decorative Pink Line */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "90px" }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-0 left-0 h-[3px] bg-[#ff3f5d]"
      />

    </section>
  );
}
