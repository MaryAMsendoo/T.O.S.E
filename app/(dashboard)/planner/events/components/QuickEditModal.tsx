"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save } from "lucide-react";
import { toast } from "sonner";

interface Event {
  id: string;
  title: string;
  venue: string;
  date: string;
  budget: string;
  attendees: number;
  status: "Upcoming" | "In Progress" | "Completed" | "Cancelled";
}

interface QuickEditModalProps {
  event: Event;
  onClose: () => void;
  onSave: (data: Partial<Event>) => void;
}

const statuses = [
  { value: "Upcoming", label: "Upcoming" },
  { value: "In Progress", label: "In Progress" },
  { value: "Completed", label: "Completed" },
  { value: "Cancelled", label: "Cancelled" },
];

export default function QuickEditModal({ event, onClose, onSave }: QuickEditModalProps) {
  const [formData, setFormData] = useState({
    title: event.title,
    venue: event.venue,
    date: event.date,
    budget: event.budget,
    attendees: event.attendees,
    status: event.status,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-lg p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Quick Edit</h3>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Event Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Venue
              </label>
              <input
                type="text"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Date
                </label>
                <input
                  type="text"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  placeholder="MAY 25, 2026"
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Budget
                </label>
                <input
                  type="text"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Attendees
                </label>
                <input
                  type="number"
                  value={formData.attendees}
                  onChange={(e) => setFormData({ ...formData, attendees: parseInt(e.target.value) })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  {statuses.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
              >
                {isSaving ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                    Saving...
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Save size={15} /> Save Changes
                  </span>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}