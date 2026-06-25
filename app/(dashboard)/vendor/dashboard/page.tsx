"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag, DollarSign, Star, TrendingUp, ArrowRight,
  MoreHorizontal, Store, Clock, CheckCircle2, Package,
  FileText, BrainCircuit, Plus, Eye,
} from "lucide-react";

type OrderStatus = "Active" | "Pending" | "Completed" | "Cancelled";

interface Order {
  id: string;
  eventName: string;
  planner: string;
  date: string;
  month: string;
  day: string;
  service: string;
  value: string;
  status: OrderStatus;
}

const stats = [
  { label: "Active Orders", value: "12", sub: "This month", icon: ShoppingBag, trend: "+3 this week", accent: "#C9973A" },
  { label: "Total Earnings", value: "₦6.2M", sub: "This year", icon: DollarSign, trend: "↑ 24% vs last year", accent: "#4CAF50" },
  { label: "Service Listings", value: "8", sub: "Active listings", icon: Store, trend: "2 pending approval", accent: "#C9973A" },
  { label: "Average Rating", value: "4.8", sub: "From 42 reviews", icon: Star, trend: "Top vendor badge", accent: "#F59E0B" },
];

const orders: Order[] = [
  { id: "1", eventName: "Wedding — Kemi & Tunde", planner: "Adaeze Events", date: "MAY 25", month: "MAY", day: "25", service: "Full Catering (200 guests)", value: "₦1,200,000", status: "Active" },
  { id: "2", eventName: "Corporate Gala Dinner", planner: "Zenith Corp", date: "JUN 08", month: "JUN", day: "08", service: "Buffet Service (150 guests)", value: "₦850,000", status: "Active" },
  { id: "3", eventName: "Birthday Celebration", planner: "Pearl Occasions", date: "JUN 21", month: "JUN", day: "21", service: "Cocktail Reception", value: "₦450,000", status: "Pending" },
  { id: "4", eventName: "Product Launch", planner: "BigDeal Events", date: "JUL 05", month: "JUL", day: "05", service: "Canape & Drinks", value: "₦380,000", status: "Pending" },
];

const listings = [
  { name: "Full Event Catering", category: "Catering", price: "From ₦800K", views: 142, bookings: 8, image: "/vendor1.png" },
  { name: "Cocktail & Drinks Service", category: "Beverages", price: "From ₦350K", views: 89, bookings: 5, image: "/vendor2.png" },
  { name: "Premium Buffet Package", category: "Catering", price: "From ₦600K", views: 201, bookings: 12, image: "/vendor3.png" },
];

const statusConfig: Record<OrderStatus, { color: string; bg: string }> = {
  Active: { color: "#4CAF50", bg: "#0a1f0a" },
  Pending: { color: "#F59E0B", bg: "#1a1200" },
  Completed: { color: "#9A9A9A", bg: "#1A1A1A" },
  Cancelled: { color: "#EF4444", bg: "#1f0a0a" },
};

const monthlyRevenue = [
  { month: "Jan", amount: 480000 },
  { month: "Feb", amount: 720000 },
  { month: "Mar", amount: 590000 },
  { month: "Apr", amount: 1050000 },
  { month: "May", amount: 890000 },
  { month: "Jun", amount: 1240000 },
];
const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.amount));

export default function VendorDashboard() {
  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">

      {/* Welcome Banner */}
      <div className="relative rounded-2xl overflow-hidden p-6 sm:p-8 border border-[#2A2A2A]"
        style={{ background: "linear-gradient(135deg, #1a1200 0%, #141414 60%, #0f0f0f 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <Image src="/vendor1.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full blur-[100px] opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-1">Vendor Workspace</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Welcome back, <span style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Flavours Catering</span>
            </h2>
            <p className="text-sm text-[#9A9A9A]">Manage your orders, listings and business earnings.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/vendor/listings/new"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#C9973A]/40 text-sm font-semibold text-[#D4A843] hover:bg-[#1a1200] transition-colors duration-200">
              <Plus size={15} /> New Listing
            </Link>
            <Link href="/vendor/ai"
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

        {/* Orders */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">Active Orders</h3>
              <p className="text-xs text-[#5A5A5A]">Manage your current service orders.</p>
            </div>
            <Link href="/vendor/orders" className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {orders.map((order) => {
              const status = statusConfig[order.status];
              return (
                <div key={order.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200 cursor-pointer">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl shrink-0"
                    style={{ background: "linear-gradient(135deg, #1a1200, #2a1e00)", border: "1px solid rgba(201,151,58,0.2)" }}>
                    <span className="text-[9px] font-bold text-[#C9973A] uppercase">{order.month}</span>
                    <span className="text-lg font-bold text-white leading-tight">{order.day}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{order.eventName}</p>
                    <p className="text-xs text-[#5A5A5A] truncate">{order.service}</p>
                  </div>
                  <p className="text-sm font-semibold text-white shrink-0 hidden sm:block">{order.value}</p>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full shrink-0"
                    style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                    <span className="text-[10px] font-semibold" style={{ color: status.color }}>{order.status}</span>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]">
                    <MoreHorizontal size={16} className="text-[#9A9A9A]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — Revenue chart + quick actions */}
        <div className="flex flex-col gap-5">
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-white">Revenue</h3>
                <p className="text-xs text-[#5A5A5A]">Last 6 months</p>
              </div>
              <TrendingUp size={15} className="text-[#4CAF50]" />
            </div>
            <div className="flex items-end gap-2 h-28">
              {monthlyRevenue.map(({ month, amount }) => (
                <div key={month} className="flex flex-col items-center gap-1 flex-1">
                  <div className="w-full rounded-t-md"
                    style={{
                      height: `${(amount / maxRevenue) * 100}%`,
                      background: amount === maxRevenue ? "linear-gradient(180deg, #E8C56A, #C9973A)" : "linear-gradient(180deg, #2A2A2A, #1A1A1A)",
                      minHeight: "8px",
                    }} />
                  <span className="text-[9px] text-[#5A5A5A]">{month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#5A5A5A]">This month</p>
                <p className="text-sm font-bold text-white">₦1,240,000</p>
              </div>
              <Link href="/vendor/earnings" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
                Full report <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: "Manage Invoices", icon: FileText, href: "/vendor/invoices" },
                { label: "Pending Orders", icon: Clock, href: "/vendor/orders?filter=pending" },
                { label: "Completed Orders", icon: CheckCircle2, href: "/vendor/orders?filter=completed" },
                { label: "Package Management", icon: Package, href: "/vendor/listings" },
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

      {/* My Listings */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">My Listings</h3>
            <p className="text-xs text-[#5A5A5A]">Your active service listings on the marketplace.</p>
          </div>
          <Link href="/vendor/listings" className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors">
            Manage listings <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {listings.map(({ name, category, price, views, bookings, image }) => (
            <div key={name} className="group rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-200">
              <div className="relative h-36 overflow-hidden">
                <Image src={image} alt={name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="300px" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-white mb-0.5">{name}</p>
                <p className="text-xs text-[#5A5A5A] mb-3">{category}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#C9973A]">{price}</p>
                  <div className="flex items-center gap-3 text-[10px] text-[#5A5A5A]">
                    <span className="flex items-center gap-1"><Eye size={10} /> {views}</span>
                    <span className="flex items-center gap-1"><CheckCircle2 size={10} /> {bookings}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}