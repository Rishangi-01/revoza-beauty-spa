"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Leaf,
  Award,
  HeartHandshake,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { GiLotus, GiCandleLight } from "react-icons/gi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "01",
    title: "Certified Holistic Therapists",
    description:
      "Every treatment is performed by licensed specialists trained in restorative anatomy, lymphatic flow, and mindful bodywork.",
    icon: <Award className="w-5 h-5 text-[#ff3f5d]" />,
  },
  {
    id: "02",
    title: "100% Organic Botanical Oils",
    description:
      "We formulate cold-pressed essential oils and botanical extracts free from synthetic fragrances, parabens, or harsh additives.",
    icon: <Leaf className="w-5 h-5 text-[#ff3f5d]" />,
  },
  {
    id: "03",
    title: "Bespoke Sensory Rituals",
    description:
      "From ambient room temperature and herbal tea pairings to custom pressure levels, every detail adapts to your body.",
    icon: <HeartHandshake className="w-5 h-5 text-[#C5A16D]" />,
  },
  {
    id: "04",
    title: "Private Tranquil Suites",
    description:
      "Acoustic-insulated treatment sanctuaries with warm candlelight and heated organic linens for uninterrupted stillness.",
    icon: <ShieldCheck className="w-5 h-5 text-[#ff3f5d]" />,
  },
];

const TESTIMONIAL_HIGHLIGHTS = [
  {
    quote:
      "The warm candlelit atmosphere and personalized facial therapy completely reset my nervous system.",
    author: "Ananya Sharma",
    tag: "Signature Botanical Facial",
  },
  {
    quote:
      "From the herbal welcome ritual to the deep tissue release, every moment feels thoughtfully curated.",
    author: "Meera Kapoor",
    tag: "Holistic Full-Body Ritual",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12 px-4 sm:px-8 lg:px-16 text-[#2B1E20]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#E8C5C5]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#F8EFE8] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium tracking-wide text-[#ff3f5d] shadow-xs mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff3f5d]" />
              Why Choose Us
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] tracking-tight text-[#2B1E20]">
              Where timeless healing{" "}
              <span className="text-[#ff3f5d] font-normal">meets</span>{" "}
              <span className="text-[#ff3f5d]">modern serenity</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-5"
          >
            <p className="text-sm sm:text-base leading-relaxed text-[#A79589] max-w-md lg:text-right">
              Thoughtfully curated therapies, pure botanical formulations, and a
              candlelit sanctuary designed around your complete renewal.
            </p>

            
            <a
              href="#book-appointment"
              className="group inline-flex items-center gap-3 rounded-full bg-[#ff3f5d] pl-2 pr-6 py-2 text-sm font-medium text-[#FFFFFF] transition-all duration-300 hover:bg-[#79545B] shadow-sm"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#ff3f5d] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#79545B]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
              <span>Book Your Experience</span>
            </a>
          </motion.div>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative rounded-[28px] overflow-hidden bg-[#F8EFE8] border border-[#E8C5C5]/60 min-h-[460px] flex flex-col justify-between p-6 sm:p-8 shadow-sm"
          >
            
            <img
              src="/images/about-main.jpg"
              alt="Serene candlelit spa facial treatment"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E20]/85 via-[#2B1E20]/25 to-transparent" />

            
            <div className="relative z-10 mt-auto">
              <div className="rounded-2xl border border-[#FFFFFF]/25 bg-[#FFFAF6]/92 backdrop-blur-md p-5 shadow-lg">
                <Swiper
                  modules={[Autoplay, Pagination]}
                  autoplay={{ delay: 4500, disableOnInteraction: false }}
                  loop
                  className="why-choose-swiper pb-6"
                >
                  {TESTIMONIAL_HIGHLIGHTS.map((item, idx) => (
                    <SwiperSlide key={idx}>
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-medium text-[#C5A16D]">
                          <span className="inline-flex items-center gap-1.5">
                            <GiCandleLight className="w-4 h-4 text-[#ff3f5d]" />
                            {item.tag}
                          </span>
                          <span className="text-[#A79589]">Verified Guest</span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#2B1E20] font-medium">
                          “{item.quote}”
                        </p>
                        <p className="text-xs font-semibold text-[#ff3f5d]">
                          — {item.author}
                        </p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </motion.div>

          
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative rounded-[24px] bg-[#F8EFE8] border border-transparent hover:border-[#E8C5C5] hover:bg-[#FFFFFF] p-7 transition-all duration-300 shadow-2xs hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-semibold tracking-wider text-[#A79589] group-hover:text-[#ff3f5d] transition-colors">
                        {feature.id}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFFFFF] group-hover:bg-[#F8EFE8] border border-[#E8C5C5]/60 transition-colors">
                        {feature.icon}
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-[#2B1E20] mb-2.5 group-hover:text-[#ff3f5d] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A79589]">
                      {feature.description}
                    </p>
                  </div>

                  
                  <div className="mt-6 h-[2px] w-10 rounded-full bg-[#E8C5C5] group-hover:w-20 group-hover:bg-[#ff3f5d] transition-all duration-300" />
                </motion.div>
              ))}
            </div>

            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="rounded-[24px] bg-[#F8EFE8] border border-[#E8C5C5]/70 p-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6 sm:gap-10">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#ff3f5d]">
                    98%
                  </p>
                  <p className="text-xs text-[#ff3f5d] font-medium mt-0.5">
                    Returning Guests
                  </p>
                </div>

                <div className="h-10 w-[1px] bg-[#E8C5C5]" />

                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#ff3f5d]">
                    15+
                  </p>
                  <p className="text-xs text-[#A79589] font-medium mt-0.5">
                    Years of Wellness Mastery
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-full bg-[#FFFFFF] px-4 py-2.5 border border-[#E8C5C5]/80">
                <Clock className="w-4 h-4 text-[#C5A16D]" />
                <span className="text-xs font-medium text-[#ff3f5d]">
                  Complimentary 15-min Herbal Tea Ritual
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      
      <style jsx global>{`
        .why-choose-swiper .swiper-pagination {
          bottom: 0px !important;
          text-align: left;
        }
        .why-choose-swiper .swiper-pagination-bullet {
          background: #ff3f5d;
          opacity: 0.45;
          width: 6px;
          height: 6px;
          transition: all 0.3s ease;
        }
        .why-choose-swiper .swiper-pagination-bullet-active {
          background: #ff3f5d;
          opacity: 1;
          width: 18px;
          border-radius: 999px;
        }
      `}</style>
    </section>
  );
}