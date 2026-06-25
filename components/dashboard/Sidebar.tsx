"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  type UserType,
  dashboardConfigs,
  sharedBottomLinks,
} from "@/config/dashboardConfig";
import { ChevronRight } from "lucide-react";

interface SidebarProps {
  userType: UserType;
  userName?: string;
  userAvatar?: string;
}

export default function Sidebar({ userType, userName = "User", userAvatar }: SidebarProps) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);
  const config = dashboardConfigs[userType];

  return (
    <motion.aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ width: hovered ? 240 : 72 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="hidden lg:flex fixed left-0 top-0 h-full z-40 flex-col bg-[#0D0D0D] border-r border-[#2A2A2A] overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center h-[64px] px-4 border-b border-[#2A2A2A] shrink-0 overflow-hidden">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative w-9 h-9 shrink-0">
            <Image src="/logo.png" alt="T.O.S.E" fill className="object-contain" priority />
          </div>
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-bold whitespace-nowrap"
                style={{
                  background: "linear-gradient(135deg, #E8C56A, #C9973A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                T.O.S.E
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Main Nav Links */}
      <nav className="flex-1 flex flex-col gap-1 px-2 py-4 overflow-y-auto overflow-x-hidden">
        {config.sidebarLinks.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group overflow-hidden",
                isActive
                  ? "bg-[#1a1200] text-[#D4A843]"
                  : "text-[#9A9A9A] hover:bg-[#141414] hover:text-white"
              )}
            >
              {/* Active indicator */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                  style={{ background: "linear-gradient(180deg, #E8C56A, #C9973A)" }}
                />
              )}

              <Icon
                size={19}
                className={cn("shrink-0 transition-colors duration-200",
                  isActive ? "text-[#D4A843]" : "text-[#9A9A9A] group-hover:text-white"
                )}
              />

              <AnimatePresence>
                {hovered && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.18 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="flex flex-col gap-1 px-2 py-3 border-t border-[#2A2A2A] overflow-x-hidden">
        {sharedBottomLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 overflow-hidden",
                isActive
                  ? "bg-[#1a1200] text-[#D4A843]"
                  : "text-[#9A9A9A] hover:bg-[#141414] hover:text-white"
              )}
            >
              <Icon size={18} className="shrink-0" />
              <AnimatePresence>
                {hovered && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.18 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}

        {/* User profile */}
        <div className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-xl mt-1 cursor-pointer hover:bg-[#141414] transition-colors duration-200 overflow-hidden"
        )}>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-[#0A0A0A]"
            style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)" }}
          >
            {userName.charAt(0).toUpperCase()}
          </div>
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.18 }}
                className="flex items-center justify-between flex-1 overflow-hidden"
              >
                <div className="overflow-hidden">
                  <p className="text-xs font-semibold text-white truncate">{userName}</p>
                  <p className="text-[10px] text-[#5A5A5A] truncate">{config.label}</p>
                </div>
                <ChevronRight size={13} className="text-[#5A5A5A] shrink-0" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}