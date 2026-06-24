"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  {
    href: "#",
    label: "For You",
    dropdown: [
      { href: "/planners", label: "Event Planners" },
      { href: "/artists", label: "Artists & Performers" },
      { href: "/venues", label: "Venue Owners" },
      { href: "/vendors", label: "Vendors" },
    ],
  },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const closeAll = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-bg-primary/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 md:h-20 items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-gold/50 rounded-lg transition-all duration-200"
        >
          <div className="relative w-10 h-10 md:w-12 md:h-12">
            <Image
              src="/logo.png"
              alt="T.O.S.E Logo"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 40px, 48px"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg md:text-xl font-bold text-gold-light group-hover:text-gold transition-colors leading-none">
              T.O.S.E
            </span>
            <span className="text-[10px] md:text-xs text-text-muted font-body tracking-wider hidden sm:block">
              Trust Operating System
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative"
                ref={dropdownRef}
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  ref={buttonRef}
                  onClick={() => toggleDropdown(link.label)}
                  className={`flex items-center gap-1 text-sm font-body transition-all duration-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                    openDropdown === link.label
                      ? "text-gold-light"
                      : "text-text-secondary hover:text-gold-light"
                  }`}
                  aria-expanded={openDropdown === link.label}
                  aria-haspopup="true"
                >
                  {link.label}
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      openDropdown === link.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-64 rounded-xl border border-border bg-bg-card p-2 shadow-2xl shadow-black/40"
                      role="menu"
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="block rounded-lg px-4 py-2.5 text-sm text-text-secondary transition-all duration-150 hover:bg-gold/10 hover:text-gold-light hover:pl-6 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:bg-gold/5"
                          role="menuitem"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-body text-text-secondary transition-all duration-200 hover:text-gold-light rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:text-gold-light"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="text-sm font-body text-text-secondary transition-all duration-200 hover:text-gold-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:text-gold-light"
          >
            Log In
          </Link>
          <Link
            href="/waitlist"
            className="gold-bg-gradient rounded-lg px-6 py-2.5 text-sm font-body font-semibold text-bg-primary transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-gold/20 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:ring-offset-2 focus:ring-offset-bg-primary"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-text-primary p-2 -mr-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all duration-200"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden lg:hidden border-t border-border bg-bg-primary"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label} className="py-1">
                    <button
                      onClick={() => toggleDropdown(link.label)}
                      className={`flex items-center justify-between w-full text-sm font-body transition-all duration-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                        openDropdown === link.label
                          ? "text-gold-light bg-gold/5"
                          : "text-text-secondary hover:text-gold-light hover:bg-gold/5"
                      }`}
                      aria-expanded={openDropdown === link.label}
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          openDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-4 mt-1 space-y-1 border-l-2 border-gold/20 pl-4">
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeAll}
                                className="block py-2.5 text-sm text-text-secondary transition-all duration-150 hover:text-gold-light hover:pl-2 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gold/50"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeAll}
                    className="block py-2.5 text-sm text-text-secondary transition-all duration-150 hover:text-gold-light hover:bg-gold/5 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    {link.label}
                  </Link>
                )
              )}

              <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                <Link
                  href="/login"
                  onClick={closeAll}
                  className="text-center text-sm text-text-secondary transition-all duration-150 hover:text-gold-light hover:bg-gold/5 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  Log In
                </Link>
                <Link
                  href="/waitlist"
                  onClick={closeAll}
                  className="gold-bg-gradient rounded-lg px-6 py-3 text-center text-sm font-body font-semibold text-bg-primary transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}