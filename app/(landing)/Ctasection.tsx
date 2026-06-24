"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative bg-[#0A0A0A] py-24 overflow-hidden border-t border-[#2A2A2A]">
      {/* Full background image with dark overlay */}
      <div className="absolute inset-0">
        {isMounted && (
          <Image
            src="/event1.png"
            alt="Entertainment background"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/70 to-[#0A0A0A]" />
      </div>

      {/* Gold glow center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[180px] opacity-[0.12] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }}
      />

      <div className="relative container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Image collage row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-4 sm:grid-cols-6 gap-3 mb-16"
        >
          {["/art5.png", "/event3.png", "/vendor1.png", "/art8.png", "/event12.png", "/art6.png"].map(
            (src, i) => (
              <div
                key={src}
                className={`relative rounded-xl overflow-hidden border border-[#2A2A2A] ${
                  i >= 4 ? "hidden sm:block" : ""
                }`}
                style={{ height: "80px" }}
              >
                {isMounted && (
                  <Image
                    src={src}
                    alt="Entertainment"
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                )}
                <div className="absolute inset-0 bg-[#0A0A0A]/30 pointer-events-none" />
              </div>
            )
          )}
        </motion.div>

        {/* Main CTA content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#C9973A] mb-5">
              Get Started Today
            </p>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              The entertainment industry{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                runs on T.O.S.E
              </span>
            </h2>
            <p className="text-[#9A9A9A] text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Join thousands of event planners, artists, vendors, and venue owners
              who have already transformed how they work. Start free today — no
              credit card required.
            </p>
          </div>          

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/signup"
              className="group relative flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 text-sm font-semibold text-[#0A0A0A] rounded-xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
              }}
            >
              <span>Join T.O.S.E Free</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 text-sm font-semibold text-white border border-[#2A2A2A] rounded-xl hover:border-[#C9973A] transition-colors duration-200"
            >
              Talk to Sales
            </Link>
          </div>

          <p className="text-xs text-[#5A5A5A]">
            Free forever plan available · No credit card required · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}