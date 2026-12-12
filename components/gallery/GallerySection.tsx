"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { PiFlowerLotusDuotone, PiSparkleDuotone } from "react-icons/pi";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "botanical-clay-facial",
    title: "Botanical Clay & Rose Facial",
    category: "Facial Rituals",
    duration: "75 Mins",
    description:
      "Purifying mineral clay mask brushed gently with organic rosewater hydrosol for luminous skin.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "orchid-serenity-massage",
    title: "Orchid & Warm Oil Sanctuary",
    category: "Bodywork",
    duration: "90 Mins",
    description:
      "Restorative full-body Swedish massage infused with white orchid essence and warm botanical oils.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "frangipani-aromatherapy",
    title: "Candlelight Frangipani Escape",
    category: "Aromatherapy",
    duration: "90 Mins",
    description:
      "Sensory aromatherapy session surrounded by warm candlelight and cold-pressed essential oil elixirs.",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "basalt-hot-stone",
    title: "Volcanic Basalt Hot Stone Therapy",
    category: "Deep Tissue",
    duration: "90 Mins",
    description:
      "Smooth river stones warmed to perfection to melt deep muscular tension along the spine.",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "private-suite-rejuvenation",
    title: "Private Suite Holistic Renewal",
    category: "Luxury Suites",
    duration: "120 Mins",
    description:
      "Unhurried private sanctuary experience featuring herbal infusions, warm towels, and bespoke care.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "ayurvedic-herbal-poultice",
    title: "Ayurvedic Herbal Poultice Ritual",
    category: "Ayurveda",
    duration: "90 Mins",
    description:
      "Steamed muslin bundles filled with healing botanicals pressed rhythmically to soothe tired muscles.",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=85",
  },
];

const luxuryEase = [0.22, 1, 0.36, 1] as const;

export default function SpaGridGallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem =
    selectedIndex !== null ? galleryItems[selectedIndex] : null;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % galleryItems.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + galleryItems.length) % galleryItems.length
    );
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#FFFAF6] py-16 sm:py-20 lg:py-24 text-[#79545B]"
    >
      {/* Subtle Ambient Background Glows */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.28, 0.48, 0.28],
          x: [0, 24, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#E8C5C5]/40 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.22, 0.42, 0.22],
          x: [0, -24, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#C98F98]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* 3x2 CLEAN EDITORIAL GALLERY GRID (Matches Reference Layout) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.09,
              },
            },
          }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 26, scale: 0.97 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.7, ease: luxuryEase },
                },
              }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[16/11] cursor-pointer overflow-hidden rounded-[22px] border border-[#E8C5C5]/80 bg-[#F8EFE8] shadow-[0_14px_35px_-16px_rgba(121,84,91,0.18)] transition-all duration-500 hover:border-[#C98F98] hover:shadow-[0_24px_50px_-14px_rgba(121,84,91,0.28)]"
            >
              {/* Top Gradient Accent Reveal on Hover */}
              <div className="pointer-events-none absolute top-0 right-0 left-0 z-20 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#ff3f5d] via-[#C98F98] to-[#C5A16D] transition-transform duration-500 group-hover:scale-x-100" />

              {/* Main Spa Image with Smooth Hover Scale */}
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Subtle Warm Gradient Vignette (Appears smoothly on hover so clean photo shines by default) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#79545B]/85 via-[#79545B]/25 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* INTERACTIVE LIGHTBOX MODAL WITH PREV/NEXT */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#79545B]/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.45, ease: luxuryEase }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-[#E8C5C5] bg-[#FFFAF6] shadow-2xl"
            >
              {/* Close Button */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C5C5] bg-[#FFFFFF]/95 text-[#79545B] shadow-md transition-colors hover:border-[#ff3f5d] hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
              >
                <X className="h-5 w-5" />
              </motion.button>

              {/* Lightbox Image Stage */}
              <div className="relative h-[320px] w-full bg-[#F8EFE8] sm:h-[460px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedItem.id}
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.4, ease: luxuryEase }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-4 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFFFF]/50 bg-[#FFFFFF]/85 text-[#79545B] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute top-1/2 right-4 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFFFF]/50 bg-[#FFFFFF]/85 text-[#79545B] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-[#ff3f5d] hover:text-[#FFFFFF]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}