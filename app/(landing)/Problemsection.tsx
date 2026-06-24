"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  AlertTriangle,
  Clock,
  CreditCard,
  MessageSquareX,
  FileX,
  Users2,
} from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    title: "Fraud & No-Shows",
    description:
      "Artists get ghosted after performing. Planners lose deposits to fake vendors. No protection, no recourse.",
    image: "/event16.png",
  },
  {
    icon: CreditCard,
    title: "Delayed & Failed Payments",
    description:
      "Chasing payments after events is exhausting. No escrow, no milestones, no guarantee you'll get paid.",
    image: "/event14.png",
  },
  {
    icon: MessageSquareX,
    title: "Broken Communication",
    description:
      "Coordinating across WhatsApp, calls, emails and spreadsheets leads to missed details and costly mistakes.",
    image: "/event13.png",
  },
  {
    icon: FileX,
    title: "No Contracts or Legal Cover",
    description:
      "Verbal agreements dominate the industry. When things go wrong, nobody has any legal protection.",
    image: "/art14.png",
  },
  {
    icon: Clock,
    title: "Wasted Time on Admin",
    description:
      "Hours spent on bookings, follow-ups, invoicing and scheduling — time stolen from your actual craft.",
    image: "/vendor2.png",
  },
  {
    icon: Users2,
    title: "No Trusted Vendor Network",
    description:
      "Finding reliable, verified vendors and talent is pure guesswork. One bad hire ruins an entire event.",
    image: "/event4.png",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProblemSection() {
  return (
    <section className="relative bg-[#0A0A0A] py-24 overflow-hidden">

      {/* Subtle red/dark ambient — signals "pain" */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full blur-[160px] opacity-[0.04] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #EF4444, transparent)" }}
      />

      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#EF4444] mb-4">
            The Problem
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            The entertainment industry{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #EF4444, #C2410C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              is broken
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Professionals across the entertainment economy lose time, money, and
            opportunities every day because the industry has no trusted operating
            infrastructure.
          </p>
        </motion.div>

        {/* Big image + stat banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden mb-16 h-[260px] sm:h-[320px] border border-[#2A2A2A]"
        >
          <Image
            src="/event2.png"
            alt="Fragmented entertainment industry"
            fill
            className="object-cover"
            sizes="100vw"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-[#0A0A0A]/70" />

          {/* Content over image */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#EF4444] mb-3">
              Industry Reality
            </p>
            <h3
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white max-w-2xl leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Over{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #EF4444, #F59E0B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ₦500 Billion
              </span>{" "}
              lost annually to fraud, failed payments & poor coordination
            </h3>
            <p className="text-[#9A9A9A] text-sm mt-3 max-w-lg">
              Across Nigeria's entertainment economy alone — artists, planners, vendors and venues suffer every single day.
            </p>
          </div>
        </motion.div>

        {/* Problem Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {problems.map(({ icon: Icon, title, description, image }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group relative rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#EF4444]/30 transition-all duration-300"
            >
              {/* Card image */}
              <div className="relative h-10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#141414]/40 to-[#141414]" />

                {/* Icon badge */}
                <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-[#0A0A0A]/80 border border-[#2A2A2A] flex items-center justify-center backdrop-blur-sm">
                  <Icon size={16} className="text-[#EF4444]" />
                </div>
              </div>

              {/* Card content */}
              <div className="p-5 pt-3">
                <h3 className="text-base font-semibold text-white mb-2">
                  {title}
                </h3>
                <p className="text-sm text-[#9A9A9A] leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow: "inset 0 0 30px rgba(239,68,68,0.05)",
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom transition line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 flex flex-col items-center gap-4 text-center"
        >
          <div className="w-px h-12 bg-gradient-to-b from-[#EF4444]/50 to-[#C9973A]/50" />
          <p
            className="text-xl sm:text-2xl font-bold"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            There had to be a better way.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              We built it.
            </span>
          </p>
          <div className="w-px h-12 bg-gradient-to-b from-[#C9973A]/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}