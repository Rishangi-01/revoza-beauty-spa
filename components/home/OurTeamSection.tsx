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
import {
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { GiLotus } from "react-icons/gi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  certification: string;
  image: string;
  bio: string;
  socials: {
    instagram?: string;
    linkedin?: string;
  };
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "01",
    name: "Aarohi Deshmukh",
    role: "Lead Holistic Esthetician",
    specialty: "Botanical Sculpting & Lymphatic Facials",
    experience: "12+ Yrs",
    certification: "CIDESCO Certified",
    image: "/images/emily-carter.webp",
    bio: "Specializes in organic cellular renewal and non-invasive facial contour rituals.",
    socials: {
      instagram: "#",
      linkedin: "#",
    },
  },
  {
    id: "02",
    name: "Nandini Verma",
    role: "Senior Ayurveda Specialist",
    specialty: "Abhyanga & Warm Herbal Compress",
    experience: "14+ Yrs",
    certification: "BAMS Holistic",
    image: "/images/olivia-bennett.webp",
    bio: "Blends classical Ayurvedic marma therapy with modern deep-relaxation bodywork.",
    socials: {
      instagram: "#",
      linkedin: "#",
    },
  },
  {
    id: "03",
    name: "Kavya Menon",
    role: "Master Aromatherapist",
    specialty: "Custom Essential Oil Blending",
    experience: "9+ Yrs",
    certification: "NAHA Clinical",
    image: "/images/daniel-brooks.webp",
    bio: "Formulates bespoke botanical infusions tailored to nervous system restoration.",
    socials: {
      instagram: "#",
      linkedin: "#",
    },
  },
  {
    id: "04",
    name: "Rhea Malhotra",
    role: "Deep Tissue & Reflexology Lead",
    specialty: "Myofascial Release & Hot Stone",
    experience: "11+ Yrs",
    certification: "ITEC Master",
    image: "/images/andrew-mitchell.webp",
    bio: "Focuses on chronic tension relief, postural alignment, and restorative circulation.",
    socials: {
      instagram: "#",
      linkedin: "#",
    },
  },
  {
    id: "05",
    name: "Rhea Malhotra",
    role: "Deep Tissue & Reflexology Lead",
    specialty: "Myofascial Release & Hot Stone",
    experience: "11+ Yrs",
    certification: "ITEC Master",
    image: "/images/andrew-mitchell.webp",
    bio: "Focuses on chronic tension relief, postural alignment, and restorative circulation.",
    socials: {
      instagram: "#",
      linkedin: "#",
    },
  },
];

export default function OurTeamSection() {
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium tracking-wide text-[#ff3f5d] shadow-2xs mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff3f5d]" />
              Our Experts
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] tracking-tight text-[#2B1E20]">
              Meet our dedicated{" "}
              <span className="text-[#ff3f5d] font-normal">wellness</span>{" "}
              <span className="text-[#ff3f5d]">specialists</span>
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
              Our certified therapists and holistic practitioners bring years of
              intuitive touch, botanical mastery, and personalized care to every
              session.
            </p>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 mr-1">
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous team member"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFFFF] text-[#ff3f5d] transition-all duration-300 hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next team member"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFFFF] text-[#ff3f5d] transition-all duration-300 hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <a
                href="#book-specialist"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ff3f5d] pl-2 pr-6 py-2 text-sm font-medium text-[#FFFFFF] transition-all duration-300 hover:bg-[#79545B] shadow-xs"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#ff3f5d] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#79545B]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span>Book a Specialist</span>
              </a>
            </div>
          </motion.div>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 2000, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="our-team-swiper pb-14 overflow-hidden max-w-[1250px]"
        >
          {TEAM_MEMBERS.map((member, index) => (
            <SwiperSlide key={member.id} className="h-auto">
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
                  <div className="px-1.5">
                    <p className="text-xs font-medium text-[#ff3f5d] tracking-wide mb-1">
                      {member.role}
                    </p>
                    <h3 className="text-lg font-semibold text-[#2B1E20] group-hover:text-[#ff3f5d] transition-colors">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A79589]">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>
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