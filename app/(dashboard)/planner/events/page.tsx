"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Search,
  Plus,
  MoreHorizontal,
  LayoutGrid,
  List,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Edit,
  Trash2,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";
import EventDetailModal from "./components/EventDetailModal";
import QuickEditModal from "./components/QuickEditModal";
import EventDeleteModal from "./components/EventDeleteModal";
import AddVendorModal from "./components/AddVendorModal";

// ─── Types ───
type EventStatus = "Upcoming" | "In Progress" | "Completed" | "Cancelled";

type FilterStatus = EventStatus | "All";

interface Event {
  id: string;
  title: string;
  venue: string;
  date: string;
  month: string;
  day: string;
  year: string;
  budget: string;
  spent: string;
  attendees: number;
  status: EventStatus;
  image: string;
  description?: string;
  venueAddress?: string;
  time?: string;
  category?: string;
}

// ─── Mock Data ───
const mockEvents: Event[] = [
  {
    id: "1",
    title: "Wedding — Kemi & Tunde",
    venue: "Lagos Oriental Hotel",
    date: "MAY 25, 2026",
    month: "MAY",
    day: "25",
    year: "2026",
    budget: "₦4,500,000",
    spent: "₦3,200,000",
    attendees: 250,
    status: "In Progress",
    image: "/event1.png",
    description: "A beautiful wedding celebration for Kemi and Tunde.",
    venueAddress: "Victoria Island, Lagos",
    time: "4:00 PM",
    category: "Wedding",
  },
  {
    id: "2",
    title: "Corporate Gala Dinner",
    venue: "Eko Hotels & Suites",
    date: "JUN 08, 2026",
    month: "JUN",
    day: "08",
    year: "2026",
    budget: "₦6,200,000",
    spent: "₦2,800,000",
    attendees: 180,
    status: "Upcoming",
    image: "/event3.png",
    description: "Annual corporate gala dinner.",
    venueAddress: "Victoria Island, Lagos",
    time: "7:00 PM",
    category: "Corporate",
  },
  {
    id: "3",
    title: "Birthday Celebration",
    venue: "The Dome, Lekki",
    date: "JUN 21, 2026",
    month: "JUN",
    day: "21",
    year: "2026",
    budget: "₦2,800,000",
    spent: "₦950,000",
    attendees: 80,
    status: "Upcoming",
    image: "/event5.png",
    description: "Surprise birthday party.",
    venueAddress: "Lekki, Lagos",
    time: "6:00 PM",
    category: "Birthday",
  },
  {
    id: "4",
    title: "Product Launch Event",
    venue: "Landmark Centre",
    date: "JUL 05, 2026",
    month: "JUL",
    day: "05",
    year: "2026",
    budget: "₦5,250,000",
    spent: "₦5,250,000",
    attendees: 300,
    status: "Completed",
    image: "/event2.png",
    description: "Launch of new product line.",
    venueAddress: "Victoria Island, Lagos",
    time: "10:00 AM",
    category: "Product Launch",
  },
];

const statusConfig: Record<EventStatus, { color: string; bg: string; icon: React.ElementType }> = {
  "Upcoming": { color: "#3B82F6", bg: "#0a0f1f", icon: Calendar },
  "In Progress": { color: "#F59E0B", bg: "#1a1200", icon: Clock },
  "Completed": { color: "#4CAF50", bg: "#0a1f0a", icon: CheckCircle2 },
  "Cancelled": { color: "#EF4444", bg: "#1f0a0a", icon: XCircle },
};

const statusOptions: FilterStatus[] = ["All", "Upcoming", "In Progress", "Completed", "Cancelled"];

