
"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Cookie,
  Database,
  Mail,
  FileText,
  ArrowUpRight,
} from "lucide-react";

const policySections = [
  {
    number: "01",
    title: "Information We Collect",
    icon: UserRound,
    content:
      "We may collect personal information such as your name, email address, phone number, and other details when you contact us, book an appointment, or use our website.",
  },
  {
    number: "02",
    title: "How We Use Your Information",
    icon: Database,
    content:
      "Your information helps us manage appointments, respond to enquiries, improve our services, share relevant updates, and provide you with a better experience.",
  },
  {
    number: "03",
    title: "Data Protection",
    icon: LockKeyhole,
    content:
      "We take reasonable security measures to protect your personal information against unauthorized access, misuse, alteration, or disclosure.",
  },
  {
    number: "04",
    title: "Cookies & Tracking",
    icon: Cookie,
    content:
      "Our website may use cookies and similar technologies to improve website functionality, understand visitor activity, and enhance your browsing experience.",
  },
  {
    number: "05",
    title: "Sharing of Information",
    icon: ShieldCheck,
    content:
      "We do not sell your personal information. Information may only be shared with trusted service providers when necessary to operate our services or comply with legal obligations.",
  },
  {
    number: "06",
    title: "Your Privacy Rights",
    icon: FileText,
    content:
      "You may contact us to request access to, correction of, or deletion of your personal information, subject to applicable legal requirements.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function PrivacyPolicySection() {
  return (
    <section className="relative overflow-hidden bg-[#FFFAF6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 w-full">
      {/* Soft background decoration */}
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-[#E8C5C5]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#C5A16D]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mb-12 text-center sm:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-white/80 px-4 py-2">
            <ShieldCheck size={15} className="text-[#ff3f5d]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#79545B]">
              Your Privacy Matters
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-tight text-[#79545B] sm:text-5xl lg:text-6xl">
            Privacy <span className="italic text-[#ff3f5d]">Policy</span>
          </h1>

          <div className="mx-auto my-6 h-[2px] w-16 rounded-full bg-[#C5A16D]" />

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[#A79589] sm:text-base">
            Your trust means everything to us. Learn how we collect, use, and
            protect your personal information while you enjoy our services.
          </p>
        </motion.div>

        {/* Intro */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-8 rounded-2xl border border-[#E8C5C5]/70 bg-white p-6 shadow-[0_12px_40px_rgba(121,84,91,0.05)] sm:p-8"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d]">
              <LockKeyhole size={20} />
            </div>
            <h2 className="font-serif text-xl font-semibold text-[#79545B] sm:text-2xl">
              Your Privacy, Our Priority
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#A79589] sm:text-base">
            At Revoza, we respect your privacy and are committed to protecting
            your personal information. This Privacy Policy explains how we
            handle information collected through our website and services.
            By using our website, you acknowledge this policy.
          </p>
        </motion.div>

        {/* Policy content */}
        <div className="space-y-4">
          {policySections.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className="group rounded-2xl border border-[#E8C5C5]/60 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C98F98] hover:shadow-[0_15px_35px_rgba(121,84,91,0.08)] sm:p-7"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="pt-1 font-serif text-lg text-[#C5A16D]">
                    {item.number}
                  </span>

                  <div className="flex-1">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d] transition-colors duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                        <Icon size={19} strokeWidth={1.7} />
                      </div>

                      <h3 className="font-serif text-lg font-semibold text-[#79545B] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-7 text-[#A79589] sm:text-base">
                      {item.content}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
