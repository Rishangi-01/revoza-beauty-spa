
"use client";

import { motion } from "framer-motion";
import {
  Quote,
  Star,
  Sparkles,
  Heart,
} from "lucide-react";
import { spaContentData } from "@/data";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonialContent = spaContentData.testimonialPage;
const testimonials = testimonialContent.items;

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

export default function TestimonialCard() {
  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#FFF] py-20 sm:py-24 lg:py-32 w-full"
    >

      {/* <div
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center opacity-[0.07]"
        style={{
          backgroundImage: `url('${testimonialContent.backgroundImage}')`,
        }}
      /> */}

      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#E8C5C5]/40 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#C98F98]/15 blur-[130px]" />

      <div className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-[350px] w-[250px] overflow-hidden lg:block">
        <div
          className="h-full w-full bg-cover bg-left-bottom"
          style={{
            backgroundImage: `url('${testimonialContent.backgroundImage}')`,
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* TESTIMONIAL CAROUSEL */}

        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div
            className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {testimonials.map((item, index) => (
              <div key={index} className="!h-auto">
                <motion.div
                  whileHover={{ y: -9 }}
                  transition={{
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[26px] border border-[#E8C5C5]/70 bg-white p-6 shadow-[0_10px_40px_rgba(121,84,91,0.04)] transition-all duration-500 hover:border-[#C98F98] hover:shadow-[0_25px_55px_rgba(121,84,91,0.12)] sm:p-7"
                >
                  {/* TOP DECORATION */}

                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#F8EFE8] transition-transform duration-700 group-hover:scale-150" />

                  {/* QUOTE ICON */}

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8EFE8] text-[#ff3f5d] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <Quote size={27} />
                    </div>

                    <div className="relative flex gap-1 pt-2 text-[#C5A16D]">
                      {Array.from({ length: item.rating }).map((_, index) => (
                        <Star
                          key={index}
                          size={14}
                          fill="currentColor"
                        />
                      ))}
                    </div>
                  </div>

                  {/* TREATMENT LABEL */}

                  <div className="relative mt-7">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F8EFE8] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#C98F98]">
                      <Sparkles size={12} />
                      {item.treatment}
                    </span>
                  </div>

                  {/* REVIEW */}

                  <p className="relative mt-5 flex-1 text-[13px] leading-[2] text-[#79545B]/80 sm:text-sm">
                    "{item.review}"
                  </p>

                  {/* DIVIDER */}

                  <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[#E8C5C5] to-transparent" />

                  {/* CLIENT PROFILE */}

                  <div className="relative flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="h-12 w-12 shrink-0 rounded-full border-2 border-[#E8C5C5] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{
                          backgroundImage: `url(${item.image})`,
                        }}
                      />

                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-semibold text-[#79545B] transition-colors group-hover:text-[#ff3f5d]">
                          {item.name}
                        </h4>

                        <p className="mt-1 truncate text-[10px] text-[#A79589]">
                          {item.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8EFE8] text-[#C98F98] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <Heart size={16} />
                    </div>
                  </div>

                  {/* BOTTOM ACCENT */}

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#ff3f5d] to-[#C5A16D] transition-all duration-700 group-hover:w-full" />

                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