// Helper to check if event is locked (completed or cancelled)
const isEventLocked = (status: EventStatus): boolean => {
  return status === "Completed" || status === "Cancelled";
};

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<FilterStatus>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  // Modal states
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showQuickEditModal, setShowQuickEditModal] = useState(false);
  const [showAddVendorModal, setShowAddVendorModal] = useState(false);

  // ─── Handlers ───
  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event);
    setShowDetailModal(true);
  };

  const handleQuickEdit = (event: Event) => {
    // Don't allow editing if event is locked
    if (isEventLocked(event.status)) {
      toast.error("Cannot edit a completed or cancelled event");
      return;
    }
    setSelectedEvent(event);
    setShowQuickEditModal(true);
  };

  const handleDelete = (event: Event) => {
    setSelectedEvent(event);
    setShowDeleteModal(true);
  };

  const handleAddVendor = (event: Event) => {
    // Don't allow adding vendors if event is locked
    if (isEventLocked(event.status)) {
      toast.error("Cannot add vendors to a completed or cancelled event");
      return;
    }
    setSelectedEvent(event);
    setShowAddVendorModal(true);
  };

  const handleDeleteConfirm = () => {
    toast.success(`Event "${selectedEvent?.title}" deleted successfully`);
    setShowDeleteModal(false);
    setSelectedEvent(null);
  };

  const handleQuickEditSave = (data: Partial<Event>) => {
    toast.success("Event updated successfully");
    setShowQuickEditModal(false);
    setSelectedEvent(null);
  };

  const handleAddVendorSave = (vendorData: any) => {
    toast.success("Vendor added to event successfully");
    setShowAddVendorModal(false);
    setSelectedEvent(null);
  };

  // ─── Filtering ───
  const filteredEvents = mockEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || event.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">
      
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            Events
          </h1>
          <p className="text-sm text-[#9A9A9A]">Manage all your events from one place.</p>
        </div>
        <Link
          href="/planner/events/new"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] shrink-0"
          style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
        >
          <Plus size={16} /> Create New Event
        </Link>
      </div>

      {/* ─── Stats ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Events", value: mockEvents.length, icon: CalendarDays, color: "#C9973A" },
          { label: "In Progress", value: mockEvents.filter(e => e.status === "In Progress").length, icon: Clock, color: "#F59E0B" },
          { label: "Upcoming", value: mockEvents.filter(e => e.status === "Upcoming").length, icon: Calendar, color: "#3B82F6" },
          { label: "Completed", value: mockEvents.filter(e => e.status === "Completed").length, icon: CheckCircle2, color: "#4CAF50" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 p-4 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
              <Icon size={18} style={{ color }} />
            </div>
            <div>
              <p className="text-xl font-bold text-white">{value}</p>
              <p className="text-xs text-[#5A5A5A]">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ─── Filters ─── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] focus-within:border-[#C9973A]/50 transition-colors duration-200">
          <Search size={16} className="text-[#5A5A5A] shrink-0" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {statusOptions.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                selectedStatus === status
                  ? "bg-[#C9973A] text-[#0A0A0A]"
                  : "bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#141414] border border-[#2A2A2A] shrink-0">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-all duration-200 ${
              viewMode === "grid"
                ? "bg-[#C9973A] text-[#0A0A0A]"
                : "text-[#5A5A5A] hover:text-white"
            }`}
          >
            <LayoutGrid size={16} />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-all duration-200 ${
              viewMode === "list"
                ? "bg-[#C9973A] text-[#0A0A0A]"
                : "text-[#5A5A5A] hover:text-white"
            }`}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {/* ─── Events Grid/List ─── */}
      {filteredEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <CalendarDays size={48} className="text-[#2A2A2A] mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No events found</h3>
          <p className="text-sm text-[#5A5A5A] max-w-sm">
            {searchQuery ? "Try adjusting your search or filters." : "Create your first event to get started."}
          </p>
        </div>
      ) : viewMode === "grid" ? (
        // ─── Grid View ───
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEvents.map((event) => {
            const status = statusConfig[event.status];
            const StatusIcon = status.icon;
            const locked = isEventLocked(event.status);
            
            return (
              <div
                key={event.id}
                className={`group rounded-2xl overflow-hidden border bg-[#141414] transition-all duration-200 ${
                  locked 
                    ? "border-[#2A2A2A] opacity-75" 
                    : "border-[#2A2A2A] hover:border-[#C9973A]/40"
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
                  
                  {/* Status badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                    style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                    <StatusIcon size={10} style={{ color: status.color }} />
                    <span className="text-[9px] font-semibold" style={{ color: status.color }}>
                      {event.status}
                    </span>
                  </div>

                  {/* Lock badge for completed/cancelled */}
                  {locked && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1A1A1A]/80 border border-[#2A2A2A]">
                      <span className="text-[9px] text-[#5A5A5A]">🔒 Locked</span>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 flex flex-col items-center justify-center w-12 h-12 rounded-xl"
                    style={{ background: "rgba(20,20,20,0.85)", border: "1px solid rgba(201,151,58,0.2)" }}>
                    <span className="text-[9px] font-bold text-[#C9973A] uppercase">{event.month}</span>
                    <span className="text-lg font-bold text-white leading-tight">{event.day}</span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-white line-clamp-1 flex-1 mr-2">
                      {event.title}
                    </h3>
                    <button
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal size={14} className="text-[#9A9A9A]" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-[#5A5A5A] mb-3">
                    <MapPin size={12} />
                    <span className="truncate">{event.venue}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white font-semibold">{event.budget}</span>
                    <span className="text-[#5A5A5A]">{event.attendees} guests</span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#2A2A2A] flex items-center justify-between">
                    <span className="text-[10px] text-[#5A5A5A]">{event.date}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAddVendor(event)}
                        disabled={locked}
                        className={`text-[10px] transition-colors ${
                          locked 
                            ? "text-[#5A5A5A] cursor-not-allowed" 
                            : "text-[#C9973A] hover:text-[#E8C56A]"
                        }`}
                      >
                        + Vendor
                      </button>
                      <button
                        onClick={() => handleViewDetails(event)}
                        className="text-[10px] text-[#C9973A] hover:text-[#E8C56A] transition-colors"
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // ─── List View ───
        <div className="rounded-2xl bg-[#141414] border border-[#2A2A2A] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2A2A2A]">
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Event</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden sm:table-cell">Venue</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden md:table-cell">Date</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden lg:table-cell">Budget</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Status</th>
                  <th className="text-right text-xs font-medium text-[#5A5A5A] px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event) => {
                  const status = statusConfig[event.status];
                  const StatusIcon = status.icon;
                  const locked = isEventLocked(event.status);
                  
                  return (
                    <tr key={event.id} className={`border-b border-[#2A2A2A] hover:bg-[#1A1A1A] transition-colors ${locked ? "opacity-75" : ""}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#2A2A2A] shrink-0">
                            <Image src={event.image} alt={event.title} fill className="object-cover" sizes="40px" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white truncate max-w-[150px]">{event.title}</p>
                            <p className="text-[10px] text-[#5A5A5A] sm:hidden">{event.venue}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden sm:table-cell">{event.venue}</td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden md:table-cell">{event.date}</td>
                      <td className="px-4 py-3 text-sm text-white font-semibold hidden lg:table-cell">{event.budget}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full w-fit"
                          style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                          <StatusIcon size={10} style={{ color: status.color }} />
                          <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                            {event.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleViewDetails(event)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="Quick View"
                          >
                            <Eye size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                          </button>
                          <button
                            onClick={() => handleQuickEdit(event)}
                            disabled={locked}
                            className={`p-1.5 rounded-lg transition-colors ${
                              locked 
                                ? "cursor-not-allowed opacity-50" 
                                : "hover:bg-[#2A2A2A]"
                            }`}
                            title={locked ? "Cannot edit completed/cancelled event" : "Quick Edit"}
                          >
                            <Edit size={14} className={locked ? "text-[#5A5A5A]" : "text-[#9A9A9A] hover:text-[#C9973A]"} />
                          </button>
                          <button
                            onClick={() => handleDelete(event)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={14} className="text-[#9A9A9A] hover:text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── Footer ─── */}
      <div className="flex items-center justify-between text-xs text-[#5A5A5A]">
        <span>Showing {filteredEvents.length} of {mockEvents.length} events</span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-colors disabled:opacity-50">
            Previous
          </button>
          <button className="px-3 py-1 rounded-lg bg-[#C9973A] text-[#0A0A0A] font-semibold">1</button>
          <button className="px-3 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-colors">
            2
          </button>
          <button className="px-3 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-colors">
            3
          </button>
          <button className="px-3 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-colors">
            Next
          </button>
        </div>
      </div>

      {/* ─── MODALS ─── */}

      {/* Event Detail Modal */}
      {showDetailModal && selectedEvent && (
        <EventDetailModal
          event={selectedEvent}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedEvent(null);
          }}
          onEdit={() => {
            if (isEventLocked(selectedEvent.status)) {
              toast.error("Cannot edit a completed or cancelled event");
              return;
            }
            setShowDetailModal(false);
            handleQuickEdit(selectedEvent);
          }}
          onDelete={() => {
            setShowDetailModal(false);
            handleDelete(selectedEvent);
          }}
          onAddVendor={() => {
            if (isEventLocked(selectedEvent.status)) {
              toast.error("Cannot add vendors to a completed or cancelled event");
              return;
            }
            setShowDetailModal(false);
            handleAddVendor(selectedEvent);
          }}
        />
      )}

      {/* Quick Edit Modal */}
      {showQuickEditModal && selectedEvent && (
        <QuickEditModal
          event={selectedEvent}
          onClose={() => {
            setShowQuickEditModal(false);
            setSelectedEvent(null);
          }}
          onSave={handleQuickEditSave}
        />
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedEvent && (
        <EventDeleteModal
          event={selectedEvent}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedEvent(null);
          }}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {/* Add Vendor Modal */}
      {showAddVendorModal && selectedEvent && (
        <AddVendorModal
          event={selectedEvent}
          onClose={() => {
            setShowAddVendorModal(false);
            setSelectedEvent(null);
          }}
          onSave={handleAddVendorSave}
        />
      )}
    </div>
  );
}