"use client";

import { useState } from "react";
import { Bell, BrainCircuit, Search, Menu, ChevronDown, LogOut, Settings, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { type UserType, dashboardConfigs } from "@/config/dashboardConfig";

interface TopBarProps {
  userType: UserType;
  pageTitle?: string;
  userName?: string;
  onMenuClick?: () => void;
}

export default function TopBar({
  userType,
  pageTitle = "Dashboard",
  userName = "User",
  onMenuClick,
}: TopBarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const config = dashboardConfigs[userType];

  const notifications = [
    { id: 1, text: "New booking request from Adaeze", time: "2m ago", unread: true },
    { id: 2, text: "Payment of ₦450,000 released", time: "1h ago", unread: true },
    { id: 3, text: "Contract signed by Vendor A", time: "3h ago", unread: false },
    { id: 4, text: "Task 'Setup Stage' marked complete", time: "5h ago", unread: false },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-[72px] z-30 h-[64px] flex items-center justify-between px-4 sm:px-6 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#2A2A2A] transition-all duration-300">

      {/* Left — Hamburger (mobile) + Page title */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuClick}
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-[#2A2A2A] text-[#9A9A9A] hover:text-white hover:border-[#C9973A] transition-all duration-200"
        >
          <Menu size={18} />
        </button>

        {/* Page title */}
        <div>
          <h1 className="text-sm font-semibold text-white">{pageTitle}</h1>
          <p className="text-[10px] text-[#5A5A5A] hidden sm:block">{config.label} Workspace</p>
        </div>
      </div>

      {/* Center — Search (desktop) */}
      <div className="hidden md:flex items-center gap-2 w-full max-w-xs mx-6 px-3 py-2 rounded-xl bg-[#141414] border border-[#2A2A2A] focus-within:border-[#C9973A]/50 transition-colors duration-200">
        <Search size={14} className="text-[#5A5A5A] shrink-0" />
        <input
          type="text"
          placeholder="Search anything..."
          className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
        />
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-2">

        {/* AI Chief of Staff button */}
        <button
          className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-[#C9973A]/30 bg-[#1a1200] text-xs font-medium text-[#D4A843] hover:bg-[#2a1e00] transition-colors duration-200"
        >
          <BrainCircuit size={14} />
          <span className="hidden lg:inline">AI Chief</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            className="relative flex items-center justify-center w-9 h-9 rounded-xl border border-[#2A2A2A] text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/50 transition-all duration-200"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-[#0A0A0A] flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)" }}>
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-80 rounded-2xl bg-[#141414] border border-[#2A2A2A] shadow-2xl shadow-black/60 overflow-hidden z-50"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#2A2A2A]">
                  <p className="text-sm font-semibold text-white">Notifications</p>
                  <span className="text-xs text-[#C9973A] cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="flex flex-col divide-y divide-[#2A2A2A] max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className={`flex items-start gap-3 px-4 py-3 hover:bg-[#1A1A1A] transition-colors cursor-pointer ${n.unread ? "bg-[#1a1200]/40" : ""}`}>
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.unread ? "bg-[#C9973A]" : "bg-[#2A2A2A]"}`} />
                      <div className="flex-1">
                        <p className="text-xs text-white leading-relaxed">{n.text}</p>
                        <p className="text-[10px] text-[#5A5A5A] mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 border-t border-[#2A2A2A] text-center">
                  <span className="text-xs text-[#C9973A] cursor-pointer hover:underline">View all notifications</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-[#141414] transition-colors duration-200"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-[#0A0A0A] shrink-0"
              style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)" }}
            >
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="hidden sm:block text-xs font-medium text-white max-w-[80px] truncate">{userName}</span>
            <ChevronDown size={13} className="hidden sm:block text-[#5A5A5A]" />
          </button>

          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-52 rounded-2xl bg-[#141414] border border-[#2A2A2A] shadow-2xl shadow-black/60 overflow-hidden z-50"
              >
                {/* User info */}
                <div className="px-4 py-3 border-b border-[#2A2A2A]">
                  <p className="text-sm font-semibold text-white">{userName}</p>
                  <p className="text-xs text-[#5A5A5A]">{config.label}</p>
                </div>

                {/* Menu items */}
                {[
                  { icon: User, label: "View Profile" },
                  { icon: Settings, label: "Settings" },
                ].map(({ icon: Icon, label }) => (
                  <button key={label}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#9A9A9A] hover:text-white hover:bg-[#1A1A1A] transition-colors duration-150">
                    <Icon size={15} />
                    {label}
                  </button>
                ))}

                {/* Switch role */}
                <div className="border-t border-[#2A2A2A]">
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#9A9A9A] hover:text-white hover:bg-[#1A1A1A] transition-colors duration-150">
                    <BrainCircuit size={15} />
                    Switch Role
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#EF4444] hover:bg-[#1A1A1A] transition-colors duration-150">
                    <LogOut size={15} />
                    Log Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}