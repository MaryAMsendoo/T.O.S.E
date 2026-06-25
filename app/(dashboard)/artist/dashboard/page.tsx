"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  DollarSign,
  Star,
  TrendingUp,
  ArrowRight,
  MoreHorizontal,
  Music,
  Clock,
  CheckCircle2,
  MapPin,
  Play,
  FileText,
  BrainCircuit,
} from "lucide-react";

// ─── Types ───────────────────────────────────
type BookingStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";

interface Booking {
  id: string;
  eventName: string;
  planner: string;
  date: string;
  month: string;
  day: string;
  venue: string;
  fee: string;
  status: BookingStatus;
}

// ─── Data ────────────────────────────────────
const stats = [
  { label: "Total Bookings", value: "34", sub: "This year", icon: Calendar, trend: "+6 this month", accent: "#C9973A" },
  { label: "Upcoming Shows", value: "5", sub: "Next 30 days", icon: Music, trend: "Next: Jun 8", accent: "#C9973A" },
  { label: "Total Earnings", value: "₦8.4M", sub: "This year", icon: DollarSign, trend: "↑ 18% vs last year", accent: "#4CAF50" },
  { label: "Average Rating", value: "4.9", sub: "From 28 reviews", icon: Star, trend: "Top rated artist", accent: "#F59E0B" },
];

const upcomingBookings: Booking[] = [
  { id: "1", eventName: "Corporate Gala Dinner", planner: "Adaeze Events", date: "JUN 08", month: "JUN", day: "08", venue: "Eko Hotels & Suites", fee: "₦350,000", status: "Confirmed" },
  { id: "2", eventName: "Wedding Reception", planner: "Pearl Occasions", date: "JUN 21", month: "JUN", day: "21", venue: "The Dome, Lekki", fee: "₦280,000", status: "Confirmed" },
  { id: "3", eventName: "Birthday Concert", planner: "BigDeal Events", date: "JUL 04", month: "JUL", day: "04", venue: "Landmark Centre", fee: "₦500,000", status: "Pending" },
  { id: "4", eventName: "Product Launch Show", planner: "Zenith Corp", date: "JUL 15", month: "JUL", day: "15", venue: "Oriental Hotel", fee: "₦420,000", status: "Pending" },
];

const recentActivity = [
  { text: "Payment of ₦350,000 received for Corporate Gala Dinner", time: "1 hour ago", type: "payment" },
  { text: "New booking request from BigDeal Events for Jul 4", time: "3 hours ago", type: "booking" },
  { text: "Contract signed for Wedding Reception — Jun 21", time: "Yesterday", type: "contract" },
  { text: "Review received: ⭐⭐⭐⭐⭐ from Adaeze Events", time: "2 days ago", type: "review" },
];

const statusConfig: Record<BookingStatus, { color: string; bg: string }> = {
  Confirmed: { color: "#4CAF50", bg: "#0a1f0a" },
  Pending: { color: "#F59E0B", bg: "#1a1200" },
  Completed: { color: "#9A9A9A", bg: "#1A1A1A" },
  Cancelled: { color: "#EF4444", bg: "#1f0a0a" },
};

const earningsData = [
  { month: "Jan", amount: 420000 },
  { month: "Feb", amount: 680000 },
  { month: "Mar", amount: 550000 },
  { month: "Apr", amount: 920000 },
  { month: "May", amount: 780000 },
  { month: "Jun", amount: 1050000 },
];

const maxEarning = Math.max(...earningsData.map((e) => e.amount));

