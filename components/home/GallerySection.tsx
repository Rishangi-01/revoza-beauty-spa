"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
  EffectCoverflow,
} from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
  Sparkles,
  Camera,
} from "lucide-react";
import { PiFlowerLotusDuotone, PiSparkleDuotone } from "react-icons/pi";

// Import Swiper styles (ensure these are imported in your global CSS or component)
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

interface GalleryItem {
  id: string;
  title: string;
  category: "Rituals" | "Sanctuary" | "Botanicals" | "Suites";
  subtitle: string;
  duration: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "candlelight-massage",
    title: "Candlelight Aromatherapy Ritual",
    category: "Rituals",
    subtitle: "Warm essential oil infusion & holistic cranial release",
    duration: "90 Mins",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "private-suite",
    title: "Rosewater Couples Sanctuary",
    category: "Suites",
    subtitle: "Private cedarwood soaking tub & twilight relaxation lounge",
    duration: "120 Mins",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "botanical-elixirs",
    title: "Cold-Pressed Botanical Alchemy",
    category: "Botanicals",
    subtitle: "Hand-blended organic clays, rosehip oils & herbal compresses",
    duration: "Organic Lab",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "glow-facial",
    title: "Luminous Rose Quartz Facial",
    category: "Rituals",
    subtitle: "Lymphatic sculpting massage with pure damask rose hydrosol",
    duration: "75 Mins",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "thermal-lounge",
    title: "Serenity Steam & Tea Atrium",
    category: "Sanctuary",
    subtitle: "Eucalyptus mist sanctuary with artisanal hibiscus infusions",
    duration: "Complimentary",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "hot-stone",
    title: "Warm Basalt Stone Therapy",
    category: "Rituals",
    subtitle: "Deep muscular tension release with volcanic river stones",
    duration: "90 Mins",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85",
  },
];

const categories = ["All", "Rituals", "Sanctuary", "Botanicals", "Suites"] as const;
type CategoryFilter = (typeof categories)[number];

