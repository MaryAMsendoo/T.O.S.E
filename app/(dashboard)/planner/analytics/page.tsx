"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    TrendingUp,
    TrendingDown,
    Calendar,
    Users,
    Wallet,
    BarChart3,
    PieChart,
    LineChart,
    Activity,
    Download,
    Filter,
    ChevronDown,
    ArrowUpRight,
    ArrowDownRight,
    DollarSign,
    Clock,
    CheckCircle2,
    XCircle,
    Star,
    MapPin,
    Briefcase,
    Music,
    Store,
    Building2,
    Percent,
    Award,
    Zap,
    Eye,
    ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

// ─── Types ───
interface Metric {
    label: string;
    value: string;
    change: string;
    trend: "up" | "down";
    icon: React.ElementType;
    color: string;
}

interface EventType {
    name: string;
    count: number;
    percentage: number;
    color: string;
}

interface MonthlyData {
    month: string;
    events: number;
    revenue: number;
    bookings: number;
}

interface VendorPerformance {
    name: string;
    category: string;
    rating: number;
    bookings: number;
    revenue: string;
    image: string;
}

// ─── Mock Data ───
const metrics: Metric[] = [
    {
        label: "Total Events",
        value: "24",
        change: "+12%",
        trend: "up",
        icon: Calendar,
        color: "#C9973A",
    },
    {
        label: "Total Revenue",
        value: "₦18.75M",
        change: "+8%",
        trend: "up",
        icon: Wallet,
        color: "#4CAF50",
    },
    {
        label: "Active Bookings",
        value: "12",
        change: "-3%",
        trend: "down",
        icon: Users,
        color: "#3B82F6",
    },
    {
        label: "Avg. Event Budget",
        value: "₦781K",
        change: "+5%",
        trend: "up",
        icon: DollarSign,
        color: "#F59E0B",
    },
];

const eventTypes: EventType[] = [
    { name: "Wedding", count: 8, percentage: 33, color: "#C9973A" },
    { name: "Corporate", count: 6, percentage: 25, color: "#3B82F6" },
    { name: "Birthday", count: 4, percentage: 17, color: "#4CAF50" },
    { name: "Product Launch", count: 3, percentage: 13, color: "#F59E0B" },
    { name: "Concert", count: 2, percentage: 8, color: "#EF4444" },
    { name: "Other", count: 1, percentage: 4, color: "#9A9A9A" },
];

const monthlyData: MonthlyData[] = [
    { month: "Jan", events: 2, revenue: 1500000, bookings: 4 },
    { month: "Feb", events: 1, revenue: 800000, bookings: 3 },
    { month: "Mar", events: 3, revenue: 2200000, bookings: 6 },
    { month: "Apr", events: 2, revenue: 1800000, bookings: 5 },
    { month: "May", events: 4, revenue: 3200000, bookings: 8 },
    { month: "Jun", events: 3, revenue: 2800000, bookings: 7 },
    { month: "Jul", events: 5, revenue: 4200000, bookings: 10 },
    { month: "Aug", events: 2, revenue: 1500000, bookings: 4 },
    { month: "Sep", events: 1, revenue: 900000, bookings: 2 },
    { month: "Oct", events: 3, revenue: 2100000, bookings: 6 },
    { month: "Nov", events: 4, revenue: 3500000, bookings: 9 },
    { month: "Dec", events: 2, revenue: 1600000, bookings: 5 },
];

const topVendors: VendorPerformance[] = [
    {
        name: "Flavours Catering",
        category: "Catering",
        rating: 4.9,
        bookings: 8,
        revenue: "₦4.2M",
        image: "/vendor1.png",
    },
    {
        name: "LightHouse Decor",
        category: "Decoration",
        rating: 4.8,
        bookings: 6,
        revenue: "₦2.8M",
        image: "/event20.png",
    },
    {
        name: "SoundWave AV",
        category: "Audio/Visual",
        rating: 4.7,
        bookings: 5,
        revenue: "₦2.1M",
        image: "/event19.png",
    },
    {
        name: "DJ Krizbeatz",
        category: "Entertainment",
        rating: 4.9,
        bookings: 4,
        revenue: "₦1.8M",
        image: "/art9.png",
    },
    {
        name: "SnapPro Studios",
        category: "Photography",
        rating: 4.6,
        bookings: 3,
        revenue: "₦1.2M",
        image: "/event6.png",
    },
];

