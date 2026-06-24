"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ShieldCheck,
  Store,
  BrainCircuit,
  FolderKanban,
  FileText,
  MessageSquare,
  BarChart3,
  Wallet,
} from "lucide-react";

const pillars = [
  { icon: ShieldCheck, label: "Escrow & Payments" },
  { icon: Store, label: "Marketplace" },
  { icon: BrainCircuit, label: "AI Chief of Staff" },
  { icon: FolderKanban, label: "Project Management" },
  { icon: FileText, label: "Contracts & Invoicing" },
  { icon: MessageSquare, label: "Communication" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Wallet, label: "Protected Wallets" },
];

export default function WhatIsToseSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative bg-[#0A0A0A] py-24 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[180px] opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }}
      />

      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#C9973A] mb-4">
            The Solution
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Meet{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              T.O.S.E
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Trust Operating System for Entertainment — one AI-powered platform
            that replaces every fragmented tool your business depends on.
          </p>
        </motion.div>

        {/* Main content — two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left — Images stacked */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main large image */}
            <div className="relative h-[380px] rounded-2xl overflow-hidden border border-[#2A2A2A]">
              {isMounted && (
                <Image
                  src="/event11.png"
                  alt="T.O.S.E platform in action"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0A]/60 to-transparent pointer-events-none" />
            </div>

            {/* Overlapping second image */}
            <div className="absolute -bottom-6 -right-6 w-48 h-36 rounded-xl overflow-hidden border-2 border-[#0A0A0A] shadow-2xl">
              {isMounted && (
                <Image
                  src="/art6.png"
                  alt="Artist performance"
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent pointer-events-none" />
            </div>

            {/* Floating OS label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute top-5 left-5 px-4 py-2.5 rounded-xl bg-[#0A0A0A]/80 border border-[#C9973A]/40 backdrop-blur-sm"
            >
              <p className="text-xs text-[#9A9A9A]">Powered by</p>
              <p
                className="text-sm font-bold"
                style={{
                  background: "linear-gradient(135deg, #E8C56A, #C9973A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                AI Chief of Staff
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Description + pillars */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-5">
              <p className="text-[#9A9A9A] text-base leading-relaxed">
                T.O.S.E is more than a fintech app. It functions as your{" "}
                <span className="text-white font-medium">manager</span>,{" "}
                <span className="text-white font-medium">accountant</span>,{" "}
                <span className="text-white font-medium">booking agent</span>,{" "}
                <span className="text-white font-medium">legal assistant</span>, and{" "}
                <span className="text-white font-medium">project coordinator</span>{" "}
                — all in one ecosystem.
              </p>
              <p className="text-[#9A9A9A] text-base leading-relaxed">
                Whether you're organizing a concert, booking a DJ, hiring caterers,
                or managing venue contracts — T.O.S.E handles the entire operation
                so you can focus on delivering unforgettable experiences.
              </p>

              {/* Command examples */}
              <div className="flex flex-col gap-2 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A] font-medium mb-1">
                  Tell your AI Chief of Staff:
                </p>
                {[
                  "\"Organise my event for next Saturday\"",
                  "\"Find me 3 verified DJs under ₦200K\"",
                  "\"Recover the outstanding payment from Vendor A\"",
                  "\"Draft a contract for tomorrow's concert\"",
                ].map((cmd) => (
                  <div key={cmd} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9973A] shrink-0" />
                    <p className="text-sm text-[#D4A843] font-medium italic">{cmd}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pillars / Core modules strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-center text-xs font-semibold tracking-[0.3em] uppercase text-[#5A5A5A] mb-8">
            Everything your entertainment business needs
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {pillars.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group flex flex-col items-center gap-3 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 hover:bg-[#1A1A1A] transition-all duration-200 cursor-pointer"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                    border: "1px solid rgba(201,151,58,0.2)",
                  }}
                >
                  <Icon size={18} className="text-[#C9973A]" />
                </div>
                <p className="text-[10px] sm:text-xs text-[#9A9A9A] text-center font-medium leading-tight group-hover:text-white transition-colors duration-200">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}