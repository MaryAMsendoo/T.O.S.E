"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Integrations", href: "/integrations" },
    { label: "Changelog", href: "/changelog" },
  ],
  "For Users": [
    { label: "Event Planners", href: "/for/planners" },
    { label: "Artists", href: "/for/artists" },
    { label: "Venue Owners", href: "/for/venues" },
    { label: "Vendors", href: "/for/vendors" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Documentation", href: "/docs" },
    { label: "API Reference", href: "/api" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

const socials = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-5">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative w-10 h-10">
                  <Image
                    src="/logo.png"
                    alt="T.O.S.E Logo"
                    fill
                    className="object-contain"
                    sizes="40px"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading text-xl font-bold text-gold-light group-hover:text-gold transition-colors leading-none">
                    T.O.S.E
                  </span>
                  <span className="text-[10px] text-text-muted font-body tracking-wider">
                    Trust Operating System
                  </span>
                </div>
              </Link>
              <p className="mt-4 text-sm text-text-muted max-w-xs font-body leading-relaxed">
                The AI-powered operating system for the entertainment industry.
                Manage bookings, payments, vendors, and projects all in one place.
              </p>
              <div className="mt-6 flex gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="rounded-lg border border-border p-2.5 text-text-muted transition-all hover:border-gold hover:text-gold-light hover:bg-gold/5"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-heading text-sm font-semibold text-text-primary uppercase tracking-wider">
                  {title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-text-muted transition-colors hover:text-gold-light font-body"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="mt-16 border-t border-border pt-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h4 className="font-heading text-lg font-semibold text-text-primary">
                  Stay in the Loop
                </h4>
                <p className="text-sm text-text-muted font-body mt-1">
                  Get the latest updates on new features and product news.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-xl border border-border bg-bg-card px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                />
                <button className="gold-bg-gradient rounded-xl px-6 py-3 text-sm font-body font-semibold text-bg-primary transition-all hover:scale-105 whitespace-nowrap flex items-center gap-2">
                  Subscribe <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}