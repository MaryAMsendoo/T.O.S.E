"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Search, BookOpen, CreditCard, Star, ArrowRight,
  MoreHorizontal, Clock, CheckCircle2, Shield,
  BrainCircuit, MapPin, Filter, Heart, TrendingUp,
} from "lucide-react";

type BookingStatus = "Confirmed" | "Pending" | "Completed" | "In Review";

interface Booking {
  id: string;
  service: string;
  provider: string;
  category: string;
  month: string;
  day: string;
  amount: string;
  status: BookingStatus;
  image: string;
}

const stats = [
  { label: "Active Bookings", value: "4", sub: "Currently active", icon: BookOpen, trend: "2 upcoming this week", accent: "#C9973A" },
  { label: "Total Spent", value: "₦3.2M", sub: "This year", icon: CreditCard, trend: "Across 12 events", accent: "#C9973A" },
  { label: "Escrow Protected", value: "₦850K", sub: "Currently held", icon: Shield, trend: "100% protected", accent: "#4CAF50" },
  { label: "Saved Vendors", value: "16", sub: "In your wishlist", icon: Heart, trend: "3 new this month", accent: "#EF4444" },
];

const bookings: Booking[] = [
  { id: "1", service: "Full Catering Service", provider: "Flavours Catering", category: "Catering", month: "JUN", day: "08", amount: "₦850,000", status: "Confirmed", image: "/vendor1.png" },
  { id: "2", service: "Event DJ & Sound", provider: "DJ Krizbeatz", category: "Entertainment", month: "JUN", day: "08", amount: "₦350,000", status: "Confirmed", image: "/art9.png" },
  { id: "3", service: "Floral Decoration", provider: "LightHouse Decor", category: "Decoration", month: "JUN", day: "08", amount: "₦420,000", status: "Pending", image: "/event20.png" },
  { id: "4", service: "Photography & Video", provider: "SnapPro Studios", category: "Media", month: "JUN", day: "08", amount: "₦280,000", status: "In Review", image: "/event6.png" },
];

const recommended = [
  { name: "SoundWave AV", category: "Audio/Visual", rating: 4.9, price: "From ₦200K", image: "/event19.png" },
  { name: "Bloom Decor", category: "Decoration", rating: 4.8, price: "From ₦150K", image: "/event20.png" },
  { name: "Chef Tunde", category: "Catering", rating: 4.7, price: "From ₦500K", image: "/vendor3.png" },
];

const statusConfig: Record<BookingStatus, { color: string; bg: string }> = {
  Confirmed: { color: "#4CAF50", bg: "#0a1f0a" },
  Pending: { color: "#F59E0B", bg: "#1a1200" },
  Completed: { color: "#9A9A9A", bg: "#1A1A1A" },
  "In Review": { color: "#3B82F6", bg: "#0a0f1f" },
};

export default function BuyerDashboard() {
  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">

      {/* Welcome Banner */}
      <div className="relative rounded-2xl overflow-hidden p-6 sm:p-8 border border-[#2A2A2A]"
        style={{ background: "linear-gradient(135deg, #1a1200 0%, #141414 60%, #0f0f0f 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <Image src="/event3.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full blur-[100px] opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-1">Client Workspace</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Welcome back, <span style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Blessing Nwosu</span>
            </h2>
            <p className="text-sm text-[#9A9A9A]">Discover and book trusted entertainment professionals.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/buyer/discover"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#C9973A]/40 text-sm font-semibold text-[#D4A843] hover:bg-[#1a1200] transition-colors duration-200">
              <Search size={15} /> Find Vendors
            </Link>
            <Link href="/buyer/ai"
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

      {/* Search bar */}
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#141414] border border-[#2A2A2A] focus-within:border-[#C9973A]/50 transition-colors duration-200">
        <Search size={16} className="text-[#5A5A5A] shrink-0" />
        <input type="text" placeholder="Search for artists, vendors, venues, caterers..."
          className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none flex-1" />
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2A2A2A] text-xs text-[#9A9A9A] hover:border-[#C9973A]/40 hover:text-white transition-all duration-200">
          <Filter size={13} /> Filter
        </button>
        <button className="px-5 py-2 rounded-xl text-xs font-semibold text-[#0A0A0A]"
          style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)" }}>
          Search
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* My Bookings */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">My Bookings</h3>
              <p className="text-xs text-[#5A5A5A]">Your active and upcoming bookings.</p>
            </div>
            <Link href="/buyer/bookings" className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {bookings.map((booking) => {
              const status = statusConfig[booking.status];
              return (
                <div key={booking.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#2A2A2A] shrink-0">
                    <Image src={booking.image} alt={booking.service} fill className="object-cover" sizes="50px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{booking.service}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-[#5A5A5A] truncate">{booking.provider}</p>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1A1A1A] text-[#9A9A9A]">{booking.category}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0 hidden sm:block">
                    <p className="text-sm font-semibold text-white">{booking.amount}</p>
                    <p className="text-[10px] text-[#5A5A5A]">{booking.month} {booking.day}</p>
                  </div>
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

        {/* Right — escrow + quick actions */}
        <div className="flex flex-col gap-5">
          {/* Escrow status */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={16} className="text-[#4CAF50]" />
              <h3 className="text-sm font-semibold text-white">Escrow Protection</h3>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Currently in Escrow", value: "₦850,000", color: "#C9973A" },
                { label: "Released This Month", value: "₦1,200,000", color: "#4CAF50" },
                { label: "Pending Approval", value: "₦420,000", color: "#F59E0B" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between p-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]">
                  <p className="text-xs text-[#9A9A9A]">{label}</p>
                  <p className="text-sm font-bold" style={{ color }}>{value}</p>
                </div>
              ))}
            </div>
            <Link href="/buyer/payments"
              className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold text-[#0A0A0A]"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}>
              View All Payments
            </Link>
          </div>

          {/* Quick actions */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: "Discover Vendors", icon: Search, href: "/buyer/discover" },
                { label: "Raise a Dispute", icon: Shield, href: "/buyer/support" },
                { label: "Pending Reviews", icon: Star, href: "/buyer/reviews" },
                { label: "Nearby Venues", icon: MapPin, href: "/buyer/discover?type=venue" },
                { label: "Spending Report", icon: TrendingUp, href: "/buyer/payments" },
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

      {/* Recommended vendors */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">Recommended For You</h3>
            <p className="text-xs text-[#5A5A5A]">Top rated vendors based on your event history.</p>
          </div>
          <Link href="/buyer/discover" className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors">
            See all <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {recommended.map(({ name, category, rating, price, image }) => (
            <div key={name} className="group rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-200">
              <div className="relative h-40 overflow-hidden">
                <Image src={image} alt={name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="300px" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
                <button className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#0A0A0A]/60 flex items-center justify-center backdrop-blur-sm">
                  <Heart size={13} className="text-[#9A9A9A] hover:text-[#EF4444] transition-colors" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-white mb-0.5">{name}</p>
                <p className="text-xs text-[#5A5A5A] mb-3">{category}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star size={11} className="text-[#F59E0B] fill-[#F59E0B]" />
                    <span className="text-xs font-semibold text-white">{rating}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#C9973A]">{price}</p>
                </div>
                <Link href="/buyer/discover"
                  className="mt-3 flex items-center justify-center gap-1 w-full py-2 rounded-xl text-xs font-semibold text-[#0A0A0A]"
                  style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)" }}>
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}