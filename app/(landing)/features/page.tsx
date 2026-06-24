"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Store,
  BrainCircuit,
  FolderKanban,
  FileText,
  MessageSquare,
  BarChart3,
  Wallet,
  ArrowRight,
  Check,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Escrow & Payments",
    tagline: "Your money is always protected",
    description:
      "Funds are held securely in escrow before any work begins. Payments are released automatically when milestones are met — giving both parties full confidence in every transaction.",
    image: "/payment.png",
    benefits: [
      "Milestone-based payment releases",
      "Built-in dispute resolution",
      "Real-time payment tracking",
      "Instant settlement on completion",
      "Protected against fraud and no-shows",
    ],
  },
  {
    icon: Store,
    title: "Booking Marketplace",
    tagline: "Find and book verified professionals",
    description:
      "Browse a curated marketplace of verified artists, vendors, venues and service providers. Compare profiles, read reviews, negotiate terms and book — all without leaving the platform.",
    image: "/event5.png",
    benefits: [
      "Verified and reviewed profiles",
      "In-platform negotiation",
      "Instant booking confirmation",
      "Category filters and search",
      "Ratings and trust scores",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI Chief of Staff",
    tagline: "Your personal entertainment manager",
    description:
      "Every T.O.S.E user gets an AI-powered digital manager that plans events, negotiates with vendors, drafts contracts, chases payments and coordinates your entire operation using natural language commands.",
    image: "/ai.png",
    benefits: [
      "Natural language commands",
      "Automated scheduling and reminders",
      "Smart contract and document drafting",
      "Payment follow-up and recovery",
      "Learns your preferences over time",
    ],
  },
  {
    icon: FolderKanban,
    title: "Project Management",
    tagline: "Run every event like a pro",
    description:
      "Manage the full lifecycle of every event from planning to execution. Assign tasks, set milestones, track progress and coordinate your team — all from one unified workspace.",
    image: "/handshake.png",
    benefits: [
      "Event timelines and calendars",
      "Task assignment and tracking",
      "Milestone management",
      "Team collaboration tools",
      "Progress dashboards",
    ],
  },
  {
    icon: FileText,
    title: "Contracts & Invoicing",
    tagline: "Legal protection for every deal",
    description:
      "Generate professionally structured contracts and invoices in seconds. Sign digitally, store securely and access everything from your dashboard whenever you need it.",
    image: "/event19.png",
    benefits: [
      "Auto-generated contract templates",
      "Digital signature support",
      "Secure document storage",
      "Professional invoice builder",
      "Payment-linked invoicing",
    ],
  },
  {
    icon: Wallet,
    title: "Protected Wallets",
    tagline: "Your earnings, always secure",
    description:
      "Every user gets a protected wallet for receiving payments, managing earnings, withdrawing funds and accessing future financial products like credit and insurance.",
    image: "/walletluck.png",
    benefits: [
      "Instant payment receiving",
      "Secure fund management",
      "Easy withdrawals",
      "Transaction history",
      "Future credit products",
    ],
  },
  {
    icon: MessageSquare,
    title: "Communication Tools",
    tagline: "Everything in one conversation",
    description:
      "Stop juggling WhatsApp, email and phone calls. T.O.S.E brings all your client, vendor and team communication into one secure, organised messaging hub.",
    image: "/art9.png",
    benefits: [
      "In-platform messaging",
      "File and media sharing",
      "Notification management",
      "Conversation history",
      "Group chats for events",
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    tagline: "Data that drives better decisions",
    description:
      "Track your business performance with real-time analytics. Monitor revenue, booking rates, vendor performance, event success metrics and more from your analytics dashboard.",
    image: "/analytics.png",
    benefits: [
      "Revenue tracking and forecasting",
      "Booking performance metrics",
      "Vendor and talent analytics",
      "Exportable reports",
      "Custom date range filters",
    ],
  },
];

export default function FeaturesPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="bg-[#0A0A0A] min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[160px] opacity-[0.07] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }}
        />
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#C9973A] mb-4">
              Platform Features
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              One platform.{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Every tool you need.
              </span>
            </h1>
            <p className="text-[#9A9A9A] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              T.O.S.E brings together every tool an entertainment professional needs
              into one powerful, AI-driven ecosystem. Here's everything you get.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl"
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
              }}
            >
              Get Started Free <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features — alternating layout */}
      <section className="pb-24">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-24">
            {features.map(({ icon: Icon, title, tagline, description, image, benefits }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Image */}
                <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="relative h-[300px] sm:h-[380px] rounded-2xl overflow-hidden border border-[#2A2A2A] group">
                    {isMounted && (
                      <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        loading={i < 2 ? "eager" : "lazy"}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent pointer-events-none" />
                    <div
                      className="absolute top-4 left-4 w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, #1a1200, #2a1e00)",
                        border: "1px solid rgba(201,151,58,0.3)",
                      }}
                    >
                      <Icon size={20} className="text-[#C9973A]" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`flex flex-col gap-6 ${i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C9973A] mb-3">
                      {tagline}
                    </p>
                    <h2
                      className="text-2xl sm:text-3xl font-bold text-white mb-4"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {title}
                    </h2>
                    <p className="text-[#9A9A9A] text-base leading-relaxed">{description}</p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {benefits.map((b) => (
                      <div key={b} className="flex items-center gap-3">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                          style={{
                            background: "linear-gradient(135deg, #E8C56A, #C9973A)",
                          }}
                        >
                          <Check size={11} className="text-[#0A0A0A]" strokeWidth={3} />
                        </div>
                        <span className="text-sm text-[#9A9A9A]">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#2A2A2A] py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready to experience{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              all of this?
            </span>
          </h2>
          <p className="text-[#9A9A9A] mb-8 max-w-lg mx-auto">
            Join thousands of entertainment professionals already running their business on T.O.S.E.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl"
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
              }}
            >
              Start Free Today <ArrowRight size={16} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white border border-[#2A2A2A] rounded-xl hover:border-[#C9973A] transition-colors duration-200"
            >
              View Pricing
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}