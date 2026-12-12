
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[720px] w-full items-center overflow-hidden bg-[#29271f] sm:min-h-[780px] lg:min-h-[800px]">

      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg-image-royal.jpg"
          alt="Relaxing spa massage experience"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Overlay Only Behind Text Area */}
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#17150f]/90 via-[#17150f]/65 to-transparent sm:w-[85%] lg:w-[68%]" />
      </div>

      {/* Soft Pink Glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#d66775]/20 blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 px-5 pb-16 pt-36 sm:px-8 sm:pt-40 lg:grid-cols-[1.3fr_0.7fr] lg:px-10 lg:pb-20">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18 },
            },
          }}
          className="max-w-[700px]"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d66775]" />
              Premium Spa Experience
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 max-w-[700px] text-[42px] font-semibold leading-[1.12] tracking-[-1.8px] text-white sm:text-5xl md:text-6xl lg:text-[58px]"
          >
            Relax refresh and restore{" "}
            <span className="text-white">
              your natural energy
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[570px] text-sm leading-7 text-white/80 sm:text-base"
          >
            We offer a peaceful escape where expert therapists
            and natural therapies come together to provide
            complete relaxation and revitalization.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 h-px w-full max-w-[500px] bg-white/20"
          />

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <Link
              href="/services"
              className="items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#d66775] hover:shadow-[0_5px_25px_rgba(187,147,86,0.35)] sm:flex"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#302b20] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
              View All Services
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );    
}
