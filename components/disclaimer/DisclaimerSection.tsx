
"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Info,
  Heart,
  Stethoscope,
  AlertCircle,
  FileText,
  ClipboardCheck,
} from "lucide-react";

const disclaimerSections = [
  {
    number: "01",
    title: "General Information",
    icon: Info,
    content:
      "The information provided on the Revoza website is for general informational and educational purposes only. While we strive to keep all information accurate and up to date, we make no guarantees regarding its completeness, reliability, or accuracy.",
  },
  {
    number: "02",
    title: "Professional Advice",
    icon: Stethoscope,
    content:
      "The content available on this website should not be considered a substitute for professional medical, skincare, dermatological, or other specialist advice. Always consult a qualified professional regarding your individual needs and concerns.",
  },
  {
    number: "03",
    title: "Treatment Results",
    icon: Heart,
    content:
      "Results from our beauty, skincare, and wellness treatments may vary from person to person depending on individual skin conditions, lifestyle, and other factors. We do not guarantee specific results from any treatment or service.",
  },
  {
    number: "04",
    title: "Website Usage",
    icon: ClipboardCheck,
    content:
      "You agree to use this website responsibly and only for lawful purposes. Revoza shall not be held responsible for any loss or damage resulting from the misuse of information, website content, or services provided through this platform.",
  },
  {
    number: "05",
    title: "Third-Party Links",
    icon: AlertCircle,
    content:
      "Our website may contain links to external websites or third-party resources for your convenience. We do not control or take responsibility for the content, accuracy, privacy practices, or services offered by these external websites.",
  },
  {
    number: "06",
    title: "Limitation of Liability",
    icon: ShieldCheck,
    content:
      "To the extent permitted by applicable law, Revoza shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of our website, information, or services.",
  },
  {
    number: "07",
    title: "Changes to This Disclaimer",
    icon: FileText,
    content:
      "We reserve the right to update, modify, or revise this Disclaimer at any time without prior notice. Any changes will become effective once published on this page. We encourage visitors to review this section periodically.",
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

export default function DisclaimerSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FFFAF6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

      {/* Background Decorations */}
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
              Important Information
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-tight text-[#79545B] sm:text-5xl lg:text-6xl">
            Website <span className="italic text-[#ff3f5d]">Disclaimer</span>
          </h1>

          <div className="mx-auto my-6 h-[2px] w-16 rounded-full bg-[#C5A16D]" />

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[#A79589] sm:text-base">
            Please read this Disclaimer carefully to understand the terms,
            limitations, and important information regarding our website,
            beauty treatments, and services.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-8 rounded-2xl border border-[#E8C5C5]/70 bg-white p-6 shadow-[0_12px_40px_rgba(121,84,91,0.05)] sm:p-8"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#ff3f5d]">
              <Info size={20} />
            </div>

            <h2 className="font-serif text-xl font-semibold text-[#79545B] sm:text-2xl">
              Important Notice
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#A79589] sm:text-base">
            At Revoza, we believe in transparency and providing clear
            information to our visitors. This Disclaimer outlines the
            limitations of information presented on our website and the
            responsibilities associated with using our website and services.
            By accessing this website, you acknowledge and agree to the
            terms mentioned below.
          </p>
        </motion.div>

        {/* Disclaimer Sections */}
        <div className="space-y-4">
          {disclaimerSections.map((item, index) => {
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
