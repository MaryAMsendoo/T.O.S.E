"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  {
    href: "#",
    label: "For You",
    dropdown: [
      { href: "/for/planners", label: "Event Planners" },
      { href: "/for/artists", label: "Artists & Performers" },
      { href: "/for/venues", label: "Venue Owners" },
      { href: "/for/vendors", label: "Vendors" },
    ],
  },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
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
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm font-body text-text-secondary transition-colors hover:text-gold-light">
                  {link.label}
                  <ChevronDown className="h-3 w-3" />
                </button>
                {openDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-56 rounded-xl border border-border bg-bg-card p-2 shadow-xl"
                  >
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-lg px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-gold/10 hover:text-gold-light"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-body text-text-secondary transition-colors hover:text-gold-light"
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
            className="text-sm font-body text-text-secondary transition-colors hover:text-gold-light"
          >
            Log In
          </Link>
          <Link
            href="/waitlist"
            className="gold-bg-gradient rounded-lg px-6 py-2.5 text-sm font-body font-semibold text-bg-primary transition-all hover:scale-105 hover:shadow-lg hover:shadow-gold/20"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-text-primary p-2 -mr-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden lg:hidden"
      >
        <div className="border-t border-border bg-bg-primary px-4 py-4">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="py-1">
                <p className="text-sm font-medium text-text-muted">{link.label}</p>
                <div className="ml-4 mt-1 space-y-1">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-1.5 text-sm text-text-secondary transition-colors hover:text-gold-light"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-sm text-text-secondary transition-colors hover:text-gold-light"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <Link
              href="/login"
              className="text-center text-sm text-text-secondary transition-colors hover:text-gold-light"
              onClick={() => setIsOpen(false)}
            >
              Log In
            </Link>
            <Link
              href="/waitlist"
              className="gold-bg-gradient rounded-lg px-6 py-3 text-center text-sm font-body font-semibold text-bg-primary transition-all hover:scale-105"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.div>
    </nav>
  );
}