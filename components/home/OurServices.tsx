"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";

import {
  ArrowUpRight,
  Hand,
  Sparkles,
  Flower2,
  Heart,
  Waves,
  Leaf,
} from "lucide-react";

import "swiper/css";

const services = [
  {
    number: "02",
    title: "Hot Stone Therapy",
    description:
      "Warm stones are gently placed on key points of the body to relax muscles.",
    image: "/images/beauty-1.jpg",
    icon: Hand,
    href: "/services/hot-stone-therapy",
  },
  {
    number: "03",
    title: "Facial Skin Treatment",
    description:
      "Revitalize your skin with nourishing facial therapies that cleanse & hydrate.",
    image: "/images/about-treatment.jpg",
    icon: Sparkles,
    href: "/services/facial-treatment",
  },
  {
    number: "04",
    title: "Swedish Massage",
    description:
      "Gentle yet effective massage that enhances blood flow, relieves stress.",
    image: "/images/about-1.avif",
    icon: Waves,
    href: "/services/swedish-massage",
  },
  {
    number: "05",
    title: "Deep Tissue Massage",
    description:
      "Target tense muscles and improve comfort with therapeutic deep tissue massage.",
    image: "/images/about-relax.jpg",
    icon: Flower2,
    href: "/services/deep-tissue-massage",
  },
  {
    number: "06",
    title: "Aromatherapy",
    description:
      "Experience calming essential oils and gentle techniques for complete relaxation.",
    image: "/images/beauty-1.jpg",
    icon: Leaf,
    href: "/services/aromatherapy",
  },
  {
    number: "07",
    title: "Body Wellness",
    description:
      "Restore your natural balance with personalized body wellness treatments.",
    image: "/images/about-1.avif",
    icon: Heart,
    href: "/services/body-wellness",
  },
];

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

export default function OurServices() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-12"
    >
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#E8C5C5]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C5A16D]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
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
            className="lg:col-span-7"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-[#A79589]/30 bg-white/50 px-4 py-2 text-[11px] font-semibold tracking-wide text-[#79545B]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff3f5d]" />
              Our Services
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 max-w-[580px] text-[36px] font-semibold leading-[1.16] tracking-[-1.5px] text-[#292321] sm:text-5xl lg:text-[50px]"
            >
              Discover our luxurious spa{" "}
              <span className="text-[#ff3f5d]">and our services</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-5"
          >
            <p className="max-w-[520px] text-[14px] leading-[1.9] text-[#82756E] sm:text-[15px]">
              From soothing massages to revitalizing facial treatments, our
              services are designed to enhance relaxation, promote healthy skin,
              and improve overall well-being.
            </p>

            <Link
              href="/services"
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#ff3f5d] py-1.5 pl-1.5 pr-6 text-[13px] font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#79545B] hover:shadow-xl"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#79545B] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
              View All Services
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9 }}
          className="services-slider mt-14 lg:mt-16"
        >
          <Swiper
            modules={[Autoplay, A11y]}
            spaceBetween={22}
            slidesPerView={1}
            speed={850}
            loop={true}
            grabCursor={true}
            watchOverflow={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.3,
                spaceBetween: 18,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 22,
              },
            }}
            className="overflow-hidden max-w-[1250px]"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <SwiperSlide key={service.number}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.35 }}
                    className="service-card group relative min-h-[360px] overflow-hidden rounded-[20px] border border-white/80 bg-[#F8EFE8] p-7 shadow-[0_8px_30px_rgba(121,84,91,0.04)] sm:min-h-[365px] sm:p-8"
                  >
                    <div className="service-image absolute bottom-[-1px] right-[-1px] z-0 h-[46%] w-[49%] overflow-hidden rounded-tl-[50%] rounded-br-[19px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:inset-0 group-hover:h-full group-hover:w-full group-hover:rounded-[19px]">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 33vw"
                        className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#211916]/75 via-[#211916]/35 to-[#211916]/20 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    </div>

                    <div className="relative z-10 flex min-h-[300px] flex-col">
                      <span className="text-[15px] font-bold tracking-wide text-[#292321] transition-colors duration-500 group-hover:text-white">
                        {service.number}
                      </span>

                      <div className="my-5 h-px w-full bg-[#A79589]/30 transition-colors duration-500 group-hover:bg-white/30" />

                      <h3 className="max-w-[280px] text-[16px] font-semibold text-[#292321] transition-colors duration-500 group-hover:text-white sm:text-[17px]">
                        {service.title}
                      </h3>

                      <p className="mt-2 max-w-[290px] text-[13px] leading-[1.8] text-[#82756E] transition-colors duration-500 group-hover:text-white/90">
                        {service.description}
                      </p>

                      <div className="mt-auto flex items-end justify-between pt-8">
                        <Icon
                          size={39}
                          strokeWidth={1.5}
                          className="text-[#79545B] transition-all duration-500 group-hover:scale-110 group-hover:text-white"
                        />

                        <Link
                          href={service.href}
                          aria-label={`Explore ${service.title}`}
                          className="flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-white text-[#79545B] opacity-0 shadow-lg transition-all duration-500 hover:bg-[#ff3f5d] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <ArrowUpRight size={19} />
                        </Link>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 z-20 h-[3px] w-0 bg-gradient-to-r from-[#ff3f5d] to-[#C5A16D] transition-all duration-700 group-hover:w-full" />
                  </motion.article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
