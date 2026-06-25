"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FolderKanban, Users, DollarSign, BarChart3, ArrowRight,
  MoreHorizontal, Clock, CheckCircle2, BrainCircuit,
  Plus, TrendingUp, Wallet, FileText, Building2,
} from "lucide-react";

type ProjectStatus = "Active" | "Planning" | "Completed" | "On Hold";

interface Project {
  id: string;
  name: string;
  client: string;
  month: string;
  day: string;
  budget: string;
  progress: number;
  team: number;
  status: ProjectStatus;
}

const stats = [
  { label: "Active Projects", value: "9", sub: "Currently running", icon: FolderKanban, trend: "+3 this quarter", accent: "#C9973A" },
  { label: "Team Members", value: "24", sub: "Across all projects", icon: Users, trend: "4 new this month", accent: "#C9973A" },
  { label: "Total Revenue", value: "₦48.5M", sub: "This year", icon: DollarSign, trend: "↑ 42% vs last year", accent: "#4CAF50" },
  { label: "Payroll This Month", value: "₦3.2M", sub: "24 staff members", icon: Wallet, trend: "Due in 5 days", accent: "#F59E0B" },
];

const projects: Project[] = [
  { id: "1", name: "Afrobeats Music Festival 2025", client: "Lagos State Government", month: "JUL", day: "12", budget: "₦18,000,000", progress: 65, team: 12, status: "Active" },
  { id: "2", name: "Corporate Awards Night", client: "Zenith Bank", month: "JUN", day: "20", budget: "₦8,500,000", progress: 40, team: 8, status: "Active" },
  { id: "3", name: "Brand Activation Tour", client: "MTN Nigeria", month: "AUG", day: "05", budget: "₦12,000,000", progress: 20, team: 6, status: "Planning" },
  { id: "4", name: "End of Year Concert", client: "Davido Music", month: "DEC", day: "28", budget: "₦25,000,000", progress: 10, team: 15, status: "Planning" },
];

const teamMembers = [
  { name: "Emeka Obi", role: "Project Manager", avatar: "/art15.png", projects: 3, status: "Active" },
  { name: "Chioma Eze", role: "Event Coordinator", avatar: "/event6.png", projects: 2, status: "Active" },
  { name: "Tunde Bello", role: "Stage Manager", avatar: "/art9.png", projects: 4, status: "Active" },
];

const quarterlyRevenue = [
  { quarter: "Q1", amount: 8500000 },
  { quarter: "Q2", amount: 14200000 },
  { quarter: "Q3", amount: 11800000 },
  { quarter: "Q4", amount: 14000000 },
];
const maxQ = Math.max(...quarterlyRevenue.map((q) => q.amount));

const statusConfig: Record<ProjectStatus, { color: string; bg: string }> = {
  Active: { color: "#4CAF50", bg: "#0a1f0a" },
  Planning: { color: "#3B82F6", bg: "#0a0f1f" },
  Completed: { color: "#9A9A9A", bg: "#1A1A1A" },
  "On Hold": { color: "#F59E0B", bg: "#1a1200" },
};

