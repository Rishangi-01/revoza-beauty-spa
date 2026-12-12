
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  UserRound,
  MessageCircle,
  ChevronRight,
  Search,
  Tag,
  Heart,
  Sparkles,
  Quote,
  BookOpen,
  Leaf,
  MoveUpRight,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

const recentBlogs = [
  {
    title: "The Art of Relaxation: Finding Your Inner Peace",
    date: "December 12, 2026",
    image: "/images/about-treatment.jpg",
    href: "/blog/art-of-relaxation",
  },
  {
    title: "Unlock the Secret to Naturally Glowing Skin",
    date: "December 10, 2026",
    image: "/images/beauty-1.jpg",
    href: "/blog/naturally-glowing-skin",
  },
  {
    title: "Self-Care Is Not a Luxury, It's a Lifestyle",
    date: "December 08, 2026",
    image: "/images/about-relax.jpg",
    href: "/blog/self-care-lifestyle",
  },
  {
    title: "Benefits of Aromatherapy for Your Mind & Body",
    date: "December 05, 2026",
    image: "/images/about-1.avif",
    href: "/blog/aromatherapy-benefits",
  },
];

const categories = [
  { name: "Spa & Wellness", count: "08" },
  { name: "Beauty & Skincare", count: "12" },
  { name: "Self Care", count: "06" },
  { name: "Healthy Lifestyle", count: "09" },
  { name: "Massage Therapy", count: "05" },
];

const tags = [
  "Spa",
  "Wellness",
  "Relaxation",
  "Skincare",
  "Massage",
  "Self Care",
  "Beauty",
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
      staggerChildren: 0.12,
    },
  },
};

