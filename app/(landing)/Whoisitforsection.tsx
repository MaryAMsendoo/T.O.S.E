"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const userTypes = [
  {
    role: "Event Planners",
    tagline: "Orchestrate flawless events",
    description:
      "Manage budgets, book verified vendors, coordinate teams, track milestones and secure all payments — from one dashboard.",
    image: "/event6.png",
    benefits: ["Vendor discovery", "Budget tracking", "Team coordination", "Escrow protection"],
  },
  {
    role: "Artists & Performers",
    tagline: "Focus on your craft",
    description:
      "Get booked, sign contracts, receive secure payments and manage your performance schedule without chasing anyone.",
    image: "/art10.png",
    benefits: ["Secure bookings", "Digital contracts", "Guaranteed payments", "Performance calendar"],
  },
  {
    role: "Vendors & Suppliers",
    tagline: "Grow your business",
    description:
      "List your services, get discovered by event planners, manage orders, send invoices and receive milestone payments reliably.",
    image: "/vendor3.png",
    benefits: ["Service listings", "Order management", "Invoicing tools", "Verified badge"],
  },
  {
    role: "Venue Owners",
    tagline: "Fill your calendar",
    description:
      "Showcase your venue, manage bookings, handle contracts and receive secured payments for every event you host.",
    image: "/event17.png",
    benefits: ["Venue showcase", "Booking calendar", "Contract management", "Secure earnings"],
  },
  {
    role: "Buyers & Clients",
    tagline: "Book with confidence",
    description:
      "Find trusted talent and services, make secure payments through escrow, and track everything about your event in real time.",
    image: "/event18.png",
    benefits: ["Trusted marketplace", "Escrow payments", "Event tracking", "Dispute protection"],
  },
  {
    role: "Agencies & Enterprise",
    tagline: "Scale without limits",
    description:
      "Manage multiple artists, large-scale events, payroll, analytics and enterprise contracts from one powerful workspace.",
    image: "/art11.png",
    benefits: ["Multi-user access", "Payroll tools", "Advanced analytics", "API access"],
  },
];

export default function WhoIsItForSection() {
  return (
    <section className="relative bg-[#0A0A0A] py-24 overflow-hidden border-t border-[#2A2A2A]">
      <div
        className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-[150px] opacity-[0.05] pointer-events-none"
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
            Who It's For
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Built for every player in{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              the entertainment economy
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you create, perform, plan, supply or invest — T.O.S.E was built with you in mind.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userTypes.map(({ role, tagline, description, image, benefits }, i) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={image}
                  alt={role}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/20 to-[#141414]" />

                {/* Role badge */}
                <div className="absolute bottom-3 left-4">
                  <p className="text-xs font-semibold text-[#C9973A] tracking-wide uppercase mb-0.5">
                    {role}
                  </p>
                  <p
                    className="text-lg font-bold text-white leading-tight"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {tagline}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-4 p-5 flex-1">
                <p className="text-sm text-[#9A9A9A] leading-relaxed">{description}</p>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                  {benefits.map((b) => (
                    <div key={b} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#C9973A] shrink-0" />
                      <span className="text-xs text-[#9A9A9A]">{b}</span>
                    </div>
                  ))}
                </div>

                <button className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#C9973A] group-hover:gap-3 transition-all duration-200">
                  Learn more <ArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}