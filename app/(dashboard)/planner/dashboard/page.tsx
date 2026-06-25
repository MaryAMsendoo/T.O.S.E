"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  TrendingUp,
  CreditCard,
  Store,
  ArrowRight,
  MoreHorizontal,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Wallet,
  Users,
  BarChart3,
  Gift,
} from "lucide-react";

// ─── Types ───
type EventStatus = "In Progress" | "Confirmed" | "Planning" | "Pending";

interface Event {
  id: string;
  title: string;
  venue: string;
  date: string;
  month: string;
  day: string;
  budget: string;
  status: EventStatus;
}

interface Vendor {
  name: string;
  category: string;
  rating: number;
  avatar: string;
  status: "Booked" | "Shortlisted";
}

interface Activity {
  text: string;
  time: string;
  type: "payment" | "booking" | "contract" | "task";
}

// ─── Data ───
const stats = [
  {
    label: "Upcoming Events",
    value: "8",
    sub: "Scheduled",
    icon: Calendar,
    accent: "#C9973A",
    bg: "#1a1200",
    trend: "+2 this month",
  },
  {
    label: "Total Bookings",
    value: "24",
    sub: "This Month",
    icon: TrendingUp,
    accent: "#C9973A",
    bg: "#1a1200",
    trend: "↑ 12% vs last month",
  },
  {
    label: "Total Budget",
    value: "₦18.75M",
    sub: "Across all events",
    icon: Wallet,
    accent: "#C9973A",
    bg: "#1a1200",
    trend: "Across 8 events",
  },
  {
    label: "Payments Collected",
    value: "₦12.45M",
    sub: "66% of total budget",
    icon: CreditCard,
    accent: "#4CAF50",
    bg: "#0a1f0a",
    trend: "₦4.1M pending",
  },
];

const quickActions = [
  { label: "Search Vendors", sub: "Find trusted vendors", icon: Store, href: "/planner/vendors" },
  { label: "Initiate Payment", sub: "Start a new payment", icon: CreditCard, href: "/planner/payments" },
  { label: "Redeem a Code", sub: "Apply promo or access code", icon: Gift, href: "/planner/redeem" },
  { label: "Track Redemptions", sub: "View redemptions & history", icon: BarChart3, href: "/planner/redemptions" },
];

const upcomingEvents: Event[] = [
  { id: "1", title: "Wedding — Kemi & Tunde", venue: "Lagos Oriental Hotel", date: "MAY 25", month: "MAY", day: "25", budget: "₦4,500,000", status: "In Progress" },
  { id: "2", title: "Corporate Gala Dinner", venue: "Eko Hotels & Suites", date: "JUN 08", month: "JUN", day: "08", budget: "₦6,200,000", status: "Confirmed" },
  { id: "3", title: "Birthday Celebration", venue: "The Dome, Lekki", date: "JUN 21", month: "JUN", day: "21", budget: "₦2,800,000", status: "Planning" },
  { id: "4", title: "Product Launch Event", venue: "Landmark Centre", date: "JUL 05", month: "JUL", day: "05", budget: "₦5,250,000", status: "Pending" },
];

const topVendors: Vendor[] = [
  { name: "Flavours Catering", category: "Catering", rating: 4.9, avatar: "/vendor1.png", status: "Booked" },
  { name: "LightHouse Decor", category: "Decoration", rating: 4.8, avatar: "/event20.png", status: "Booked" },
  { name: "SoundWave AV", category: "Audio/Visual", rating: 4.7, avatar: "/event19.png", status: "Shortlisted" },
];

const recentActivity: Activity[] = [
  { text: "Escrow payment of ₦2.5M released to Flavours Catering", time: "2 hours ago", type: "payment" },
  { text: "DJ Krizbeatz confirmed booking for Corporate Gala Dinner", time: "5 hours ago", type: "booking" },
  { text: "Contract signed for Wedding — Kemi & Tunde", time: "Yesterday", type: "contract" },
  { text: "Task 'Venue Setup Checklist' marked as complete", time: "Yesterday", type: "task" },
  { text: "New vendor proposal received from SoundWave AV", time: "2 days ago", type: "booking" },
];

const budgetData = {
  total: 18750000,
  collected: 12450000,
  pending: 4100000,
  remaining: 2200000,
};

// ─── Helpers ────
const statusConfig: Record<EventStatus, { color: string; bg: string; icon: React.ElementType }> = {
  "In Progress": { color: "#F59E0B", bg: "#1a1200", icon: Clock },
  "Confirmed": { color: "#4CAF50", bg: "#0a1f0a", icon: CheckCircle2 },
  "Planning": { color: "#3B82F6", bg: "#0a0f1f", icon: AlertCircle },
  "Pending": { color: "#9A9A9A", bg: "#1A1A1A", icon: Clock },
};

