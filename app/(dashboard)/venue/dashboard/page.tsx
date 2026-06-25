"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Calendar, DollarSign, Star, Building2, ArrowRight,
  MoreHorizontal, Clock, CheckCircle2, MapPin,
  FileText, BrainCircuit, Plus, Users, TrendingUp,
} from "lucide-react";

type BookingStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";

interface VenueBooking {
  id: string;
  eventName: string;
  planner: string;
  month: string;
  day: string;
  guests: string;
  fee: string;
  status: BookingStatus;
}

const stats = [
  { label: "Total Bookings", value: "18", sub: "This year", icon: Calendar, trend: "+4 this month", accent: "#C9973A" },
  { label: "Occupancy Rate", value: "76%", sub: "Last 30 days", icon: Building2, trend: "Above average", accent: "#C9973A" },
  { label: "Total Revenue", value: "₦14.8M", sub: "This year", icon: DollarSign, trend: "↑ 31% vs last year", accent: "#4CAF50" },
  { label: "Average Rating", value: "4.7", sub: "From 34 reviews", icon: Star, trend: "Verified venue", accent: "#F59E0B" },
];

const bookings: VenueBooking[] = [
  { id: "1", eventName: "Wedding — Kemi & Tunde", planner: "Adaeze Events", month: "MAY", day: "25", guests: "350 guests", fee: "₦2,500,000", status: "Confirmed" },
  { id: "2", eventName: "Corporate Gala Dinner", planner: "Zenith Corp", month: "JUN", day: "08", guests: "200 guests", fee: "₦1,800,000", status: "Confirmed" },
  { id: "3", eventName: "Music Festival", planner: "BigDeal Events", month: "JUN", day: "28", guests: "1,000 guests", fee: "₦4,500,000", status: "Pending" },
  { id: "4", eventName: "Annual Gala", planner: "Pearl Occasions", month: "JUL", day: "12", guests: "450 guests", fee: "₦3,200,000", status: "Pending" },
];

// Calendar heatmap - days of June
const calendarDays = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  status: [8, 15, 21, 25, 28].includes(i + 1) ? "booked" :
    [10, 17, 23].includes(i + 1) ? "tentative" : "free",
}));

const statusConfig: Record<BookingStatus, { color: string; bg: string }> = {
  Confirmed: { color: "#4CAF50", bg: "#0a1f0a" },
  Pending: { color: "#F59E0B", bg: "#1a1200" },
  Completed: { color: "#9A9A9A", bg: "#1A1A1A" },
  Cancelled: { color: "#EF4444", bg: "#1f0a0a" },
};

export default function VenueDashboard() {
  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">

      {/* Welcome Banner */}
      <div className="relative rounded-2xl overflow-hidden p-6 sm:p-8 border border-[#2A2A2A]"
        style={{ background: "linear-gradient(135deg, #1a1200 0%, #141414 60%, #0f0f0f 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <Image src="/event17.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full blur-[100px] opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-1">Venue Owner Workspace</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Welcome back, <span style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Funke Adeleke</span>
            </h2>
            <p className="text-sm text-[#9A9A9A]">Manage your venue bookings, contracts and earnings.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/venue/listings"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#C9973A]/40 text-sm font-semibold text-[#D4A843] hover:bg-[#1a1200] transition-colors duration-200">
              <Plus size={15} /> Add Venue
            </Link>
            <Link href="/venue/ai"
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

        {/* Bookings list */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">Venue Bookings</h3>
              <p className="text-xs text-[#5A5A5A]">Upcoming events booked at your venue.</p>
            </div>
            <Link href="/venue/bookings" className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {bookings.map((booking) => {
              const status = statusConfig[booking.status];
              return (
                <div key={booking.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl shrink-0"
                    style={{ background: "linear-gradient(135deg, #1a1200, #2a1e00)", border: "1px solid rgba(201,151,58,0.2)" }}>
                    <span className="text-[9px] font-bold text-[#C9973A] uppercase">{booking.month}</span>
                    <span className="text-lg font-bold text-white leading-tight">{booking.day}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{booking.eventName}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-[#5A5A5A]">{booking.planner}</span>
                      <span className="flex items-center gap-1 text-xs text-[#5A5A5A]">
                        <Users size={10} /> {booking.guests}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-white shrink-0 hidden sm:block">{booking.fee}</p>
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

        {/* Right — Calendar + quick actions */}
        <div className="flex flex-col gap-5">

          {/* Mini calendar */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-white">June 2025</h3>
                <p className="text-xs text-[#5A5A5A]">Venue availability</p>
              </div>
              <Link href="/venue/calendar" className="text-xs text-[#C9973A] hover:text-[#E8C56A] transition-colors">Full view</Link>
            </div>
            {/* Day grid */}
            <div className="grid grid-cols-7 gap-1 mb-3">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <p key={i} className="text-[9px] text-[#5A5A5A] text-center font-semibold">{d}</p>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map(({ day, status }) => (
                <div key={day}
                  className="aspect-square rounded-md flex items-center justify-center text-[10px] font-medium cursor-pointer transition-all duration-150"
                  style={{
                    background: status === "booked" ? "linear-gradient(135deg, #E8C56A, #C9973A)"
                      : status === "tentative" ? "#1a1200"
                        : "#1A1A1A",
                    color: status === "booked" ? "#0A0A0A"
                      : status === "tentative" ? "#C9973A"
                        : "#5A5A5A",
                    border: status === "tentative" ? "1px solid rgba(201,151,58,0.3)" : "none",
                  }}>
                  {day}
                </div>
              ))}
            </div>
            {/* Legend */}
            <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[#2A2A2A]">
              {[
                { label: "Booked", color: "#C9973A" },
                { label: "Tentative", color: "#C9973A", border: true },
                { label: "Available", color: "#5A5A5A" },
              ].map(({ label, color }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm shrink-0" style={{ background: color }} />
                  <span className="text-[9px] text-[#5A5A5A]">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: "View Contracts", icon: FileText, href: "/venue/contracts" },
                { label: "Earnings Report", icon: TrendingUp, href: "/venue/earnings" },
                { label: "Pending Requests", icon: Clock, href: "/venue/bookings?filter=pending" },
                { label: "Venue Listing", icon: MapPin, href: "/venue/listings" },
                { label: "Completed Events", icon: CheckCircle2, href: "/venue/bookings?filter=completed" },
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
    </div>
  );
}