export default function EnterpriseDashboard() {
  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">

      {/* Welcome Banner */}
      <div className="relative rounded-2xl overflow-hidden p-6 sm:p-8 border border-[#2A2A2A]"
        style={{ background: "linear-gradient(135deg, #1a1200 0%, #141414 60%, #0f0f0f 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <Image src="/art5.png" alt="" fill className="object-cover object-top" />
        </div>
        <div className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full blur-[100px] opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-1">Enterprise Workspace</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Welcome back, <span style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Major7th Entertainment</span>
            </h2>
            <p className="text-sm text-[#9A9A9A]">Oversee projects, manage your team and scale your operations.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/enterprise/projects/new"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#C9973A]/40 text-sm font-semibold text-[#D4A843] hover:bg-[#1a1200] transition-colors duration-200">
              <Plus size={15} /> New Project
            </Link>
            <Link href="/enterprise/ai"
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

        {/* Projects */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">Active Projects</h3>
              <p className="text-xs text-[#5A5A5A]">Track progress across all your projects.</p>
            </div>
            <Link href="/enterprise/projects" className="flex items-center gap-1.5 text-xs font-medium text-[#C9973A] hover:text-[#E8C56A] transition-colors">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {projects.map((project) => {
              const status = statusConfig[project.status];
              return (
                <div key={project.id}
                  className="group flex flex-col gap-3 p-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/30 transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl shrink-0"
                      style={{ background: "linear-gradient(135deg, #1a1200, #2a1e00)", border: "1px solid rgba(201,151,58,0.2)" }}>
                      <span className="text-[9px] font-bold text-[#C9973A] uppercase">{project.month}</span>
                      <span className="text-lg font-bold text-white leading-tight">{project.day}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{project.name}</p>
                      <div className="flex items-center gap-3 mt-0.5">
                        <p className="text-xs text-[#5A5A5A]">{project.client}</p>
                        <span className="flex items-center gap-1 text-xs text-[#5A5A5A]">
                          <Users size={10} /> {project.team} staff
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-white shrink-0 hidden sm:block">{project.budget}</p>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full shrink-0"
                      style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                      <span className="text-[10px] font-semibold" style={{ color: status.color }}>{project.status}</span>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]">
                      <MoreHorizontal size={16} className="text-[#9A9A9A]" />
                    </button>
                  </div>
                  {/* Progress bar */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-[#2A2A2A] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${project.progress}%`,
                          background: "linear-gradient(90deg, #E8C56A, #C9973A)",
                        }} />
                    </div>
                    <span className="text-[10px] text-[#5A5A5A] shrink-0">{project.progress}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — Revenue + Team */}
        <div className="flex flex-col gap-5">

          {/* Quarterly revenue */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-white">Revenue</h3>
                <p className="text-xs text-[#5A5A5A]">Quarterly breakdown</p>
              </div>
              <TrendingUp size={15} className="text-[#4CAF50]" />
            </div>
            <div className="flex items-end gap-3 h-28">
              {quarterlyRevenue.map(({ quarter, amount }) => (
                <div key={quarter} className="flex flex-col items-center gap-1 flex-1">
                  <div className="w-full rounded-t-md"
                    style={{
                      height: `${(amount / maxQ) * 100}%`,
                      background: amount === maxQ ? "linear-gradient(180deg, #E8C56A, #C9973A)" : "linear-gradient(180deg, #2A2A2A, #1A1A1A)",
                      minHeight: "8px",
                    }} />
                  <span className="text-[9px] text-[#5A5A5A]">{quarter}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#5A5A5A]">Total this year</p>
                <p className="text-sm font-bold text-white">₦48,500,000</p>
              </div>
              <Link href="/enterprise/analytics" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
                Analytics <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Team */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Team</h3>
              <Link href="/enterprise/team" className="text-xs text-[#C9973A] flex items-center gap-1 hover:text-[#E8C56A] transition-colors">
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {teamMembers.map(({ name, role, avatar, projects: pc }) => (
                <div key={name} className="flex items-center gap-3">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#2A2A2A] shrink-0">
                    <Image src={avatar} alt={name} fill className="object-cover" sizes="36px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{name}</p>
                    <p className="text-[10px] text-[#5A5A5A]">{role}</p>
                  </div>
                  <span className="text-[10px] text-[#9A9A9A]">{pc} projects</span>
                </div>
              ))}
            </div>
            <Link href="/enterprise/team/new"
              className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-[#2A2A2A] text-xs font-semibold text-[#9A9A9A] hover:border-[#C9973A]/40 hover:text-white transition-all duration-200">
              <Plus size={13} /> Add Team Member
            </Link>
          </div>

          {/* Quick actions */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: "Payroll Management", icon: Wallet, href: "/enterprise/payments" },
                { label: "All Contracts", icon: FileText, href: "/enterprise/contracts" },
                { label: "Vendor Directory", icon: Building2, href: "/enterprise/listings" },
                { label: "Analytics Report", icon: BarChart3, href: "/enterprise/analytics" },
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