const activityIcon: Record<Activity["type"], { color: string; icon: React.ElementType }> = {
  payment: { color: "#4CAF50", icon: CreditCard },
  booking: { color: "#C9973A", icon: Users },
  contract: { color: "#3B82F6", icon: CheckCircle2 },
  task: { color: "#9A9A9A", icon: CheckCircle2 },
};

function formatAmount(amount: number) {
  if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(2)}M`;
  if (amount >= 1000) return `₦${(amount / 1000).toFixed(0)}K`;
  return `₦${amount}`;
}

// ─── Component ───
export default function PlannerDashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = upcomingEvents.filter((e) =>
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.venue.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">

      {/* Welcome Banner */}
      <div
        className="relative rounded-2xl overflow-hidden p-6 sm:p-8 border border-[#2A2A2A]"
        style={{ background: "linear-gradient(135deg, #1a1200 0%, #141414 60%, #0f0f0f 100%)" }}
      >
        {/* Background image */}
        <div className="absolute inset-0 opacity-10">
          <Image src="/event1.png" alt="" fill className="object-cover" />
        </div>
        {/* Gold glow */}
        <div className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full blur-[100px] opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-1">
              Event Planner Workspace
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1"
              style={{ fontFamily: "var(--font-heading)" }}>
              Welcome back, <span style={{
                background: "linear-gradient(135deg, #E8C56A, #C9973A)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>Adaeze</span>
            </h2>
            <p className="text-sm text-[#9A9A9A]">Plan, organize and deliver unforgettable experiences.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/planner/events/new"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#C9973A]/40 text-sm font-semibold text-[#D4A843] hover:bg-[#1a1200] transition-colors duration-200">
              <Plus size={16} /> Create New Event
            </Link>
            <Link href="/planner/events"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A]"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}>
              <Calendar size={16} /> Add New Event
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, accent, bg, trend }) => (
          <div key={label}
            className="flex flex-col gap-3 p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#9A9A9A] font-medium">{label}</p>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: bg, border: `1px solid ${accent}30` }}>
                <Icon size={15} style={{ color: accent }} />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                {value}
              </p>
              <p className="text-xs text-[#5A5A5A] mt-0.5">{sub}</p>
            </div>
            <p className="text-[10px] text-[#C9973A] font-medium">{trend}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map(({ label, sub, icon: Icon, href }) => (
          <Link key={label} href={href}
            className="group flex items-center gap-3 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 hover:bg-[#1a1200]/40 transition-all duration-200">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #1a1200, #2a1e00)", border: "1px solid rgba(201,151,58,0.2)" }}>
              <Icon size={16} className="text-[#C9973A]" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{label}</p>
              <p className="text-xs text-[#5A5A5A] truncate">{sub}</p>
            </div>
            <ArrowRight size={14} className="text-[#5A5A5A] group-hover:text-[#C9973A] ml-auto shrink-0 transition-colors duration-200" />
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left — Upcoming Events (2/3 width) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">Upcoming Events</h3>
              <p className="text-xs text-[#5A5A5A]">Your scheduled events at a glance.</p>
            </div>
            <Link href="/planner/events"
              className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors duration-200">
              View all events <ArrowRight size={13} />
            </Link>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] focus-within:border-[#C9973A]/50 transition-colors duration-200">
            <Search size={14} className="text-[#5A5A5A] shrink-0" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
            />
            <Filter size={14} className="text-[#5A5A5A] shrink-0 cursor-pointer hover:text-[#C9973A] transition-colors" />
          </div>

          {/* Events list */}
          <div className="flex flex-col gap-3">
            {filteredEvents.map((event) => {
              const status = statusConfig[event.status];
              const StatusIcon = status.icon;
              return (
                <div key={event.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200 cursor-pointer">
                  {/* Date block */}
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl shrink-0"
                    style={{ background: "linear-gradient(135deg, #1a1200, #2a1e00)", border: "1px solid rgba(201,151,58,0.2)" }}>
                    <span className="text-[9px] font-bold text-[#C9973A] uppercase">{event.month}</span>
                    <span className="text-lg font-bold text-white leading-tight">{event.day}</span>
                  </div>

                  {/* Event info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{event.title}</p>
                    <p className="text-xs text-[#5A5A5A] truncate">{event.venue}</p>
                  </div>

                  {/* Budget */}
                  <p className="text-sm font-semibold text-white shrink-0 hidden sm:block">{event.budget}</p>

                  {/* Status */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full shrink-0"
                    style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                    <StatusIcon size={11} style={{ color: status.color }} />
                    <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                      {event.status}
                    </span>
                  </div>

                  {/* More */}
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 rounded-lg hover:bg-[#2A2A2A]">
                    <MoreHorizontal size={16} className="text-[#9A9A9A]" />
                  </button>
                </div>
              );
            })}

            {filteredEvents.length === 0 && (
              <div className="text-center py-10 text-[#5A5A5A] text-sm">
                No events match your search.
              </div>
            )}
          </div>
        </div>

        {/* Right — Budget + Task Overview (1/3 width) */}
        <div className="flex flex-col gap-5">

          {/* Budget Overview */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-white">Budget Overview</h3>
                <p className="text-xs text-[#5A5A5A]">Across all events</p>
              </div>
              <MoreHorizontal size={16} className="text-[#5A5A5A] cursor-pointer hover:text-[#9A9A9A]" />
            </div>

            {/* Donut chart — CSS based */}
            <div className="flex items-center justify-center mb-5">
              <div className="relative w-28 h-28">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  {/* Background circle */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#2A2A2A" strokeWidth="10" />
                  {/* Collected — 66% */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#C9973A" strokeWidth="10"
                    strokeDasharray={`${66 * 2.39} ${100 * 2.39}`} strokeLinecap="round" />
                  {/* Pending — 22% */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#3B82F6" strokeWidth="10"
                    strokeDasharray={`${22 * 2.39} ${100 * 2.39}`}
                    strokeDashoffset={`-${66 * 2.39}`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-sm font-bold text-white">₦18.75M</p>
                  <p className="text-[9px] text-[#5A5A5A]">Total Budget</p>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-3">
              {[
                { label: "Payments Collected", value: formatAmount(budgetData.collected), pct: "66%", color: "#C9973A" },
                { label: "Pending Payments", value: formatAmount(budgetData.pending), pct: "22%", color: "#3B82F6" },
                { label: "Remaining Balance", value: formatAmount(budgetData.remaining), pct: "12%", color: "#2A2A2A" },
              ].map(({ label, value, pct, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
                    <span className="text-xs text-[#9A9A9A]">{label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">{value}</span>
                    <span className="text-[10px] text-[#5A5A5A]">({pct})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Task Overview */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-white">Task Overview</h3>
                <p className="text-xs text-[#5A5A5A]">18 / 25 tasks completed</p>
              </div>
            </div>

            {/* Progress ring */}
            <div className="flex items-center gap-4 mb-4">
              <div className="relative w-16 h-16 shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#2A2A2A" strokeWidth="12" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#C9973A" strokeWidth="12"
                    strokeDasharray={`${72 * 2.51} ${100 * 2.51}`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-xs font-bold text-white">72%</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1">72% Completed</p>
                <p className="text-xs text-[#5A5A5A]">7 tasks remaining</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-2 bg-[#2A2A2A] rounded-full overflow-hidden mb-4">
              <div className="h-full rounded-full"
                style={{ width: "72%", background: "linear-gradient(90deg, #E8C56A, #C9973A)" }} />
            </div>

            <Link href="/planner/tasks"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold text-[#0A0A0A]"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}>
              View All Tasks
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Grid — Top Vendors + Recent Activity + Payments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Top Vendors */}
        <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Top Vendors</h3>
            <Link href="/planner/vendors" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {topVendors.map(({ name, category, rating, avatar, status }) => (
              <div key={name} className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-[#2A2A2A] shrink-0">
                  <Image src={avatar} alt={name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{name}</p>
                  <p className="text-[10px] text-[#5A5A5A]">{category} · ⭐ {rating}</p>
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  status === "Booked"
                    ? "text-[#4CAF50] bg-[#0a1f0a]"
                    : "text-[#C9973A] bg-[#1a1200]"
                }`}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
            <Link href="/planner/activity" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {recentActivity.map(({ text, time, type }) => {
              const { color, icon: Icon } = activityIcon[type];
              return (
                <div key={text} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                    <Icon size={12} style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#9A9A9A] leading-relaxed line-clamp-2">{text}</p>
                    <p className="text-[10px] text-[#5A5A5A] mt-0.5">{time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payments Summary */}
        <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Payments</h3>
            <Link href="/planner/payments" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { label: "Escrow Held", value: "₦2,200,000", color: "#C9973A", status: "Protected" },
              { label: "Awaiting Release", value: "₦1,800,000", color: "#F59E0B", status: "Pending" },
              { label: "Overdue Payment", value: "₦500,000", color: "#EF4444", status: "Overdue" },
              { label: "Released This Week", value: "₦4,500,000", color: "#4CAF50", status: "Completed" },
            ].map(({ label, value, color, status }) => (
              <div key={label} className="flex items-center justify-between p-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]">
                <div>
                  <p className="text-xs font-medium text-white">{label}</p>
                  <p className="text-sm font-bold text-white mt-0.5">{value}</p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ color, background: `${color}15`, border: `1px solid ${color}30` }}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}