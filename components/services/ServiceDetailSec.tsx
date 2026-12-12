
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

const services = [
  {
    name: "Aromatherapy Massage",
    href: "/services/aromatherapy-massage",
  },
  {
    name: "Hot Stone Therapy",
    href: "/services/hot-stone-therapy",
  },
  {
    name: "Facial Skin Treatment",
    href: "/services/facial-skin-treatment",
  },
  {
    name: "Swedish Massage",
    href: "/services/swedish-massage",
  },
  {
    name: "Deep Tissue Massage",
    href: "/services/deep-tissue-massage",
  },
  {
    name: "Body Scrub & Detox",
    href: "/services/body-scrub-detox",
  },
];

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
  const activeService = "Deep Tissue Massage";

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
                Explore Our Services
              </h3>

              <Sparkles size={17} className="text-[#E8C5C5]" />
            </div>

            <div className="p-4">

              {services.map((service, index) => {
                const active = service.name === activeService;

                return (
                  <Link
                    key={service.name}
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
              src="/images/about-relax.jpg"
              alt="Relaxing spa treatment"
              fill
              sizes="(max-width: 1024px) 100vw, 300px"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#24191B]/75 via-[#24191B]/45 to-[#24191B]/75" />

            <div className="relative z-10 flex min-h-[250px] flex-col p-5">

              <h3 className="text-[16px] font-semibold text-white">
                Contact Us Today!
              </h3>

              <p className="mt-2 max-w-[230px] text-[11px] leading-[1.8] text-white/85">
                Experience profound relaxation as our expert therapists
                release tension.
              </p>

              <div className="mt-auto pt-6">

                <Link
                  href="/contact-us"
                  className="group/btn inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[11px] font-bold text-[#79545B] transition-all duration-300 hover:bg-[#ff3f5d] hover:text-white"
                >

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8EFE8] text-[#79545B] transition-all duration-300 group-hover/btn:rotate-45 group-hover/btn:bg-white group-hover/btn:text-[#ff3f5d]">
                    <ArrowUpRight size={17} />
                  </span>

                  Contact Us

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
              src="/images/about-treatment.jpg"
              alt="Deep tissue massage spa treatment"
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
              Our Deep Tissue Massage is designed to provide a holistic
              wellness experience that calms both mind and body. During
              the session, our expert therapists use a blend of carefully
              selected essential oils combined with gentle and precise
              massage techniques to release tension, relieve stress, and
              improve overall circulation.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-[12px] leading-[2] text-[#A79589] sm:text-[13px]"
            >
              The aromatic oils are chosen to suit your personal needs —
              whether you're looking to relax, energize, or uplift your
              mood. Beyond physical relaxation, the therapy promotes
              mental clarity and a deep sense of well-being.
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
                  THE BENEFITS
                </span>
              </div>

              <h2 className="mt-3 text-[27px] font-semibold leading-tight text-[#30272A] sm:text-[34px]">
                Our Key Benefits
              </h2>

              <p className="mt-3 max-w-[700px] text-[12px] leading-[1.9] text-[#A79589] sm:text-[13px]">
                At our spa, we focus on providing a holistic wellness
                experience that goes beyond simple relaxation. Our
                services are designed to rejuvenate your body, calm
                your mind, and restore balance to your spirit.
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
                MIND & BODY WELLNESS
              </span>
            </div>

            <h2 className="mt-3 text-[26px] font-semibold leading-tight text-[#30272A] sm:text-[34px]">
              Enhanced Emotional Well Being
            </h2>

            <p className="mt-4 text-[12px] leading-[2] text-[#A79589] sm:text-[13px]">
              Our spa treatments go beyond physical relaxation to nurture
              your mental and emotional health. Through techniques like
              aromatherapy, massage, and mindfulness-based therapies,
              we help reduce stress, alleviate anxiety, and elevate your mood.
            </p>

          

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {[
                {
                  icon: Heart,
                  title: "Inner Peace",
                  text: "Take a moment to reconnect with yourself.",
                },
                {
                  icon: Leaf,
                  title: "Natural Wellness",
                  text: "Enjoy thoughtful care and relaxing experiences.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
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
                        {item.text}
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
