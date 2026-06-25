"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  X,
  Calendar,
  MapPin,
  Users,
  Wallet,
  Clock,
  Edit,
  Trash2,
  Plus,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Mail,
  Phone,
} from "lucide-react";

interface Event {
  id: string;
  title: string;
  venue: string;
  venueAddress?: string;
  date: string;
  time?: string;
  budget: string;
  spent: string;
  attendees: number;
  status: "Upcoming" | "In Progress" | "Completed" | "Cancelled";
  image: string;
  description?: string;
  category?: string;
}

interface EventDetailModalProps {
  event: Event;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onAddVendor: () => void;
}

const statusConfig = {
  "Upcoming": { color: "#3B82F6", bg: "#0a0f1f", icon: Calendar, label: "Upcoming" },
  "In Progress": { color: "#F59E0B", bg: "#1a1200", icon: Clock, label: "In Progress" },
  "Completed": { color: "#4CAF50", bg: "#0a1f0a", icon: CheckCircle2, label: "Completed" },
  "Cancelled": { color: "#EF4444", bg: "#1f0a0a", icon: XCircle, label: "Cancelled" },
};

export default function EventDetailModal({ event, onClose, onEdit, onDelete, onAddVendor }: EventDetailModalProps) {
  const status = statusConfig[event.status];
  const StatusIcon = status.icon;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#141414] border border-[#2A2A2A]"
        >
          {/* ─── Header ─── */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-[#2A2A2A] bg-[#141414] rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                <StatusIcon size={10} style={{ color: status.color }} />
                <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                  {status.label}
                </span>
              </div>
              {event.category && (
                <span className="text-xs text-[#5A5A5A]">{event.category}</span>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          {/* ─── Content ─── */}
          <div className="p-6 space-y-5">
            {/* Image */}
            <div className="relative h-[200px] rounded-xl overflow-hidden border border-[#2A2A2A]">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
              {event.title}
            </h2>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C9973A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">{event.venue}</p>
                  <p className="text-xs text-[#5A5A5A]">{event.venueAddress || "Address not provided"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={16} className="text-[#C9973A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">{event.date}</p>
                  <p className="text-xs text-[#5A5A5A]">{event.time || "Time not set"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users size={16} className="text-[#C9973A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">{event.attendees} attendees</p>
                  <p className="text-xs text-[#5A5A5A]">Expected guests</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Wallet size={16} className="text-[#C9973A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">{event.budget}</p>
                  <p className="text-xs text-[#5A5A5A]">Total budget</p>
                </div>
              </div>
            </div>

            {/* Description */}
            {event.description && (
              <div className="p-4 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-sm text-[#9A9A9A] leading-relaxed">{event.description}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#2A2A2A]">
              <button
                onClick={onEdit}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
              >
                <Edit size={15} /> Edit
              </button>
              <button
                onClick={onAddVendor}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A]"
                style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
              >
                <Plus size={15} /> Add Vendor
              </button>
              <button
                onClick={onDelete}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#EF4444] hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 transition-all duration-200 ml-auto"
              >
                <Trash2 size={15} /> Delete
              </button>
            </div>

            {/* Quick Contact */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200">
                <Mail size={15} /> Email Team
              </button>
              <button className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200">
                <Phone size={15} /> Call Venue
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}