"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Shield, Zap, Users } from "lucide-react";

// Rotating headline words
const rotatingWords = ["Artists", "Vendors", "Planners", "Venues", "Performers"];

// Stats
const stats = [
  { value: "10K+", label: "Professionals" },
  { value: "₦2B+", label: "Secured in Escrow" },
  { value: "50K+", label: "Events Managed" },
  { value: "99%", label: "Payment Success" },
];

// All available images for the grid
const allImages = [
  "/art5.png",
  "/event1.png",
  "/event3.png",
  "/art8.png",
  "/event12.png",
  "/vendor1.png",
  "/art1.png",
  "/art2.png",
  "/art3.png",
  "/art4.png",
  "/art6.png",
  "/art7.png",
  "/event2.png",
  "/event4.png",
  "/event5.png",
  "/event6.png",
  "/event7.png",
  "/event8.png",
  "/event9.png",
  "/event10.png",
  "/event11.png",
  "/event13.png",
  "/event14.png",
  "/event15.png",
  "/event16.png",
  "/event19.png",
  "/event20.png",
  "/event21.png",
  "/vendor2.png",
  "/vendor3.png",
];

// Grid positions (6 positions in 3x3 grid)
const gridPositions = [
  { id: 0, className: "col-span-1 row-span-2", label: "A", sizes: "200px" },
  { id: 1, className: "col-span-2 row-span-1", label: "B", sizes: "350px" },
  { id: 2, className: "col-span-1 row-span-1", label: "C", sizes: "165px" },
  { id: 3, className: "col-span-1 row-span-1", label: "D", sizes: "165px" },
  { id: 4, className: "col-span-2 row-span-1", label: "E", sizes: "350px" },
  { id: 5, className: "col-span-1 row-span-1", label: "F", sizes: "165px" },
];

// Helper to get random image different from current
const getRandomImage = (currentImage: string) => {
  const available = allImages.filter(img => img !== currentImage);
  return available[Math.floor(Math.random() * available.length)];
};

