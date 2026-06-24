"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  BrainCircuit,
  Calendar,
  FileText,
  DollarSign,
  Users,
  MessageSquare,
  Sparkles,
} from "lucide-react";

const capabilities = [
  { icon: Calendar, label: "Plans & schedules your entire event" },
  { icon: MessageSquare, label: "Negotiates with vendors on your behalf" },
  { icon: FileText, label: "Drafts contracts and legal documents" },
  { icon: DollarSign, label: "Tracks payments and chases outstanding invoices" },
  { icon: Users, label: "Hires and coordinates staff and crew" },
  { icon: BrainCircuit, label: "Learns your preferences over time" },
];

const commands = [
  { user: "Organise my event for next Friday", ai: "Done. I've created a timeline, assigned vendors, and sent contract drafts to 3 vendors." },
  { user: "Find me a DJ under ₦150K for Saturday", ai: "Found 4 verified DJs available. DJ Krizbeatz is top rated at ₦120K. Shall I book?" },
  { user: "Recover the ₦200K owed by Vendor A", ai: "Payment reminder sent. Escrow dispute initiated. Expected resolution in 48 hours." },
];

export default function AIChiefSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative bg-[#0D0D0D] py-24 overflow-hidden border-t border-[#2A2A2A]">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[180px] opacity-[0.07] pointer-events-none"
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
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              AI Chief of Staff
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Every user on T.O.S.E gets a powerful AI manager that runs their business
            operations — so you can focus entirely on your craft.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          {/* Left — image + floating cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[420px] rounded-2xl overflow-hidden border border-[#2A2A2A]">
              {isMounted && (
                <Image
                  src="/art2.png"
                  alt="AI Chief of Staff"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-[#0D0D0D]/20 to-transparent pointer-events-none" />
            </div>

            {/* Floating capability pills */}
            <div className="absolute bottom-6 left-4 right-4 flex flex-wrap gap-2">
              {["Planning", "Negotiation", "Contracts", "Payments", "Scheduling"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#141414]/90 border border-[#C9973A]/30 text-[#D4A843] backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Floating active badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#141414] border border-[#C9973A]/40 shadow-xl"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
              >
                <BrainCircuit size={15} className="text-[#0A0A0A]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">AI Active</p>
                <p className="text-[10px] text-[#9A9A9A]">Managing 3 events</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — capabilities + chat demo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            {/* Capabilities list */}
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-white mb-1">What it can do:</p>
              {capabilities.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                      border: "1px solid rgba(201,151,58,0.2)",
                    }}
                  >
                    <Icon size={14} className="text-[#C9973A]" />
                  </div>
                  <span className="text-sm text-[#9A9A9A]">{label}</span>
                </div>
              ))}
            </div>

            {/* Chat demo */}
            <div className="flex flex-col gap-3 p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
              {commands.map(({ user, ai }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className="flex flex-col gap-2"
                >
                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="max-w-[85%] px-3 py-2 rounded-xl rounded-tr-sm bg-[#1A1A1A] border border-[#2A2A2A]">
                      <p className="text-xs text-white">"{user}"</p>
                    </div>
                  </div>
                  {/* AI response */}
                  <div className="flex justify-start">
                    <div
                      className="max-w-[85%] px-3 py-2 rounded-xl rounded-tl-sm border"
                      style={{
                        background: "linear-gradient(135deg, #1a1200, #0f0b00)",
                        borderColor: "rgba(201,151,58,0.2)",
                      }}
                    >
                      <p className="text-xs text-[#D4A843]">{ai}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom image strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-3 sm:grid-cols-5 gap-3"
        >
          {["/art7.png", "/art12.png", "/art13.png", "/art9.png", "/art1.png"].map((src, i) => (
            <div
              key={src}
              className={`relative rounded-xl overflow-hidden border border-[#2A2A2A] ${
                i === 2 ? "col-span-1 sm:row-span-1" : ""
              } ${i > 2 ? "hidden sm:block" : ""}`}
              style={{ height: "100px" }}
            >
              {isMounted && (
                <Image
                  src={src}
                  alt="Entertainment professional"
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              )}
              <div className="absolute inset-0 bg-[#0A0A0A]/30 pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}