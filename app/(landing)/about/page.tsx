"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Target, Eye, Heart, Users,
  TrendingUp, ShieldCheck, Zap, Clock, Award, Globe,
  Sparkles, CheckCircle2,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const slideRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Trust First",
    description: "We believe trust is the foundation of every successful entertainment transaction. Every feature we build reinforces that.",
  },
  {
    icon: Zap,
    title: "AI-Powered",
    description: "We leverage artificial intelligence to automate the mundane, so professionals can focus on their craft.",
  },
  {
    icon: Heart,
    title: "Creator First",
    description: "We exist to serve the entertainment industry — artists, planners, vendors, and everyone who makes magic happen.",
  },
  {
    icon: TrendingUp,
    title: "Growth Mindset",
    description: "We build for scale. T.O.S.E grows with your business, from individual freelancers to large enterprises.",
  },
];

// Fixed: Each year is now unique
const milestones = [
  { id: "m1", year: "2023", title: "T.O.S.E is Born", description: "Founded with a vision to transform the fragmented entertainment industry into a unified ecosystem." },
  { id: "m2", year: "2024 Q1", title: "Beta Launch", description: "Private beta launches with 500+ early adopters across Nigeria's entertainment industry." },
  { id: "m3", year: "2024 Q3", title: "Escrow & Payments", description: "Financial infrastructure goes live, processing over ₦1 billion in secured transactions." },
  { id: "m4", year: "2025", title: "AI Chief of Staff", description: "Revolutionary AI assistant launches, automating planning, negotiation and coordination." },
  { id: "m5", year: "2026", title: "Scale & Expansion", description: "T.O.S.E becomes the trusted operating system for entertainment professionals across Africa." },
];

const teamMembers = [
  {
    name: "Chidi Okonkwo",
    role: "Founder & CEO",
    avatar: "/avater.png",
    bio: "Former event planner who experienced the fragmentation firsthand. Built T.O.S.E to solve the problems he faced daily.",
  },
  {
    name: "Ngozi Adeyemi",
    role: "Head of Product",
    avatar: "/avater.png",
    bio: "Product leader with 10+ years in fintech and marketplace platforms. Passionate about building user-first experiences.",
  },
  {
    name: "Tunde Balogun",
    role: "AI & Engineering Lead",
    avatar: "/avater.png",
    bio: "AI researcher and full-stack engineer who believes technology should empower creativity, not complicate it.",
  },
  {
    name: "Zainab Ibrahim",
    role: "Head of Growth & Community",
    avatar: "/avater.png",
    bio: "Community builder and marketing strategist connecting Nigeria's entertainment ecosystem through T.O.S.E.",
  },
];

const stats = [
  { value: "10,000+", label: "Active Users", icon: Users },
  { value: "₦2B+", label: "Secured in Escrow", icon: ShieldCheck },
  { value: "50,000+", label: "Events Managed", icon: CalendarIcon },
  { value: "100+", label: "Cities Covered", icon: Globe },
];

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  );
}