const recentInsights = [
    {
        title: "Wedding Events Leading",
        description: "Weddings account for 33% of all events planned this year.",
        icon: Award,
        color: "#C9973A",
    },
    {
        title: "July Was Your Best Month",
        description: "You planned 5 events in July with total revenue of ₦4.2M.",
        icon: TrendingUp,
        color: "#4CAF50",
    },
    {
        title: "Top Performing Vendor",
        description: "Flavours Catering has the highest booking rate at 8 events.",
        icon: Star,
        color: "#F59E0B",
    },
    {
        title: "Budget Efficiency",
        description: "You're spending 66% of budget on average, leaving room for growth.",
        icon: Percent,
        color: "#3B82F6",
    },
];

// ─── Helper Functions ───
const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `₦${(amount / 1000).toFixed(0)}K`;
    return `₦${amount}`;
};

const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));
const maxEvents = Math.max(...monthlyData.map(d => d.events));

export default function AnalyticsPage() {
    const [isMounted, setIsMounted] = useState(false);
    const [selectedPeriod, setSelectedPeriod] = useState("year");
    const [hoveredBar, setHoveredBar] = useState<number | null>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // ─── Stats ───
    const totalEvents = monthlyData.reduce((sum, d) => sum + d.events, 0);
    const totalRevenue = monthlyData.reduce((sum, d) => sum + d.revenue, 0);
    const totalBookings = monthlyData.reduce((sum, d) => sum + d.bookings, 0);
    const avgBudget = totalRevenue / totalEvents;

    if (!isMounted) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-2 border-[#C9973A]/30 border-t-[#C9973A] rounded-full animate-spin" />
                    <p className="text-sm text-[#5A5A5A]">Loading analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 max-w-[1400px]">

            {/* ─── Header ─── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                        Analytics
                    </h1>
                    <p className="text-sm text-[#9A9A9A]">Track your business performance and insights.</p>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={selectedPeriod}
                        onChange={(e) => setSelectedPeriod(e.target.value)}
                        className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                    >
                        <option value="month">This Month</option>
                        <option value="quarter">This Quarter</option>
                        <option value="year">This Year</option>
                        <option value="all">All Time</option>
                    </select>
                    <button
                        onClick={() => toast.success("Report downloaded")}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2A2A2A] text-xs font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
                    >
                        <Download size={14} /> Export
                    </button>
                </div>
            </div>

            {/* ─── Metrics ─── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {metrics.map((metric) => {
                    const Icon = metric.icon;
                    return (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                    style={{ background: `${metric.color}15`, border: `1px solid ${metric.color}30` }}>
                                    <Icon size={18} style={{ color: metric.color }} />
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-medium ${metric.trend === "up" ? "text-[#4CAF50]" : "text-[#EF4444]"
                                    }`}>
                                    {metric.trend === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                    {metric.change}
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                                {metric.value}
                            </p>
                            <p className="text-xs text-[#5A5A5A]">{metric.label}</p>
                        </motion.div>
                    );
                })}
            </div>

            {/* ─── Charts Grid ─── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* ─── Revenue Chart ─── */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-base font-semibold text-white">Revenue Overview</h3>
                            <p className="text-xs text-[#5A5A5A]">Monthly revenue from all events</p>
                        </div>

                    </div>

                    {/* Bar Chart */}
                    <div className="h-[200px] flex items-end gap-1.5">
                        {monthlyData.slice(0, 6).map((data, index) => {
                            const revenueHeight = (data.revenue / maxRevenue) * 100;
                            const bookingHeight = (data.bookings / 12) * 100;
                            return (
                                <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex items-end gap-1 h-[160px]">
                                        <div
                                            className="flex-1 rounded-t-sm transition-all duration-300 cursor-pointer hover:opacity-80"
                                            style={{
                                                height: `${revenueHeight}%`,
                                                minHeight: "4px",
                                                background: hoveredBar === index ? "linear-gradient(180deg, #E8C56A, #C9973A)" : "#C9973A",
                                                opacity: hoveredBar === null || hoveredBar === index ? 1 : 0.4,
                                            }}
                                            onMouseEnter={() => setHoveredBar(index)}
                                            onMouseLeave={() => setHoveredBar(null)}
                                        />
                                        <div
                                            className="flex-1 rounded-t-sm transition-all duration-300 cursor-pointer hover:opacity-80"
                                            style={{
                                                height: `${bookingHeight}%`,
                                                minHeight: "4px",
                                                background: hoveredBar === index ? "linear-gradient(180deg, #60A5FA, #3B82F6)" : "#3B82F6",
                                                opacity: hoveredBar === null || hoveredBar === index ? 1 : 0.4,
                                            }}
                                            onMouseEnter={() => setHoveredBar(index)}
                                            onMouseLeave={() => setHoveredBar(null)}
                                        />
                                    </div>
                                    <span className="text-[10px] text-[#5A5A5A]">{data.month}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-xs">
                        <div>
                            <p className="text-[#5A5A5A]">Total Revenue</p>
                            <p className="text-sm font-bold text-white">{formatCurrency(totalRevenue)}</p>
                        </div>
                        <div>
                            <p className="text-[#5A5A5A]">Total Bookings</p>
                            <p className="text-sm font-bold text-white">{totalBookings}</p>
                        </div>
                        <div>
                            <p className="text-[#5A5A5A]">Avg. Event Budget</p>
                            <p className="text-sm font-bold text-white">{formatCurrency(avgBudget)}</p>
                        </div>
                    </div>
                </div>

                {/* ─── Event Type Distribution ─── */}
                <div className="p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
                    <h3 className="text-base font-semibold text-white mb-4">Event Types</h3>
                    <div className="space-y-3">
                        {eventTypes.map((type) => (
                            <div key={type.name}>
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-[#9A9A9A]">{type.name}</span>
                                    <span className="text-white font-medium">{type.count}</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-[#2A2A2A] overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{
                                            width: `${type.percentage}%`,
                                            background: type.color,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#2A2A2A]">
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-[#5A5A5A]">Total Events</span>
                            <span className="text-white font-semibold">{totalEvents}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── Top Vendors ─── */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-base font-semibold text-white">Top Performing Vendors</h3>
                        <p className="text-xs text-[#5A5A5A]">Based on bookings and revenue</p>
                    </div>
                    <Link href="/planner/vendors" className="text-xs text-[#C9973A] hover:text-[#E8C56A] transition-colors flex items-center gap-1">
                        View All <ArrowRight size={12} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {topVendors.map((vendor) => (
                        <div
                            key={vendor.name}
                            className="p-4 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200"
                        >
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#2A2A2A] mx-auto mb-3">
                                <Image src={vendor.image} alt={vendor.name} width={48} height={48} className="object-cover" />
                            </div>
                            <p className="text-sm font-semibold text-white text-center truncate">{vendor.name}</p>
                            <p className="text-xs text-[#5A5A5A] text-center">{vendor.category}</p>
                            <div className="flex items-center justify-center gap-1 mt-2">
                                <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                                <span className="text-xs text-white">{vendor.rating}</span>
                            </div>
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#2A2A2A] text-xs">
                                <span className="text-[#5A5A5A]">{vendor.bookings} bookings</span>
                                <span className="text-[#C9973A] font-semibold">{vendor.revenue}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ─── Insights ─── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentInsights.map((insight) => {
                    const Icon = insight.icon;
                    return (
                        <motion.div
                            key={insight.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="p-4 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                                    style={{ background: `${insight.color}15`, border: `1px solid ${insight.color}30` }}>
                                    <Icon size={14} style={{ color: insight.color }} />
                                </div>
                                <p className="text-sm font-semibold text-white">{insight.title}</p>
                            </div>
                            <p className="text-xs text-[#9A9A9A] leading-relaxed">{insight.description}</p>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}