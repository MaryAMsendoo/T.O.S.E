"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for individuals just getting started on T.O.S.E.",
    features: [
      "Basic marketplace access",
      "Up to 2 active bookings",
      "Standard escrow payments",
      "Digital contracts",
      "Basic communication tools",
      "Community support",
    ],
    cta: "Get Started Free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "₦9,900",
    period: "/month",
    description: "For serious professionals running their entertainment business.",
    features: [
      "Full marketplace access",
      "Unlimited bookings",
      "Priority escrow processing",
      "AI Chief of Staff",
      "Advanced project management",
      "Invoicing & payroll tools",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start 14-Day Free Trial",
    href: "/signup?plan=pro",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For agencies, promoters and large-scale entertainment operations.",
    features: [
      "Everything in Professional",
      "Multi-user workspace",
      "Advanced AI capabilities",
      "Custom contract templates",
      "Dedicated account manager",
      "API access & integrations",
      "White-label options",
      "SLA & enterprise support",
    ],
    cta: "Contact Sales",
    href: "/contact",
    highlighted: false,
  },
];

export default function PricingSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative bg-[#0D0D0D] py-24 overflow-hidden border-t border-[#2A2A2A]">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full blur-[150px] opacity-[0.06] pointer-events-none"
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
            Pricing
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Simple,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              transparent pricing
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-xl mx-auto">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map(({ name, price, period, description, features, cta, href, highlighted, badge }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl p-6 border transition-all duration-300 ${
                highlighted
                  ? "border-[#C9973A]/60 bg-[#141414]"
                  : "border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/30"
              }`}
              style={
                highlighted
                  ? { boxShadow: "0 0 40px rgba(201,151,58,0.08)" }
                  : {}
              }
            >
              {/* Popular badge */}
              {badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className="px-4 py-1 text-xs font-semibold text-[#0A0A0A] rounded-full"
                    style={{
                      background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                    }}
                  >
                    {badge}
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-3">
                  {name}
                </p>
                <div className="flex items-end gap-1 mb-3">
                  <span
                    className="text-4xl font-bold text-white"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {price}
                  </span>
                  {period && (
                    <span className="text-sm text-[#9A9A9A] mb-1.5">{period}</span>
                  )}
                </div>
                <p className="text-sm text-[#9A9A9A] leading-relaxed">{description}</p>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#2A2A2A] mb-6" />

              {/* Features */}
              <div className="flex flex-col gap-3 flex-1 mb-8">
                {features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: highlighted
                          ? "linear-gradient(135deg, #E8C56A, #C9973A)"
                          : "#1A1A1A",
                        border: highlighted ? "none" : "1px solid #2A2A2A",
                      }}
                    >
                      <Check
                        size={11}
                        className={highlighted ? "text-[#0A0A0A]" : "text-[#C9973A]"}
                        strokeWidth={3}
                      />
                    </div>
                    <span className="text-sm text-[#9A9A9A]">{f}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Link
                href={href}
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  highlighted
                    ? "text-[#0A0A0A]"
                    : "text-white border border-[#2A2A2A] hover:border-[#C9973A] hover:text-[#C9973A]"
                }`}
                style={
                  highlighted
                    ? {
                        background:
                          "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                      }
                    : {}
                }
              >
                {highlighted && <Zap size={14} />}
                {cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-xs text-[#5A5A5A] mt-10"
        >
          All plans include a small transaction fee on escrow payments. Enterprise pricing is custom — contact us for a quote.
        </motion.p>
      </div>
    </section>
  );
}