export default function AboutPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-[#2A2A2A]">
        <div className="absolute inset-0 pointer-events-none">
          {isMounted && (
            <Image
              src="/event1.png"
              alt="About T.O.S.E"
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
              <span className="text-xs font-medium text-[#C9973A] tracking-wide">About T.O.S.E</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
              Building the{" "}
              <span className="gold-gradient">operating system</span>
              <br />
              for entertainment
            </h1>
            <p className="text-[#9A9A9A] text-lg max-w-2xl mx-auto leading-relaxed">
              We're on a mission to unify the entertainment industry — replacing fragmented tools with one AI-powered platform that empowers every professional.
            </p>            
          </motion.div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="py-20 border-b border-[#2A2A2A]">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative p-8 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                    border: "1px solid rgba(201,151,58,0.3)",
                  }}
                >
                  <Target className="w-6 h-6 text-[#C9973A]" />
                </div>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                  Our Mission
                </h2>
              </div>
              <p className="text-[#9A9A9A] text-base leading-relaxed">
                To become Nigeria's and Africa's preferred operating system for entertainment — 
                empowering professionals with AI-driven tools that simplify bookings, payments, 
                coordination, and growth.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="group relative p-8 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                    border: "1px solid rgba(201,151,58,0.3)",
                  }}
                >
                  <Eye className="w-6 h-6 text-[#C9973A]" />
                </div>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                  Our Vision
                </h2>
              </div>
              <p className="text-[#9A9A9A] text-base leading-relaxed">
                A world where every entertainment professional has access to trusted infrastructure — 
                where creativity thrives, payments are secure, and business operations run seamlessly 
                without friction.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM WE SOLVE ── */}
      <section className="py-20 border-b border-[#2A2A2A]">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative h-[400px] rounded-2xl overflow-hidden border border-[#2A2A2A]"
            >
              {isMounted && (
                <Image
                  src="/event2.png"
                  alt="The problem we solve"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="eager"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0A]/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141414]/90 border border-[#C9973A]/30 backdrop-blur-sm">
                <span className="text-xs text-white font-medium">The Old Way</span>
                <span className="text-xs text-[#9A9A9A]">→</span>
                <span className="text-xs text-[#C9973A] font-medium">T.O.S.E</span>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C9973A]/30 bg-[#C9973A]/5 w-fit">
                <span className="text-xs font-medium text-[#C9973A]">The Problem</span>
              </div>

              <h2 className="text-3xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                Fragmentation is{" "}
                <span className="gold-gradient">costing the industry</span>
              </h2>

              <p className="text-[#9A9A9A] text-base leading-relaxed">
                The entertainment industry runs on WhatsApp, spreadsheets, phone calls, and verbal agreements. 
                This leads to fraud, delayed payments, miscommunication, and wasted time.
              </p>

              <div className="flex flex-col gap-3">
                {[
                  "No trust infrastructure for payments",
                  "No centralized coordination tools",
                  "No legal protection for professionals",
                  "No discovery engine for talent",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#C9973A]/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-[#C9973A]" />
                    </div>
                    <span className="text-sm text-[#9A9A9A]">{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm text-[#C9973A] font-medium">
                We built T.O.S.E to solve all of this — and more.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20 border-b border-[#2A2A2A]">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C9973A]/30 bg-[#C9973A]/5 mb-4">
              <Heart className="w-3.5 h-3.5 text-[#C9973A]" />
              <span className="text-xs font-medium text-[#C9973A] tracking-wide">Our Values</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
              What drives{" "}
              <span className="gold-gradient">everything we do</span>
            </h2>
            <p className="text-[#9A9A9A] text-base max-w-md mx-auto mt-3">
              These four principles guide every decision we make.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                className="group p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                    border: "1px solid rgba(201,151,58,0.2)",
                  }}
                >
                  <value.icon className="w-7 h-7 text-[#C9973A]" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-xs text-[#9A9A9A] leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>      

      {/* ── TEAM ── */}
      <section className="py-20 border-b border-[#2A2A2A]">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C9973A]/30 bg-[#C9973A]/5 mb-4">
              <Users className="w-3.5 h-3.5 text-[#C9973A]" />
              <span className="text-xs font-medium text-[#C9973A] tracking-wide">The Team</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
              Built by{" "}
              <span className="gold-gradient">industry insiders</span>
            </h2>
           
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                className="group p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-all duration-300 text-center"
              >
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#C9973A]/30 mx-auto mb-4">
                  {isMounted && (
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-white">{member.name}</h3>
                <p className="text-xs text-[#C9973A] font-medium mt-0.5">{member.role}</p>
                <p className="text-xs text-[#9A9A9A] mt-2 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {isMounted && (
            <Image
              src="/event3.png"
              alt="Join T.O.S.E"
              fill
              className="object-cover opacity-10"
              sizes="100vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/90 via-[#0A0A0A]/80 to-[#0A0A0A]" />
        </div>

        <div className="relative container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9973A]/30 bg-[#C9973A]/5 mb-6">
              <Sparkles className="w-4 h-4 text-[#C9973A]" />
              <span className="text-xs font-medium text-[#C9973A] tracking-wide">Join the Movement</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Ready to be part of{" "}
              <span className="gold-gradient">the future of entertainment</span>?
            </h2>
            <p className="text-[#9A9A9A] text-base mb-8 max-w-md mx-auto leading-relaxed">
              Join thousands of entertainment professionals who've already made the switch to T.O.S.E.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="group relative inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                }}
              >
                <span>Start Free Today</span>
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white border border-[#2A2A2A] rounded-xl hover:border-[#C9973A] transition-colors duration-200"
              >
                Explore Features
              </Link>
            </div>

            <p className="text-xs text-[#5A5A5A] mt-6">
              Free forever plan available · No credit card required · Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}