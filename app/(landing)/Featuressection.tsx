"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ShieldCheck,
  Store,
  BrainCircuit,
  FolderKanban,
  FileText,
  Wallet,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Escrow & Payments",
    description:
      "Funds are held securely in escrow and released only when milestones are met. No more fraud, chargebacks, or chasing payments.",
    image: "/payment.png",
    highlights: ["Milestone-based releases", "Dispute resolution", "Payment tracking"],
    accent: "#C9973A",
  },
  {
    icon: Store,
    title: "Booking Marketplace",
    description:
      "Discover verified artists, vendors, venues and service providers. Browse, negotiate, book and pay — all in one place.",
    image: "/booking.png",
    highlights: ["Verified profiles", "Secure negotiation", "Instant booking"],
    accent: "#C9973A",
  },
  {
    icon: BrainCircuit,
    title: "AI Chief of Staff",
    description:
      "Your personal digital manager that plans, negotiates, schedules, drafts documents, tracks payments and coordinates your entire operation.",
    image: "/ai.png",
    highlights: ["Natural language commands", "Auto scheduling", "Smart drafting"],
    accent: "#C9973A",
  },
  {
    icon: FolderKanban,
    title: "Project Management",
    description:
      "Manage every event from planning to execution with timelines, task assignments, milestones and real-time progress tracking.",
    image: "/handshake.png",
    highlights: ["Event timelines", "Team tasks", "Progress tracking"],
    accent: "#C9973A",
  },
  {
    icon: FileText,
    title: "Contracts & Invoicing",
    description:
      "Generate, sign and store legally-binding contracts and professional invoices without needing a lawyer or accountant.",
    image: "/event19.png",
    highlights: ["Digital signatures", "Auto-generated docs", "Secure storage"],
    accent: "#C9973A",
  },
  {
    icon: Wallet,
    title: "Protected Wallets",
    description:
      "Every user gets a protected wallet for receiving payments, managing earnings, withdrawing funds and accessing future credit products.",
    image: "/walletluck.png",
    highlights: ["Instant settlements", "Multi-currency", "Future credit"],
    accent: "#C9973A",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative bg-[#0A0A0A] py-24 overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[160px] opacity-[0.05] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }}
      />

      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#C9973A] mb-4">
            Core Features
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Everything you need,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              nothing you don't
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Six powerful pillars built specifically for how the entertainment industry actually works.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description, image, highlights }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#141414]/20 to-[#141414]" />
                <div
                  className="absolute top-3 left-3 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                    border: "1px solid rgba(201,151,58,0.3)",
                  }}
                >
                  <Icon size={18} className="text-[#C9973A]" />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-4 p-5 flex-1">
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
                  <p className="text-sm text-[#9A9A9A] leading-relaxed">{description}</p>
                </div>

                {/* Highlights */}
                <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-[#2A2A2A]">
                  {highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9973A] shrink-0" />
                      <span className="text-xs text-[#9A9A9A]">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 0 40px rgba(201,151,58,0.04)" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}