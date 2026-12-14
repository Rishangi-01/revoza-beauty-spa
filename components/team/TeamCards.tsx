"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Award,
  Sparkles,
  Calendar,
} from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { GiLotus } from "react-icons/gi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import { spaContentData } from "@/data";

const TEAM_MEMBERS = spaContentData.teamPage.members;

export default function TeamCards() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      id="our-team"
      className="relative overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12 px-4 sm:px-8 lg:px-16 text-[#2B1E20] w-full"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-28 h-96 w-96 rounded-full bg-[#F8EFE8] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#E8C5C5]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <div key={index} className="h-auto">
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                whileHover={{ y: -6 }}
                className="group h-full flex flex-col justify-between rounded-[26px] bg-[#F8EFE8] border border-transparent hover:border-[#E8C5C5] hover:bg-[#FFFFFF] p-4 transition-all duration-400 shadow-2xs hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[20px] bg-[#E8C5C5]/40 mb-5">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Subtle Dark Bottom Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E20]/65 via-transparent to-transparent opacity-80 transition-opacity duration-300" />
                  </div>

                  {/* Member Details */}
                  <Link className="px-1.5" href={spaContentData.teamPage.detailHref}>
                    <p className="text-xs font-medium text-[#ff3f5d] tracking-wide mb-1">
                      {member.role}
                    </p>
                    <h3 className="text-lg font-semibold text-[#2B1E20] group-hover:text-[#ff3f5d] transition-colors">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A79589]">
                      {member.bio}
                    </p>
                  </Link>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Swiper Pagination Styling */}
      <style jsx global>{`
        .our-team-swiper .swiper-pagination {
          bottom: 4px !important;
        }
        .our-team-swiper .swiper-pagination-bullet {
          background: #ff3f5d;
          opacity: 0.45;
          width: 7px;
          height: 7px;
          transition: all 0.3s ease;
        }
        .our-team-swiper .swiper-pagination-bullet-active {
          background: #ff3f5d;
          opacity: 1;
          width: 22px;
          border-radius: 999px;
        }
      `}</style>
    </section>
  );
}
