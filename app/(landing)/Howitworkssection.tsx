"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { UserPlus, Search, ShieldCheck, Zap } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Sign up as an event planner, artist, vendor, or venue owner. Complete verification to become a trusted professional on the platform.",
    image: "/art15.png",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover & Book",
    description:
      "Browse the verified marketplace to find artists, vendors, and venues. Negotiate terms, review profiles, and book with confidence.",
    image: "/event7.png",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Secure with Escrow",
    description:
      "Funds are locked in escrow before work begins. Contracts are signed digitally. Everyone is protected from start to finish.",
    image: "/event9.png",
  },
  {
    number: "04",
    icon: Zap,
    title: "Execute & Get Paid",
    description:
      "Your AI Chief of Staff coordinates everything. Milestones are tracked, tasks completed, and payments released automatically.",
    image: "/art4.png",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="relative bg-[#0D0D0D] py-24 overflow-hidden border-t border-[#2A2A2A]">
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full blur-[160px] opacity-[0.05] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }}
      />

      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#C9973A] mb-4">
            How It Works
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Up and running{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              in minutes
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-xl mx-auto">
            Four simple steps to transform how you run your entertainment business.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="flex flex-col gap-16 lg:gap-24">
          {steps.map(({ number, icon: Icon, title, description, image }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Image */}
              <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="relative h-[300px] sm:h-[360px] rounded-2xl overflow-hidden border border-[#2A2A2A] group">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />

                  {/* Step number watermark */}
                  <div className="absolute bottom-4 right-4 text-[80px] font-black leading-none opacity-10 text-white select-none">
                    {number}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`flex flex-col gap-6 ${i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                {/* Step badge */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                    }}
                  >
                    <Icon size={20} className="text-[#0A0A0A]" />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C9973A]">
                    Step {number}
                  </span>
                </div>

                <div>
                  <h3
                    className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {title}
                  </h3>
                  <p className="text-[#9A9A9A] text-base leading-relaxed">
                    {description}
                  </p>
                </div>

                {/* Connector line (except last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex items-center gap-3 pt-2">
                    <div
                      className="h-px flex-1 max-w-[80px]"
                      style={{
                        background: "linear-gradient(90deg, #C9973A, transparent)",
                      }}
                    />
                    <span className="text-xs text-[#5A5A5A]">then</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}