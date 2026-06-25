"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Wallet,
  Clock,
  Edit,
  Trash2,
  CheckCircle2,
  AlertCircle,
  XCircle,
  MoreHorizontal,
  ArrowRight,
  Download,
  Share2,
  Mail,
  Phone,
  Link as LinkIcon,
} from "lucide-react";
import { toast } from "sonner";

// ─── Types ───
interface Event {
  id: string;
  title: string;
  venue: string;
  venueAddress: string;
  date: string;
  time: string;
  budget: string;
  spent: string;
  attendees: number;
  description: string;
  status: "Planning" | "Confirmed" | "In Progress" | "Completed" | "Cancelled";
  category: string;
  image: string;
  createdAt: string;
}

// ─── Mock Data ───
const mockEvent: Event = {
  id: "1",
  title: "Wedding — Kemi & Tunde",
  venue: "Lagos Oriental Hotel",
  venueAddress: "Victoria Island, Lagos",
  date: "2026-05-25",
  time: "16:00",
  budget: "₦4,500,000",
  spent: "₦3,200,000",
  attendees: 250,
  description: "A beautiful wedding celebration for Kemi and Tunde. Includes reception dinner, entertainment, and full decor.",
  status: "In Progress",
  category: "Wedding",
  image: "/event1.png",
  createdAt: "2026-01-15T10:30:00Z",
};

const statusConfig: Record<Event["status"], { color: string; bg: string; icon: React.ElementType; label: string }> = {
  "Planning": { color: "#3B82F6", bg: "#0a0f1f", icon: Clock, label: "Planning" },
  "Confirmed": { color: "#4CAF50", bg: "#0a1f0a", icon: CheckCircle2, label: "Confirmed" },
  "In Progress": { color: "#F59E0B", bg: "#1a1200", icon: Clock, label: "In Progress" },
  "Completed": { color: "#9A9A9A", bg: "#1A1A1A", icon: CheckCircle2, label: "Completed" },
  "Cancelled": { color: "#EF4444", bg: "#1f0a0a", icon: XCircle, label: "Cancelled" },
};