export default function ArtistDashboard() {
  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">

      {/* Welcome Banner */}
      <div className="relative rounded-2xl overflow-hidden p-6 sm:p-8 border border-[#2A2A2A]"
        style={{ background: "linear-gradient(135deg, #1a1200 0%, #141414 60%, #0f0f0f 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <Image src="/art2.png" alt="" fill className="object-cover object-top" />
        </div>
        <div className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full blur-[100px] opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-1">Artist Workspace</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Welcome back, <span style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>DJ Krizbeatz</span>
            </h2>
            <p className="text-sm text-[#9A9A9A]">Manage your bookings, earnings and performance schedule.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/artist/portfolio"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#C9973A]/40 text-sm font-semibold text-[#D4A843] hover:bg-[#1a1200] transition-colors duration-200">
              <Play size={15} /> View Portfolio
            </Link>
            <Link href="/artist/ai"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A]"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}>
              <BrainCircuit size={15} /> AI Chief of Staff
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, trend, accent }) => (
          <div key={label} className="flex flex-col gap-3 p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#9A9A9A] font-medium">{label}</p>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${accent}15`, border: `1px solid ${accent}30` }}>
                <Icon size={15} style={{ color: accent }} />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>{value}</p>
              <p className="text-xs text-[#5A5A5A] mt-0.5">{sub}</p>
            </div>
            <p className="text-[10px] text-[#C9973A] font-medium">{trend}</p>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Upcoming Bookings */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">Upcoming Bookings</h3>
              <p className="text-xs text-[#5A5A5A]">Your confirmed and pending performances.</p>
            </div>
            <Link href="/artist/bookings" className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={13} />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {upcomingBookings.map((booking) => {
              const status = statusConfig[booking.status];
              return (
                <div key={booking.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200 cursor-pointer">
                  {/* Date */}
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl shrink-0"
                    style={{ background: "linear-gradient(135deg, #1a1200, #2a1e00)", border: "1px solid rgba(201,151,58,0.2)" }}>
                    <span className="text-[9px] font-bold text-[#C9973A] uppercase">{booking.month}</span>
                    <span className="text-lg font-bold text-white leading-tight">{booking.day}</span>
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{booking.eventName}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <MapPin size={10} className="text-[#5A5A5A] shrink-0" />
                      <p className="text-xs text-[#5A5A5A] truncate">{booking.venue}</p>
                    </div>
                  </div>
                  {/* Fee */}
                  <p className="text-sm font-semibold text-white shrink-0 hidden sm:block">{booking.fee}</p>
                  {/* Status */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full shrink-0"
                    style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                    <span className="text-[10px] font-semibold" style={{ color: status.color }}>{booking.status}</span>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]">
                    <MoreHorizontal size={16} className="text-[#9A9A9A]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5">

          {/* Earnings Chart */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-white">Earnings</h3>
                <p className="text-xs text-[#5A5A5A]">Last 6 months</p>
              </div>
              <TrendingUp size={15} className="text-[#4CAF50]" />
            </div>
            {/* Bar chart */}
            <div className="flex items-end gap-2 h-28">
              {earningsData.map(({ month, amount }) => (
                <div key={month} className="flex flex-col items-center gap-1 flex-1">
                  <div className="w-full rounded-t-md transition-all duration-300 hover:opacity-80"
                    style={{
                      height: `${(amount / maxEarning) * 100}%`,
                      background: amount === maxEarning
                        ? "linear-gradient(180deg, #E8C56A, #C9973A)"
                        : "linear-gradient(180deg, #2A2A2A, #1A1A1A)",
                      minHeight: "8px",
                    }} />
                  <span className="text-[9px] text-[#5A5A5A]">{month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#5A5A5A]">This month</p>
                <p className="text-sm font-bold text-white">₦1,050,000</p>
              </div>
              <Link href="/artist/earnings" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
                Full report <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: "View Contracts", icon: FileText, href: "/artist/contracts" },
                { label: "Performance Schedule", icon: Calendar, href: "/artist/schedule" },
                { label: "Pending Requests", icon: Clock, href: "/artist/bookings?filter=pending" },
                { label: "Completed Shows", icon: CheckCircle2, href: "/artist/bookings?filter=completed" },
              ].map(({ label, icon: Icon, href }) => (
                <Link key={label} href={href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1A1A1A] transition-colors duration-200 group">
                  <Icon size={15} className="text-[#C9973A] shrink-0" />
                  <span className="text-sm text-[#9A9A9A] group-hover:text-white transition-colors">{label}</span>
                  <ArrowRight size={12} className="text-[#5A5A5A] ml-auto group-hover:text-[#C9973A] transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
          <Link href="/artist/activity" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
            View all <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {recentActivity.map(({ text, time, type }) => {
            const colors: Record<string, string> = { payment: "#4CAF50", booking: "#C9973A", contract: "#3B82F6", review: "#F59E0B" };
            const color = colors[type];
            return (
              <div key={text} className="flex flex-col gap-2 p-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]">
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
                <p className="text-xs text-[#9A9A9A] leading-relaxed">{text}</p>
                <p className="text-[10px] text-[#5A5A5A]">{time}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}