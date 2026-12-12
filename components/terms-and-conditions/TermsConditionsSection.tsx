
"use client";

import { motion } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  CreditCard,
  CalendarDays,
  Heart,
  AlertCircle,
} from "lucide-react";

const terms = [
  {
    number: "01",
    title: "Acceptance of Terms",
    icon: FileText,
    content:
      "By accessing our website or booking any of our wellness and beauty services, you agree to these Terms & Conditions. Please read them carefully before using our services.",
  },
  {
    number: "02",
    title: "Appointments & Bookings",
    icon: CalendarDays,
    content:
      "All appointments are subject to availability. We recommend booking in advance to secure your preferred date and time. Please provide accurate contact information while making a reservation.",
  },
  {
    number: "03",
    title: "Cancellation Policy",
    icon: AlertCircle,
    content:
      "If you need to cancel or reschedule an appointment, please inform us in advance. Late cancellations and missed appointments may be subject to applicable charges as communicated at the time of booking.",
  },
  {
    number: "04",
    title: "Payments & Pricing",
    icon: CreditCard,
    content:
      "All service prices are subject to change without prior notice. Payments must be completed according to the payment terms communicated during booking. Any applicable taxes or additional charges will be disclosed.",
  },
  {
    number: "05",
    title: "Health & Safety",
    icon: Heart,
    content:
      "Please inform our team about any allergies, skin sensitivities, medical conditions, or other relevant concerns before receiving a treatment. Our services are intended for wellness and beauty purposes and are not a substitute for professional medical advice.",
  },
  {
    number: "06",
    title: "Privacy & Personal Information",
    icon: ShieldCheck,
    content:
      "We respect your privacy and handle your personal information responsibly. Information shared with us is used to manage appointments, provide services, and improve your overall experience.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function TermsConditionsSection() {
  return (
    <section className="relative overflow-hidden bg-[#FFFAF6] px-4 py-20 sm:px-6 lg:px-8 lg:py-28 w-full">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#E8C5C5]/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#F8EFE8] blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mb-14 text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C5C5] bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C98F98]">
            <FileText size={15} />
            Legal Information
          </span>

          <h2 className="font-serif text-4xl font-medium leading-tight text-[#79545B] sm:text-5xl lg:text-6xl">
            Terms &{" "}
            <span className="italic text-[#ff3f5d]">Conditions</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A79589] sm:text-base">
            Your comfort and trust matter to us. Please take a moment to
            understand the guidelines that help us provide you with a
            beautiful and seamless wellness experience.
          </p>

          <div className="mx-auto mt-7 h-[2px] w-20 rounded-full bg-gradient-to-r from-[#ff3f5d] to-[#C5A16D]" />
        </motion.div>

        {/* Terms Content */}
        <div className="space-y-4">
          {terms.map((term, index) => {
            const Icon = term.icon;

            return (
              <motion.div
                key={term.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.07,
                  ease: "easeOut",
                }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-[#E8C5C5]/60 bg-white p-6 shadow-[0_8px_30px_rgba(121,84,91,0.04)] transition-all duration-300 hover:border-[#C98F98]/60 hover:shadow-[0_15px_35px_rgba(121,84,91,0.09)] sm:p-8"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  {/* Number & Icon */}
                  <div className="flex shrink-0 flex-col items-center gap-3">
                    <span className="font-serif text-sm text-[#C5A16D]">
                      {term.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#C98F98] transition-all duration-300 group-hover:bg-[#ff3f5d] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="mb-3 font-serif text-xl font-semibold text-[#79545B] transition-colors duration-300 group-hover:text-[#ff3f5d] sm:text-2xl">
                      {term.title}
                    </h3>

                    <p className="text-sm leading-7 text-[#A79589] sm:text-base">
                      {term.content}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#ff3f5d] to-[#C5A16D] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
