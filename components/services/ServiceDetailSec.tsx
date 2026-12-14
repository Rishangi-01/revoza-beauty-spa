
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  Flower2,
  Hand,
  Sparkles,
  Heart,
  BedDouble,
  Leaf,
  Phone,
  Clock3,
  ShieldCheck,
  Waves,
  MoveUpRight,
  CheckCircle2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { spaContentData } from "@/data";

const serviceDetailContent = spaContentData.serviceDetail.pageSection;
const services = serviceDetailContent.services;
const wellnessIcons: Record<string, LucideIcon> = { Heart, Leaf };

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

export default function ServiceDetailSec() {
  const activeService = serviceDetailContent.activeService;

  return (
    <section className="relative overflow-visible bg-[#FFFAF6] py-12 sm:py-16 lg:py-20">

      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-8 px-4 sm:px-7 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 lg:px-10 xl:grid-cols-[300px_minmax(0,1fr)]">

        {/* =================================
             LEFT STICKY SIDEBAR
        ================================= */}

        <aside className="relative z-20 w-full lg:sticky lg:top-24 lg:self-start">

   

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden rounded-[20px] border border-[#E8C5C5]/40 bg-[#F8EFE8] shadow-[0_8px_30px_rgba(121,84,91,0.05)]"
          >

            <div className="flex items-center justify-between bg-[#79545B] px-5 py-4">
              <h3 className="text-[14px] font-semibold text-white">
                {serviceDetailContent.sidebarTitle}
              </h3>

              <Sparkles size={17} className="text-[#E8C5C5]" />
            </div>

            <div className="p-4">

              {services.map((service, index) => {
                const active = service.name === activeService;

                return (
                  <Link
                    key={index}
                    href={service.href}
                    className={`group flex items-center justify-between gap-2 border-b border-[#A79589]/20 px-2 py-[15px] transition-all duration-300 last:border-none ${
                      active
                        ? "rounded-lg bg-white px-3 shadow-sm"
                        : "hover:rounded-lg hover:bg-white/80 hover:px-3"
                    }`}
                  >

                    <span
                      className={`text-[11px] font-semibold transition-colors duration-300 ${
                        active
                          ? "text-[#ff3f5d]"
                          : "text-[#79545B] group-hover:text-[#ff3f5d]"
                      }`}
                    >
                      {service.name}
                    </span>

                    <ArrowUpRight
                      size={15}
                      className={`shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff3f5d] ${
                        active
                          ? "text-[#ff3f5d]"
                          : "text-[#A79589]"
                      }`}
                    />

                  </Link>
                );
              })}

            </div>
          </motion.div>

          {/* Contact Card */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="group relative mt-6 min-h-[250px] overflow-hidden rounded-[20px] bg-[#79545B]"
          >

            <Image
              src={serviceDetailContent.contactImage}
              alt={serviceDetailContent.contactImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 300px"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#24191B]/75 via-[#24191B]/45 to-[#24191B]/75" />

            <div className="relative z-10 flex min-h-[250px] flex-col p-5">

              <h3 className="text-[16px] font-semibold text-white">
                {serviceDetailContent.contactTitle}
              </h3>

              <p className="mt-2 max-w-[230px] text-[11px] leading-[1.8] text-white/85">
                {serviceDetailContent.contactDescription}
              </p>

              <div className="mt-auto pt-6">

                <Link
                  href={serviceDetailContent.contactHref}
                  className="group/btn inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[11px] font-bold text-[#79545B] transition-all duration-300 hover:bg-[#ff3f5d] hover:text-white"
                >

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8EFE8] text-[#79545B] transition-all duration-300 group-hover/btn:rotate-45 group-hover/btn:bg-white group-hover/btn:text-[#ff3f5d]">
                    <ArrowUpRight size={17} />
                  </span>

                  {serviceDetailContent.contactLabel}

                </Link>

              </div>

            </div>
          </motion.div>

        </aside>

        {/* =================================
             RIGHT SERVICE CONTENT
        ================================= */}

        <div className="min-w-0">

          {/* TOP MAIN IMAGE - 400PX */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative h-[280px] w-full overflow-hidden rounded-[18px] bg-[#F8EFE8] sm:h-[350px] lg:h-[400px]"
          >

            <Image
              src={serviceDetailContent.mainImage}
              alt={serviceDetailContent.mainImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#24191B]/45 via-transparent to-transparent" />

          </motion.div>

          

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 space-y-4"
          >

            <motion.p
              variants={fadeUp}
              className="text-[12px] leading-[2] text-[#A79589] sm:text-[13px]"
            >
              {serviceDetailContent.introduction[0]}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-[12px] leading-[2] text-[#A79589] sm:text-[13px]"
            >
              {serviceDetailContent.introduction[1]}
            </motion.p>

          </motion.div>

          

          <div id="benefits" className="mt-10 scroll-mt-28 sm:mt-12">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <div className="flex items-center gap-2">
                <span className="h-[2px] w-8 rounded-full bg-[#ff3f5d]" />
                <span className="text-[10px] font-bold tracking-[2px] text-[#ff3f5d]">
                  {serviceDetailContent.benefitsEyebrow}
                </span>
              </div>

              <h2 className="mt-3 text-[27px] font-semibold leading-tight text-[#30272A] sm:text-[34px]">
                {serviceDetailContent.benefitsTitle}
              </h2>

              <p className="mt-3 max-w-[700px] text-[12px] leading-[1.9] text-[#A79589] sm:text-[13px]">
                {serviceDetailContent.benefitsDescription}
              </p>

            </motion.div>

          </div>

          

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="mt-12 sm:mt-14"
          >

            <div className="flex items-center gap-2">
              <span className="h-[2px] w-8 rounded-full bg-[#ff3f5d]" />
              <span className="text-[10px] font-bold tracking-[2px] text-[#ff3f5d]">
                {serviceDetailContent.wellnessEyebrow}
              </span>
            </div>

            <h2 className="mt-3 text-[26px] font-semibold leading-tight text-[#30272A] sm:text-[34px]">
              {serviceDetailContent.wellnessTitle}
            </h2>

            <p className="mt-4 text-[12px] leading-[2] text-[#A79589] sm:text-[13px]">
              {serviceDetailContent.wellnessDescription}
            </p>

          

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {serviceDetailContent.wellnessPoints.map((item, index) => {
                const Icon = wellnessIcons[item.icon];

                return (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 rounded-[15px] border border-[#E8C5C5]/30 bg-white p-4 shadow-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d]">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h4 className="text-[12px] font-bold text-[#79545B]">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-[10px] leading-relaxed text-[#A79589]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
