"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Target,
  Eye,
  Sparkles,
  Heart,
  Flower2,
  ShieldCheck,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const cardData = [
  {
    id: "01",
    label: "OUR MISSION",
    title: "Making wellness a beautiful part of everyday life.",
    description:
      "Our mission is to create a peaceful sanctuary where every individual can reconnect with themselves. Through personalized spa treatments, expert care and natural wellness therapies, we make relaxation an essential part of a healthier lifestyle.",
    icon: Target,
    points: [
      "Personalized spa experiences",
      "Expert and compassionate care",
      "Natural and holistic wellness",
    ],
    variant: "mission",
  },
  {
    id: "02",
    label: "OUR VISION",
    title: "Inspiring a world that feels healthier and happier.",
    description:
      "Our vision is to become a trusted destination for holistic wellness, where luxury meets meaningful self-care. We aspire to inspire people to embrace balance, inner peace and a more beautiful relationship with their well-being.",
    icon: Eye,
    points: [
      "A destination for complete wellness",
      "A culture of self-love and balance",
      "Excellence in every experience",
    ],
    variant: "vision",
  },
];

export default function MissionVision() {
  return (
    <section className="relative overflow-x-clip bg-[#FFFAF6] py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#E8C5C5]/25 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#ff3f5d]/[0.06] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="mx-auto mb-14 max-w-[720px] text-center lg:mb-16"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[#E8C5C5]/60 bg-[#F8EFE8] px-4 py-2 text-[11px] font-bold tracking-[1.5px] text-[#79545B]"
          >
            <Sparkles size={13} className="text-[#ff3f5d]" />
            WHAT DRIVES US
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-5 text-[34px] font-semibold leading-[1.2] tracking-[-1.5px] text-[#332629] sm:text-5xl lg:text-[52px]"
          >
            Our Mission & <span className="text-[#ff3f5d]">Vision</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-[590px] text-[13px] leading-[1.9] text-[#A79589] sm:text-[15px]"
          >
            More than just a spa, we are a destination for relaxation,
            rejuvenation and meaningful self-care. Discover the values that
            inspire everything we do.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* LEFT IMAGE AREA - FIXED STICKY */}

          <div className="relative mx-auto w-full max-w-[540px] lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={{ opacity: 0, x: -45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative w-full"
            >
              {/* Top Decoration */}
              <div className="absolute -left-3 -top-3 h-28 w-28 rounded-tl-[35px] border-l-2 border-t-2 border-[#ff3f5d]/50 sm:-left-5 sm:-top-5" />

              {/* Main Image */}
              <div className="group relative h-[430px] overflow-hidden rounded-[25px] bg-[#F8EFE8] sm:h-[510px] lg:h-[570px]">
                <Image
                  src="/images/about-main.jpg"
                  alt="Luxury spa wellness and relaxation experience"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#34201F]/70 via-transparent to-transparent" />

                {/* Image Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                  <div className="mb-3 flex items-center gap-2">
                    <Sparkles size={16} className="text-[#E8C5C5]" />

                    <span className="text-[10px] font-semibold uppercase tracking-[2px] text-white/85">
                      The Revoza Experience
                    </span>
                  </div>

                  <h3 className="max-w-[350px] text-[26px] font-medium leading-[1.3] sm:text-[32px]">
                    Your wellness is our greatest purpose.
                  </h3>

                  <p className="mt-3 max-w-[340px] text-[12px] leading-[1.8] text-white/75">
                    Every treatment is designed with care, comfort and your
                    well-being in mind.
                  </p>
                </div>
              </div>

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -right-2 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_15px_45px_rgba(121,84,91,0.13)] backdrop-blur-md sm:-right-7 sm:bottom-10 sm:p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d]">
                  <Heart size={25} strokeWidth={1.6} />
                </div>

                <div>
                  <h4 className="text-[14px] font-bold text-[#79545B]">
                    Self-care first
                  </h4>

                  <p className="mt-1 text-[10px] text-[#A79589]">
                    Relax · Restore · Rejuvenate
                  </p>
                </div>
              </motion.div>

           
              <div className="absolute -right-5 -top-5 -z-10 h-24 w-24 rounded-full border border-dashed border-[#C5A16D]/60 sm:-right-8 sm:-top-8 sm:h-32 sm:w-32" />

              
              <div className="absolute -bottom-3 -left-3 -z-10 h-24 w-24 rounded-bl-[35px] border-b-2 border-l-2 border-[#C5A16D]/50 sm:-bottom-5 sm:-left-5" />
            </motion.div>
          </div>

          <div className="flex flex-col gap-5 sm:gap-6">
            {cardData.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 45 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.2,
                    ease: "easeOut",
                  }}
                  className="group relative overflow-hidden rounded-[22px] border border-[#E8C5C5]/40 bg-white p-6 shadow-[0_8px_35px_rgba(121,84,91,0.045)] transition-all duration-500 hover:-translate-y-2 hover:border-[#ff3f5d]/30 hover:shadow-[0_20px_55px_rgba(121,84,91,0.12)] sm:p-8 lg:p-9"
                >
                  <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#ff3f5d]/[0.045] opacity-0 blur-2xl transition-all duration-700 group-hover:opacity-100" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[2px] text-[#C5A16D]">
                      {item.label}
                    </span>

                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <Icon size={23} strokeWidth={1.6} />
                    </span>
                  </div>

                  <h3 className="relative mt-5 max-w-[490px] text-[23px] font-semibold leading-[1.35] tracking-[-0.5px] text-[#79545B] transition-colors duration-300 group-hover:text-[#ff3f5d] sm:text-[27px]">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-[12px] leading-[1.95] text-[#A79589] sm:text-[13px] sm:leading-[2]">
                    {item.description}
                  </p>

                  <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
                    {item.points.map((point, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-[11px] font-medium text-[#79545B] sm:text-[12px]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F8EFE8] text-[#ff3f5d] transition-colors duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                          <ShieldCheck size={11} />
                        </span>
                        {point}
                      </div>
                    ))}
                  </div>

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#ff3f5d] via-[#E8C5C5] to-[#C5A16D] transition-all duration-700 group-hover:w-full" />

                  <span className="pointer-events-none absolute bottom-4 right-6 text-[45px] font-bold text-[#79545B]/[0.035] transition-all duration-500 group-hover:text-[#ff3f5d]/[0.07]">
                    {item.id}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
