
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Asterisk,
  Phone,
} from "lucide-react";
import { spaContentData } from "@/data";

const aboutContent = spaContentData.home.about;

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" as const },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12"
    >
      
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#E8C5C5]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#C5A16D]/10 blur-[110px]" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:px-10 lg:grid-cols-2 lg:gap-12">
      
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="relative z-10"
        >
      
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#A79589]/30 bg-white/70 px-4 py-2 text-[11px] font-semibold tracking-wide text-[#79545B] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff3f5d]" />
              About Us
            </span>
          </motion.div>

      
          <motion.h2
            variants={fadeUp}
            className="mt-5 max-w-[590px] text-[36px] font-semibold leading-[1.15] tracking-[-1.5px] text-[#292321] sm:text-5xl lg:text-[52px]"
          >
            {aboutContent.titleFirst}{" "}
            <span className="text-[#ff3f5d]">
              {aboutContent.titleHighlight}
            </span>
          </motion.h2>

        
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-[560px] text-[14px] leading-[1.9] text-[#82756E] sm:text-[15px]"
          >
            {aboutContent.description}
          </motion.p>

          
          <motion.div
            variants={fadeUp}
            className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
          >
            {aboutContent.features.map((feature, index) => (
              <div
                key={index}
                className="group flex items-start gap-2.5"
              >
                <Asterisk
                  size={21}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-[#79545B] transition-transform duration-500 group-hover:rotate-90 group-hover:text-[#ff3f5d]"
                />

                <p className="text-[13px] leading-[1.7] text-[#82756E] transition-colors duration-300 group-hover:text-[#79545B]">
                  {feature}
                </p>
              </div>
            ))}
          </motion.div>

        
          <motion.div
            variants={fadeUp}
            className="mt-8 grid max-w-[540px] grid-cols-2 divide-x divide-[#A79589]/25 rounded-[22px] border border-white bg-[#F8EFE8]/75 p-5 shadow-[0_10px_40px_rgba(121,84,91,0.06)] backdrop-blur-sm sm:p-7"
          >
            <div className="pr-4 sm:pr-7">
              <h3 className="text-3xl font-bold tracking-tight text-[#292321] sm:text-[34px]">
                {aboutContent.experienceNumber.replace("+", "")}<span className="text-[#ff3f5d]">+</span>
              </h3>

              <p className="mt-2 text-[12px] leading-[1.8] text-[#82756E] sm:text-[13px]">
                {aboutContent.experienceLabel}
              </p>
            </div>

            <div className="pl-5 sm:pl-7">
              <h3 className="text-3xl font-bold tracking-tight text-[#292321] sm:text-[34px]">
                {aboutContent.teamNumber.replace("+", "")}<span className="text-[#ff3f5d]">+</span>
              </h3>

              <p className="mt-2 text-[12px] leading-[1.8] text-[#82756E] sm:text-[13px]">
                {aboutContent.teamLabel}
              </p>
            </div>
          </motion.div>

        
          <motion.div variants={fadeUp} className="mt-9">
            <Link
              href={aboutContent.buttonHref}
              className="group inline-flex items-center gap-3 rounded-full bg-[#79545B] py-1.5 pl-1.5 pr-6 text-[13px] font-semibold text-white shadow-[0_8px_25px_rgba(121,84,91,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff3f5d] hover:shadow-[0_12px_30px_rgba(201,143,152,0.3)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#79545B] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>

              {aboutContent.buttonLabel}
            </Link>
          </motion.div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto h-[440px] w-full max-w-[550px] sm:h-[540px] lg:h-[550px]"
        >
          
          <motion.div
            whileHover={{ scale: 1.025 }}
            transition={{ duration: 0.6 }}
            className="absolute h-[98%] overflow-hidden  border-[5px] border-[#FFFAF6] shadow-[0_15px_45px_rgba(121,84,91,0.12)] w-[100%] sm:w-[100%]"
          >
            <Image
              src={aboutContent.image}
              alt={aboutContent.imageAlt}
              fill
              priority={false}
              sizes="(max-width: 768px) 60vw, 350px"
              className="object-cover object-center transition-transform duration-700 hover:scale-110"
            />
          </motion.div>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute bottom-[5%] right-[4%] -z-0 h-20 w-20 rounded-full border border-dashed border-[#ff3f5d]/50"
          />

          
          <div className="absolute bottom-[15%] right-[4%] h-3 w-3 rounded-full bg-[#C5A16D]/60 blur-[1px]" />
        </motion.div>
      </div>
    </section>
  );
}