// Helper to get initial random images
const getInitialImages = (count: number) => {
  const shuffled = [...allImages].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [gridImages, setGridImages] = useState<string[]>(() => 
    getInitialImages(gridPositions.length)
  );
  const [isMounted, setIsMounted] = useState(false);

  // Set mounted state to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Rotate words every 2s
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);
    return () => clearInterval(wordInterval);
  }, []);

  // Independent image rotation for each position
  useEffect(() => {
    if (!isMounted) return;

    const intervals: NodeJS.Timeout[] = [];

    gridPositions.forEach((_, index) => {
      // Random delay between 3-8 seconds for each position
      const baseDelay = 3000 + Math.random() * 5000;
      
      const interval = setInterval(() => {
        setGridImages(prev => {
          const newImages = [...prev];
          const currentImage = newImages[index];
          const newImage = getRandomImage(currentImage);
          newImages[index] = newImage;
          return newImages;
        });
      }, baseDelay);

      intervals.push(interval);
    });

    return () => {
      intervals.forEach(interval => clearInterval(interval));
    };
  }, [isMounted]);

  // Define the image positions with their current images
  const imageSlots = gridPositions.map((pos, index) => ({
    ...pos,
    src: gridImages[index] || allImages[index % allImages.length],
    alt: `Entertainment scene ${index + 1}`,
  }));

  return (
    <section className="relative min-h-screen bg-[#0A0A0A] overflow-hidden flex flex-col justify-center pt-[50px] pb-[72px]">

      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.07]"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.05]"
          style={{ background: "radial-gradient(ellipse, #C9973A, transparent)" }}
        />
      </div>

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#D4A843 1px, transparent 1px), linear-gradient(90deg, #D4A843 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT — Text Content */}
          <div className="flex flex-col gap-6 lg:gap-8">

            {/* Top badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full border border-[#C9973A]/30 bg-[#C9973A]/5"
            >              
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                One Platform for{" "}
                <br className="hidden sm:block" />
                Entertainment{" "}
                <span className="relative inline-block">
                  {/* Rotating word */}
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingWords[wordIndex]}
                      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                      transition={{ duration: 0.4 }}
                      className="inline-block"
                      style={{
                        background:
                          "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {rotatingWords[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                  {/* Underline accent */}
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #E8C56A, #C9973A, transparent)",
                    }}
                  />
                </span>
              </h1>
            </motion.div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[#9A9A9A] text-base sm:text-lg leading-relaxed max-w-lg"
            >
              T.O.S.E is the AI-powered operating system that manages bookings, 
              escrow payments, contracts, vendors, and projects — so you can focus 
              on delivering unforgettable experiences.
            </motion.p>            

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <Link
                href="/signup"
                className="group relative flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
                }}
              >
                <span>Start for Free</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </Link>

              <button className="group flex items-center gap-3 text-sm font-medium text-[#9A9A9A] hover:text-white transition-colors duration-200">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#2A2A2A] group-hover:border-[#C9973A] transition-colors duration-200">
                  <Play size={14} className="text-[#C9973A] ml-0.5" fill="#C9973A" />
                </div>
                <span>Watch how it works</span>
              </button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#2A2A2A]"
            >
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span
                    className="text-xl sm:text-2xl font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {value}
                  </span>
                  <span className="text-xs text-[#5A5A5A]">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Image Grid with Independent Rotation */}
          {isMounted && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="relative hidden lg:grid grid-cols-3 grid-rows-3 gap-3 h-[540px]"
            >
              {/* Image 1 — tall left column (Position A) */}
              <div className="relative col-span-1 row-span-2 rounded-2xl overflow-hidden border border-[#2A2A2A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imageSlots[0].src}
                    initial={{ opacity: 0.7, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.7, scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={imageSlots[0].src}
                      alt="Live performance"
                      fill
                      className="object-cover"
                      sizes={imageSlots[0].sizes}
                      priority={imageSlots[0].id === 0}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#C9973A] animate-pulse" />
              </div>

              {/* Image 2 — wide top right (Position B) */}
              <div className="relative col-span-2 row-span-1 rounded-2xl overflow-hidden border border-[#2A2A2A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imageSlots[1].src}
                    initial={{ opacity: 0.7, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.7, scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={imageSlots[1].src}
                      alt="Elegant event"
                      fill
                      className="object-cover"
                      sizes={imageSlots[1].sizes}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#C9973A] animate-pulse" style={{ animationDelay: "0.5s" }} />
              </div>

              {/* Image 3 — small (Position C) */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden border border-[#2A2A2A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imageSlots[2].src}
                    initial={{ opacity: 0.7, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.7, scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={imageSlots[2].src}
                      alt="Luxury venue"
                      fill
                      className="object-cover"
                      sizes={imageSlots[2].sizes}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#C9973A] animate-pulse" style={{ animationDelay: "1s" }} />
              </div>

              {/* Image 4 — small (Position D) */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden border border-[#2A2A2A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imageSlots[3].src}
                    initial={{ opacity: 0.7, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.7, scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={imageSlots[3].src}
                      alt="Artist on stage"
                      fill
                      className="object-cover"
                      sizes={imageSlots[3].sizes}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#C9973A] animate-pulse" style={{ animationDelay: "1.5s" }} />
              </div>

              {/* Image 5 — wide bottom left (Position E) */}
              <div className="relative col-span-2 row-span-1 rounded-2xl overflow-hidden border border-[#2A2A2A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imageSlots[4].src}
                    initial={{ opacity: 0.7, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.7, scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={imageSlots[4].src}
                      alt="Venue setup"
                      fill
                      className="object-cover"
                      sizes={imageSlots[4].sizes}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#C9973A] animate-pulse" style={{ animationDelay: "2s" }} />
              </div>

              {/* Image 6 — small bottom right (Position F) */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden border border-[#2A2A2A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imageSlots[5].src}
                    initial={{ opacity: 0.7, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.7, scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={imageSlots[5].src}
                      alt="Vendor catering"
                      fill
                      className="object-cover"
                      sizes={imageSlots[5].sizes}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#C9973A] animate-pulse" style={{ animationDelay: "2.5s" }} />
              </div>

              {/* Floating AI badge — overlaid on grid */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute -bottom-4 -left-6 z-10 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#141414] border border-[#C9973A]/30 shadow-xl shadow-black/60"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                  }}
                >
                  <Zap size={14} className="text-[#0A0A0A]" fill="#0A0A0A" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">AI Chief of Staff</p>
                  <p className="text-[10px] text-[#9A9A9A]">Managing your event...</p>
                </div>
                <div className="flex gap-0.5 ml-1">
                  <span className="w-1 h-3 rounded-full bg-[#C9973A] animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1 h-3 rounded-full bg-[#C9973A] animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1 h-3 rounded-full bg-[#C9973A] animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </motion.div>

              {/* Live indicator */}
              <div className="absolute -bottom-4 -right-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141414]/90 border border-[#2A2A2A] backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9973A] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9973A]"></span>
                </span>
                <span className="text-[10px] text-[#9A9A9A] font-body">Live</span>
              </div>
            </motion.div>
          )}

          {/* Mobile — single hero image with rotation */}
          {isMounted && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:hidden relative h-[280px] rounded-2xl overflow-hidden border border-[#2A2A2A]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={gridImages[0]}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={gridImages[0] || "/art5.png"}
                    alt="Entertainment performance"
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>              
            </motion.div>
          )}

        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0A0A0A)",
        }}
      />
    </section>
  );
}