export default function EventDetailPage() {
  const router = useRouter();
  const params = useParams();
  const eventId = params.id as string;
  
  const [isLoading, setIsLoading] = useState(true);
  const [event, setEvent] = useState<Event | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // ─── Fetch Event ───
  useEffect(() => {
    const fetchEvent = async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setEvent(mockEvent);
      setIsLoading(false);
    };
    fetchEvent();
  }, [eventId]);

  // ─── Handlers ───
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Event deleted successfully");
      router.push("/planner/events");
    } catch {
      toast.error("Failed to delete event");
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-[#C9973A]/30 border-t-[#C9973A] rounded-full animate-spin" />
          <p className="text-sm text-[#5A5A5A]">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <AlertCircle size={48} className="text-[#2A2A2A] mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">Event not found</h3>
        <p className="text-sm text-[#5A5A5A] mb-4">The event you're looking for doesn't exist.</p>
        <Link
          href="/planner/events"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A]"
          style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
        >
          <ArrowLeft size={16} /> Back to Events
        </Link>
      </div>
    );
  }

  const status = statusConfig[event.status];
  const StatusIcon = status.icon;

  return (
    <div className="flex flex-col gap-6 max-w-[1200px] mx-auto">
      
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/planner/events"
            className="p-2 rounded-xl border border-[#2A2A2A] text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
              {event.title}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-[#5A5A5A]">{event.category}</span>
              <span className="text-[#2A2A2A]">·</span>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full"
                style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                <StatusIcon size={10} style={{ color: status.color }} />
                <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                  {status.label}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/planner/events/${event.id}/edit`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
          >
            <Edit size={15} /> Edit
          </Link>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#EF4444] hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 transition-all duration-200"
          >
            <Trash2 size={15} /> Delete
          </button>
          <button
            onClick={handleCopyLink}
            className="p-2.5 rounded-xl border border-[#2A2A2A] text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
          >
            <LinkIcon size={18} />
          </button>
        </div>
      </div>

      {/* ─── Main Content ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ─── Left Column ─── */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Image */}
          <div className="relative h-[300px] rounded-2xl overflow-hidden border border-[#2A2A2A]">
            <Image
              src={event.image}
              alt={event.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#141414]/90 border border-[#C9973A]/30 backdrop-blur-sm">
                <Calendar size={12} className="text-[#C9973A]" />
                <span className="text-xs text-white">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
              {event.time && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#141414]/90 border border-[#C9973A]/30 backdrop-blur-sm">
                  <Clock size={12} className="text-[#C9973A]" />
                  <span className="text-xs text-white">{event.time}</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-3">Description</h3>
            <p className="text-sm text-[#9A9A9A] leading-relaxed">{event.description}</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Manage Vendors", icon: Users, href: `/planner/events/${event.id}/vendors`, color: "#C9973A" },
              { label: "View Tasks", icon: CheckCircle2, href: `/planner/events/${event.id}/tasks`, color: "#3B82F6" },
              { label: "Payments", icon: Wallet, href: `/planner/events/${event.id}/payments`, color: "#4CAF50" },
              { label: "Share", icon: Share2, href: "#", color: "#9A9A9A" },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-all duration-200 group"
              >
                <action.icon size={16} style={{ color: action.color }} />
                <span className="text-xs font-medium text-[#9A9A9A] group-hover:text-white transition-colors">
                  {action.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* ─── Right Column ─── */}
        <div className="space-y-5">
          
          {/* Details */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-4">Event Details</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C9973A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">{event.venue}</p>
                  <p className="text-xs text-[#5A5A5A]">{event.venueAddress || "Address not provided"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users size={16} className="text-[#C9973A] shrink-0" />
                <div>
                  <p className="text-sm text-white">{event.attendees} attendees</p>
                  <p className="text-xs text-[#5A5A5A]">Expected guests</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Wallet size={16} className="text-[#C9973A] shrink-0" />
                <div>
                  <p className="text-sm text-white">{event.budget}</p>
                  <p className="text-xs text-[#5A5A5A]">Total budget</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-[#C9973A] shrink-0" />
                <div>
                  <p className="text-sm text-white">{new Date(event.createdAt).toLocaleDateString()}</p>
                  <p className="text-xs text-[#5A5A5A]">Created on</p>
                </div>
              </div>
            </div>
          </div>

          {/* Budget Progress */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-3">Budget Progress</h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[#9A9A9A]">Spent</span>
              <span className="text-sm font-semibold text-white">{event.spent} / {event.budget}</span>
            </div>
            <div className="w-full h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(parseInt(event.spent.replace(/[₦,]/g, '')) / parseInt(event.budget.replace(/[₦,]/g, ''))) * 100}%`,
                  background: "linear-gradient(90deg, #E8C56A, #C9973A)",
                }}
              />
            </div>
            <p className="text-xs text-[#5A5A5A] mt-2">
              {Math.round((parseInt(event.spent.replace(/[₦,]/g, '')) / parseInt(event.budget.replace(/[₦,]/g, ''))) * 100)}% of budget used
            </p>
          </div>

          {/* Contact */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <h3 className="text-sm font-semibold text-white mb-3">Quick Contact</h3>
            <div className="flex flex-col gap-2">
              <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200">
                <Mail size={15} /> Email Team
              </button>
              <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200">
                <Phone size={15} /> Call Venue
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Delete Modal ─── */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md mx-4 p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <Trash2 size={20} className="text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-white">Delete Event</h3>
            </div>
            <p className="text-sm text-[#9A9A9A] mb-6">
              Are you sure you want to delete <span className="text-white font-medium">{event.title}</span>? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Deleting...
                  </div>
                ) : (
                  "Delete Event"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}