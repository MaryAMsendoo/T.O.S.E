"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, LogOut, Settings, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { type UserType, dashboardConfigs, sharedBottomLinks } from "@/config/dashboardConfig";

interface SideDrawerProps {
  userType: UserType;
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
}

export default function SideDrawer({
  userType,
  isOpen,
  onClose,
  userName = "User",
}: SideDrawerProps) {
  const pathname = usePathname();
  const config = dashboardConfigs[userType];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-[280px] flex flex-col bg-[#0D0D0D] border-r border-[#2A2A2A]"
          >
            {/* Header */}
            <div className="flex items-center justify-between h-[64px] px-4 border-b border-[#2A2A2A] shrink-0">
              <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
                <div className="relative w-9 h-9">
                  <Image src="/logo.png" alt="T.O.S.E" fill className="object-contain" />
                </div>
                <span
                  className="text-sm font-bold"
                  style={{
                    background: "linear-gradient(135deg, #E8C56A, #C9973A)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  T.O.S.E
                </span>
              </Link>
              <button
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-lg border border-[#2A2A2A] text-[#9A9A9A] hover:text-white transition-colors duration-200"
              >
                <X size={16} />
              </button>
            </div>

            {/* User info */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-[#2A2A2A]">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-[#0A0A0A] shrink-0"
                style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)" }}
              >
                {userName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{userName}</p>
                <p className="text-xs text-[#5A5A5A]">{config.label}</p>
              </div>
            </div>

            {/* Nav links */}
            <nav className="flex-1 flex flex-col gap-0.5 px-3 py-4 overflow-y-auto">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5A5A5A] px-3 mb-2">
                Navigation
              </p>
              {config.sidebarLinks.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                const Icon = link.icon;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200",
                      isActive
                        ? "bg-[#1a1200] text-[#D4A843]"
                        : "text-[#9A9A9A] hover:bg-[#141414] hover:text-white"
                    )}
                  >
                    {isActive && (
                      <span
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                        style={{ background: "linear-gradient(180deg, #E8C56A, #C9973A)" }}
                      />
                    )}
                    <Icon size={18} className="shrink-0" />
                    <span className="text-sm font-medium">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Bottom links */}
            <div className="flex flex-col gap-0.5 px-3 py-4 border-t border-[#2A2A2A]">
              {sharedBottomLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#9A9A9A] hover:text-white hover:bg-[#141414] transition-all duration-200"
                  >
                    <Icon size={17} className="shrink-0" />
                    <span className="text-sm font-medium">{link.label}</span>
                  </Link>
                );
              })}
              <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#EF4444] hover:bg-[#141414] transition-all duration-200 w-full">
                <LogOut size={17} className="shrink-0" />
                <span className="text-sm font-medium">Log Out</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}