export default function BlogDetailSec() {
  return (
    <section className="relative bg-[#FFFAF6] py-12 sm:py-16 lg:py-20">

      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-8 px-4 sm:px-7 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 lg:px-10 xl:grid-cols-[320px_minmax(0,1fr)]">

        {/* ======================================
             LEFT STICKY ASIDE
        ====================================== */}

        <aside className="relative z-20 w-full space-y-6 lg:sticky lg:top-24 lg:self-start">

          {/* RECENT BLOGS */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[20px] border border-[#E8C5C5]/40 bg-[#F8EFE8] shadow-[0_8px_30px_rgba(121,84,91,0.04)]"
          >

            <div className="flex items-center justify-between bg-[#ff3f5d] px-5 py-4">
              <h3 className="text-[14px] font-semibold text-white">
                Recent Blogs
              </h3>

              <BookOpen size={17} className="text-[#E8C5C5]" />
            </div>

            <div className="space-y-4 p-4">

              {recentBlogs.map((blog, index) => (
                <Link
                  href={blog.href}
                  key={blog.title}
                  className="group flex items-center gap-3 border-b border-[#A79589]/20 pb-4 last:border-none last:pb-0"
                >

                  <div className="relative h-[72px] w-[76px] shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      sizes="76px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h4 className="line-clamp-2 text-[11px] font-semibold leading-[1.6] text-[#79545B] transition-colors duration-300 group-hover:text-[#ff3f5d]">
                      {blog.title}
                    </h4>

                    <span className="mt-2 block text-[9px] text-[#A79589]">
                      {blog.date}
                    </span>

                  </div>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-[#A79589] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff3f5d]"
                  />

                </Link>
              ))}

            </div>
          </motion.div>

          {/* CONTACT CTA */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative min-h-[235px] overflow-hidden rounded-[20px] bg-[#79545B]"
          >

            <Image
              src="/images/about-relax.jpg"
              alt="Relaxing spa experience"
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#24191B]/75 via-[#24191B]/45 to-[#24191B]/80" />

            <div className="relative z-10 flex min-h-[235px] flex-col p-5">

              <Sparkles size={24} className="text-[#E8C5C5]" />

              <h3 className="mt-4 text-[17px] font-semibold text-white">
                Need a Moment for Yourself?
              </h3>

              <p className="mt-2 text-[11px] leading-[1.8] text-white/80">
                Discover the perfect spa experience and give your
                body the relaxation it deserves.
              </p>

              <Link
                href="/contact-us"
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[10px] font-bold text-[#79545B] transition-all duration-300 hover:bg-[#ff3f5d] hover:text-white"
              >

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8EFE8] text-[#79545B]">
                  <ArrowUpRight size={16} />
                </span>

                Book Appointment

              </Link>

            </div>

          </motion.div>

        </aside>

        {/* ======================================
              RIGHT BLOG DETAILS CONTENT
        ====================================== */}

        <article className="min-w-0">

          {/* BLOG HERO IMAGE */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative h-[280px] overflow-hidden rounded-[20px] bg-[#F8EFE8] sm:h-[380px] lg:h-[440px]"
          >

            <Image
              src="/images/about-treatment.jpg"
              alt="The art of relaxation spa treatment"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />

          </motion.div>

          {/* BLOG META INFORMATION */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3"
          >

          </motion.div>

          {/* BLOG TITLE */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-3"
          >

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#ff3f5d]">
              Spa & Wellness Journal
            </span>

            <h1 className="mt-3 text-[30px] font-semibold leading-[1.2] tracking-tight text-[#30272A] sm:text-[38px] lg:text-[42px]">
              The Art of Relaxation:{" "}
              <span className="text-[#ff3f5d]">
                Finding Your Inner Peace
              </span>
            </h1>

            <p className="mt-3 text-[13px] leading-[2] text-[#A79589] sm:text-[14px]">
              Discover how mindful relaxation, soothing spa rituals,
              and thoughtful self-care practices can help restore
              your natural energy and bring balance to your everyday life.
            </p>

          </motion.div>

          {/* BLOG DESCRIPTION */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-5 space-y-5"
          >

            <motion.p
              variants={fadeUp}
              className="text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]"
            >
              In our busy everyday lives, finding a moment of peace
              can sometimes feel impossible. Between work, responsibilities,
              and daily routines, we often forget to take care of the most
              important person — ourselves. Relaxation is not simply
              about taking a break; it is about creating a healthy
              connection between your mind, body, and soul.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]"
            >
              At Revoza, we believe that wellness begins with small
              moments of mindful self-care. A calming massage, a peaceful
              environment, natural skincare, and the gentle fragrance
              of essential oils can create a beautiful experience
              that allows you to reconnect with yourself.
            </motion.p>

          </motion.div>

          {/* CONTENT HEADING 1 */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-6"
          >

            <h2 className="text-[23px] font-semibold text-[#30272A] sm:text-[29px]">
              Why Relaxation Is Important for Your Well-Being
            </h2>

            <p className="mt-4 text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]">
              Relaxation plays an essential role in maintaining a
              balanced lifestyle. Giving yourself time to slow down
              helps you feel refreshed, more focused, and connected
              with your personal well-being. Regular self-care
              routines can become a meaningful part of a healthier
              everyday lifestyle.
            </p>

          </motion.div>

          {/* CONTENT HEADING 2 */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-6"
          >

            <h2 className="text-[23px] font-semibold text-[#30272A] sm:text-[29px]">
              Simple Ways to Create Your Own Relaxation Ritual
            </h2>

            <p className="mt-4 text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]">
              You do not need a complicated routine to enjoy the
              benefits of self-care. Simple daily habits can make
              a meaningful difference in how you feel.
            </p>

          </motion.div>

          {/* TIPS LIST */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 space-y-4"
          >

            {[
              {
                title: "Enjoy a Peaceful Environment",
                text: "Create a comfortable space with soft lighting, soothing music, and calming fragrances.",
              },
              {
                title: "Make Time for Self-Care",
                text: "Set aside a little time every day to focus on yourself and your personal well-being.",
              },
              {
                title: "Experience Relaxing Spa Treatments",
                text: "Enjoy professional spa therapies designed to help you unwind and feel refreshed.",
              },
              {
                title: "Practice Mindful Living",
                text: "Slow down, take a deep breath, and appreciate the little moments throughout your day.",
              },
            ].map((item, index) => (
              <motion.div
                // variants={fadeUp}
                key={item.title}
                whileHover={{ x: 5 }}
                className="group flex items-start gap-4 rounded-xl border border-[#E8C5C5]/30 bg-[#F8EFE8] p-4 transition-all duration-300 hover:bg-white hover:shadow-[0_8px_25px_rgba(121,84,91,0.06)] sm:p-5"
              >

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#ff3f5d] transition-all duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                  <span className="text-[11px] font-bold">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-[13px] font-semibold text-[#79545B]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.9] text-[#A79589]">
                    {item.text}
                  </p>
                </div>

              </motion.div>
            ))}

          </motion.div>

          {/* QUOTE BOX */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mt-10 overflow-hidden rounded-[18px] bg-[#ff3f5d] p-6 sm:p-8"
          >

            <Quote
              size={45}
              className="absolute right-6 top-5 text-white/10"
            />

            <div className="relative z-10">

              <Quote size={28} className="text-[#fff]" />

              <p className="mt-4 max-w-[650px] text-[17px] font-medium italic leading-[1.8] text-white sm:text-[21px]">
                "Taking time for yourself is not a luxury.
                It is an essential part of living a beautiful,
                balanced and healthy life."
              </p>

              <div className="mt-5 h-[2px] w-12 bg-[#fff]" />

              <span className="mt-3 block text-[10px] font-semibold tracking-wide text-[#E8C5C5]">
                REVOZA WELLNESS PHILOSOPHY
              </span>

            </div>

          </motion.div>

          {/* FINAL DESCRIPTION */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-8"
          >

            <h2 className="text-[23px] font-semibold text-[#30272A] sm:text-[28px]">
              Make Your Wellness a Priority
            </h2>

            <p className="mt-3 text-[12px] leading-[2.1] text-[#82756E] sm:text-[13px]">
              Your wellness journey deserves attention, care, and
              consistency. Whether you choose a soothing massage,
              a refreshing facial, or simply a peaceful moment
              for yourself, every little step matters.
              At Revoza, we are here to make those moments
              more special with thoughtful care and personalized
              spa experiences.
            </p>

          </motion.div>

        </article>

      </div>
    </section>
  );
}
