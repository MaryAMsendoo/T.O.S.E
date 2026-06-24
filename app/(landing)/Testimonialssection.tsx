"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    role: "Event Planner, Lagos",
    avatar: "/art15.png",
    rating: 5,
    text: "T.O.S.E completely changed how I run events. I used to spend hours chasing vendors and managing payments on WhatsApp. Now everything is in one place and my clients trust the process.",
  },
  {
    name: "DJ Krizbeatz",
    role: "Music Producer & DJ",
    avatar: "/art9.png",
    rating: 5,
    text: "I've been scammed twice before — no contract, no payment. T.O.S.E changed that completely. I get booked, contract signed, money in escrow before I even show up. That's the future.",
  },
  {
    name: "Chef Tunde Wale",
    role: "Catering Vendor, Abuja",
    avatar: "/vendor2.png",
    rating: 5,
    text: "Getting discovered was my biggest challenge. Since I listed on T.O.S.E marketplace, I've gotten 11 bookings in 2 months. The invoicing tools save me hours every week.",
  },
  {
    name: "Funke Adeleke",
    role: "Venue Owner, Port Harcourt",
    avatar: "/event18.png",
    rating: 5,
    text: "My venue calendar is always full now. Clients book directly, sign digitally, and I receive payment through escrow. It's professional, secure, and I love it.",
  },
  {
    name: "Michael Eze",
    role: "Concert Promoter, Lagos",
    avatar: "/art4.png",
    rating: 5,
    text: "Managing 50 vendors for one concert used to be a nightmare. The AI Chief of Staff coordinates everything and sends updates automatically. I actually sleep before show day now.",
  },
  {
    name: "Blessing Nwosu",
    role: "Corporate Event Buyer",
    avatar: "/event6.png",
    rating: 5,
    text: "As a buyer, I was always worried about fraud. T.O.S.E escrow meant my money was safe. I found a great band, signed the contract in minutes, and the event was perfect.",
  },
];

export default function TestimonialsSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative bg-[#0A0A0A] py-24 overflow-hidden border-t border-[#2A2A2A]">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[160px] opacity-[0.05] pointer-events-none"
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
            Testimonials
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Trusted by entertainment{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              professionals
            </span>
          </h2>
          <p className="text-[#9A9A9A] text-base sm:text-lg max-w-xl mx-auto">
            Real people. Real results. See what the T.O.S.E community is saying.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map(({ name, role, rating, text }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col gap-5 p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote size={24} className="text-[#C9973A]/30 shrink-0" />

              {/* Stars */}
              <div className="flex items-center gap-1">
                {Array.from({ length: rating }).map((_, s) => (
                  <Star key={s} size={13} className="text-[#C9973A] fill-[#C9973A]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-[#9A9A9A] leading-relaxed flex-1">"{text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#2A2A2A]">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#2A2A2A] shrink-0 bg-[#1A1A1A]">
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{name}</p>
                  <p className="text-xs text-[#5A5A5A]">{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 py-6 px-8 rounded-2xl bg-[#141414] border border-[#2A2A2A] relative"
        >
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "10,000+", label: "Active Users" },
            { value: "98%", label: "Would Recommend" },
          ].map(({ value, label }, i) => (
            <div key={label} className="flex flex-col items-center gap-1 text-center relative">
              <span
                className="text-2xl font-bold"
                style={{
                  background: "linear-gradient(135deg, #E8C56A, #C9973A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {value}
              </span>
              <span className="text-xs text-[#9A9A9A]">{label}</span>
              {i < 2 && <div className="hidden sm:block absolute right-[-2rem] top-1/2 -translate-y-1/2 w-px h-8 bg-[#2A2A2A]" />}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}