const luxuryEase = [0.22, 1, 0.36, 1] as const;

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#FFFAF6] py-20 lg:py-28 text-[#79545B]"
    >
      {/* Ambient Floating Silk Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.32, 0.55, 0.32],
          x: [0, 30, 0],
          y: [0, -25, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-12 h-[26rem] w-[26rem] rounded-full bg-[#E8C5C5]/45 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.16, 1],
          opacity: [0.25, 0.45, 0.25],
          x: [0, -28, 0],
          y: [0, 28, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-32 right-8 h-[28rem] w-[28rem] rounded-full bg-[#C98F98]/25 blur-3xl"
      />

      {/* Rotating Botanical Lotus Watermark */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-14 right-12 hidden text-[#E8C5C5]/45 lg:block"
      >
        <PiFlowerLotusDuotone className="h-48 w-48" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* TOP HEADER & CATEGORY FILTER PILLS */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: luxuryEase }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E8C5C5] bg-[#FFFFFF] px-4 py-1.5 shadow-[0_4px_20px_-6px_rgba(121,84,91,0.12)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff3f5d] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff3f5d]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#79545B]">
                Visual Sanctuary Tour
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.1, ease: luxuryEase }}
              className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#79545B] sm:text-5xl"
            >
              Glimpses into our{" "}
              <span className="relative inline-block font-normal italic text-[#C98F98]">
                tranquil world
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.45, ease: luxuryEase }}
                  className="absolute -bottom-1 left-0 h-[2.5px] w-full origin-left bg-gradient-to-r from-[#ff3f5d] via-[#C5A16D] to-transparent"
                />
              </span>
            </motion.h2>
          </div>

          {/* Interactive Shared-Layout Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2, ease: luxuryEase }}
            className="flex flex-wrap items-center gap-2 rounded-full border border-[#E8C5C5] bg-[#F8EFE8] p-1.5"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveSlideIndex(0);
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-[#FFFFFF]"
                      : "text-[#79545B] hover:text-[#ff3f5d]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeGalleryFilter"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 26,
                      }}
                      className="absolute inset-0 rounded-full bg-[#79545B] shadow-[0_6px_16px_-4px_rgba(121,84,91,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff3f5d]" />
                    )}
                    {cat}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* SWIPER 3D COVERFLOW CAROUSEL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, delay: 0.15, ease: luxuryEase }}
          className="relative mt-12 lg:mt-16"
        >
          <Swiper
            key={selectedCategory}
            modules={[Autoplay, Navigation, Pagination, EffectCoverflow]}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop={filteredItems.length > 2}
            slidesPerView={1.15}
            spaceBetween={24}
            speed={850}
            autoplay={{
              delay: 4200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            coverflowEffect={{
              rotate: 8,
              stretch: 0,
              depth: 120,
              modifier: 1.4,
              slideShadows: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.55,
                spaceBetween: 28,
              },
              1024: {
                slidesPerView: 2.35,
                spaceBetween: 36,
              },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveSlideIndex(swiper.realIndex);
            }}
            className="!overflow-visible pb-6"
          >
            {filteredItems.map((item, idx) => (
              <SwiperSlide key={item.id}>
                {({ isActive }) => (
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.45, ease: luxuryEase }}
                    onClick={() => setLightboxItem(item)}
                    className={`group relative cursor-pointer overflow-hidden rounded-[28px] border-2 bg-[#F8EFE8] transition-all duration-500 ${
                      isActive
                        ? "border-[#C98F98] shadow-[0_28px_65px_-18px_rgba(121,84,91,0.32)]"
                        : "border-[#E8C5C5]/80 opacity-85 shadow-[0_16px_40px_-18px_rgba(121,84,91,0.16)] hover:opacity-100"
                    }`}
                  >
                    {/* Top Gradient Shimmer Line */}
                    <div className="absolute top-0 right-0 left-0 z-20 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#ff3f5d] via-[#C98F98] to-[#C5A16D] transition-transform duration-500 group-hover:scale-x-100" />

                    {/* Image Container with Smooth Zoom */}
                    <div className="relative h-[380px] w-full overflow-hidden sm:h-[440px]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      {/* Warm Candlelight Plum Vignette */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#79545B]/85 via-[#79545B]/20 to-transparent transition-opacity duration-500 group-hover:opacity-95" />

                      {/* Top Floating Badges */}
                      <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFFFF]/50 bg-[#FFFFFF]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#79545B] backdrop-blur-md">
                          <PiSparkleDuotone className="h-3.5 w-3.5 text-[#ff3f5d]" />
                          {item.category}
                        </span>

                        {/* Expand Lightbox Trigger Button */}
                        <motion.span
                          whileHover={{ scale: 1.12, rotate: 90 }}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/50 bg-[#FFFFFF]/85 text-[#79545B] shadow-md backdrop-blur-md transition-colors duration-300 group-hover:border-[#ff3f5d] group-hover:bg-[#ff3f5d] group-hover:text-[#FFFFFF]"
                        >
                          <Expand className="h-4 w-4" />
                        </motion.span>
                      </div>

                      {/* Bottom Editorial Caption Glass Overlay */}
                      <div className="absolute right-4 bottom-4 left-4 z-10 rounded-2xl border border-[#FFFFFF]/30 bg-[#FFFFFF]/92 p-4 backdrop-blur-md transition-all duration-300 group-hover:bg-[#FFFFFF] sm:p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#C5A16D]">
                            0{idx + 1} · {item.duration}
                          </span>
                          <span className="text-[11px] font-semibold text-[#ff3f5d] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            View Fullscreen →
                          </span>
                        </div>

                        <h3 className="mt-1 font-serif text-xl font-semibold text-[#79545B] transition-colors group-hover:text-[#ff3f5d]">
                          {item.title}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-xs text-[#A79589]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* CUSTOM NAVIGATION & PROGRESS BAR FOOTER */}
          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#E8C5C5] bg-[#F8EFE8]/85 px-6 py-4 sm:flex-row">
            {/* Slide Counter & Interactive Dots */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#79545B]">
                <Camera className="h-4 w-4 text-[#C5A16D]" />
                <span className="font-mono">
                  0{(activeSlideIndex % filteredItems.length) + 1} / 0
                  {filteredItems.length}
                </span>
              </div>

              <div className="h-4 w-px bg-[#E8C5C5]" />

              <div className="flex items-center gap-2">
                {filteredItems.map((item, idx) => {
                  const active = idx === activeSlideIndex % filteredItems.length;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => swiperRef.current?.slideToLoop(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? "w-7 bg-[#ff3f5d]"
                          : "w-2 bg-[#C98F98]/50 hover:bg-[#C98F98]"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Prev / Next Tactile Controls */}
            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.07, x: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous gallery photo"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFFFF] text-[#79545B] shadow-2xs transition-colors hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.07, x: 2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next gallery photo"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFFFF] text-[#79545B] shadow-2xs transition-colors hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FULLSCREEN ANIMATED LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#79545B]/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.45, ease: luxuryEase }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[30px] border border-[#E8C5C5] bg-[#FFFAF6] shadow-2xl"
            >
              {/* Close Button */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFFFF]/95 text-[#79545B] shadow-lg transition-colors hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
              >
                <X className="h-5 w-5" />
              </motion.button>

              <div className="relative h-[340px] w-full bg-[#F8EFE8] sm:h-[480px]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:px-8">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F8EFE8] px-3 py-1 text-xs font-semibold text-[#C5A16D]">
                      <Sparkles className="h-3.5 w-3.5 text-[#ff3f5d]" />
                      {lightboxItem.category}
                    </span>
                    <span className="text-xs font-medium text-[#A79589]">
                      · {lightboxItem.duration}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#79545B]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A79589]">
                    {lightboxItem.subtitle}
                  </p>
                </div>

                <motion.a
                  href="#contact"
                  onClick={() => setLightboxItem(null)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff3f5d] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] shadow-[0_12px_26px_-6px_rgba(255,63,93,0.48)] transition-colors hover:bg-[#e63551]"
                >
                  Reserve This Ritual
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}