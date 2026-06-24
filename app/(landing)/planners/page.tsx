"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Calendar, Users, Wallet, FileText, MessageSquare,
  CheckCircle2, Sparkles, TrendingUp, Clock, ShieldCheck,
  BarChart3, FolderKanban, Star,
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Event Timeline",
    desc: "Visual timeline showing every task, deadline and milestone for your events.",
  },
  {
    icon: Users,
    title: "Vendor Discovery",
    desc: "Find and book verified vendors, artists, and venues from a trusted marketplace.",
  },
  {
    icon: Wallet,
    title: "Budget Tracking",
    desc: "Track every expense across all your events. Stay within budget with real-time alerts.",
  },
  {
    icon: FileText,
    title: "Contract Management",
    desc: "Generate and sign contracts digitally. All documents stored securely in one place.",
  },
  {
    icon: MessageSquare,
    title: "Team Coordination",
    desc: "Assign tasks to staff and vendors. Track progress and communicate in real-time.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    desc: "Post-event reports with budget, attendance, vendor performance and more.",
  },
];

const benefits = [
  "Verified vendor marketplace",
  "Milestone-based escrow payments",
  "AI-powered event planning",
  "Digital contract signing",
  "Real-time team coordination",
  "Post-event analytics",
];

const stats = [
  { value: "50,000+", label: "Events Managed" },
  { value: "₦2B+", label: "Secured in Escrow" },
  { value: "10,000+", label: "Verified Vendors" },
  { value: "98%", label: "Satisfaction Rate" },
];

export default function PlannersPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] overflow-x-hidden">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-[#2A2A2A]">
        <div className="absolute inset-0 pointer-events-none">
          {isMounted && (
            <Image
              src="/event1.png"
              alt="Event Planners"
              fill
              className="object-cover opacity-10"
              sizes="100vw"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/90 via-[#0A0A0A]/80 to-[#0A0A0A]" />
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[180px] opacity-[0.07] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />

        <div className="relative container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9973A]/30 bg-[#C9973A]/5 mb-6">
              <span className="text-xs font-medium text-[#C9973A] tracking-wide">For Event Planners</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
              Orchestrate{" "}
              <span className="gold-gradient">flawless events</span>
              <br />
              from one platform
            </h1>
            <p className="text-[#9A9A9A] text-lg max-w-2xl mx-auto leading-relaxed">
              Plan, organize and deliver unforgettable experiences. T.O.S.E gives you everything
              you need to manage vendors, budgets, contracts and teams, all in one place.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-[#2A2A2A]">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="text-2xl font-bold text-[#C9973A]" style={{ fontFamily: "var(--font-heading)" }}>
                  {stat.value}
                </p>
                <p className="text-xs text-[#5A5A5A]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-b border-[#2A2A2A]">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
              Everything you need to{" "}
              <span className="gold-gradient">plan and execute</span>
            </h2>
            <p className="text-[#9A9A9A] text-base max-w-md mx-auto mt-3">
              Six powerful tools built specifically for event planners.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                    border: "1px solid rgba(201,151,58,0.2)",
                  }}
                >
                  <feature.icon className="w-5 h-5 text-[#C9973A]" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{feature.title}</h3>
                <p className="text-xs text-[#9A9A9A] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + CTA */}
      <section className="py-20">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Why event planners{" "}
                <span className="gold-gradient">love T.O.S.E</span>
              </h2>
              <div className="flex flex-col gap-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#C9973A]/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-[#C9973A]" />
                    </div>
                    <span className="text-sm text-[#9A9A9A]">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                  }}
                >
                  Start Planning Free <ArrowRight size={16} />
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white border border-[#2A2A2A] rounded-xl hover:border-[#C9973A] transition-colors duration-200"
                >
                  Explore Features
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative h-[400px] rounded-2xl overflow-hidden border border-[#2A2A2A]"
            >
              {isMounted && (
                <Image
                  src="/event6.png"
                  alt="Event Planner"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="eager"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141414]/90 border border-[#C9973A]/30 backdrop-blur-sm">
                <Star className="w-4 h-4 text-[#C9973A]" />
                <span className="text-xs text-white font-medium">Trusted by top planners</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}