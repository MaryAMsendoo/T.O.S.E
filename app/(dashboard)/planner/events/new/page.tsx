"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Wallet,
  Clock,
  Plus,
  X,
  Upload,
  Check,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

// ─── Types ───
interface EventFormData {
  title: string;
  venue: string;
  venueAddress: string;
  date: string;
  time: string;
  budget: string;
  attendees: string;
  description: string;
  status: "Planning" | "Confirmed" | "In Progress" | "Completed" | "Cancelled";
  category: string;
  image: File | null;
}

const categories = [
  "Wedding",
  "Corporate",
  "Birthday",
  "Concert",
  "Conference",
  "Private Party",
  "Product Launch",
  "Festival",
  "Other",
];

const statuses = [
  { value: "Planning", label: "Planning", color: "#3B82F6" },
  { value: "Confirmed", label: "Confirmed", color: "#4CAF50" },
  { value: "In Progress", label: "In Progress", color: "#F59E0B" },
  { value: "Completed", label: "Completed", color: "#9A9A9A" },
  { value: "Cancelled", label: "Cancelled", color: "#EF4444" },
];

export default function CreateEventPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState<EventFormData>({
    title: "",
    venue: "",
    venueAddress: "",
    date: "",
    time: "",
    budget: "",
    attendees: "",
    description: "",
    status: "Planning",
    category: "",
    image: null,
  });

  // ─── Handlers ───
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: null }));
    setImagePreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // ─── Validation ───
    if (!formData.title) {
      toast.error("Please enter an event title");
      return;
    }
    if (!formData.venue) {
      toast.error("Please enter a venue name");
      return;
    }
    if (!formData.date) {
      toast.error("Please select a date");
      return;
    }
    if (!formData.budget) {
      toast.error("Please enter a budget");
      return;
    }

    setIsLoading(true);

    // ─── Simulate API call ───
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      toast.success("Event created successfully! 🎉", {
        description: `${formData.title} has been added to your events.`,
      });
      
      router.push("/planner/events");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      
      {/* ─── Header ─── */}
      <div className="flex items-center gap-4">
        <Link
          href="/planner/events"
          className="p-2 rounded-xl border border-[#2A2A2A] text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            Create New Event
          </h1>
          <p className="text-sm text-[#9A9A9A]">Fill in the details to create a new event.</p>
        </div>
      </div>

      {/* ─── Form ─── */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* ─── Main Form ─── */}
          <div className="lg:col-span-2 space-y-5">
            {/* Event Title */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Event Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Wedding — Kemi & Tunde"
                className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                required
              />
            </div>

            {/* Venue */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Venue Name *
                </label>
                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleInputChange}
                  placeholder="e.g., Lagos Oriental Hotel"
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Venue Address
                </label>
                <input
                  type="text"
                  name="venueAddress"
                  value={formData.venueAddress}
                  onChange={handleInputChange}
                  placeholder="e.g., Victoria Island, Lagos"
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Event Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Event Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
            </div>

            {/* Budget & Attendees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Budget *
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A5A]">₦</span>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Expected Attendees
                </label>
                <input
                  type="number"
                  name="attendees"
                  value={formData.attendees}
                  onChange={handleInputChange}
                  placeholder="e.g., 150"
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
            </div>

            {/* Category & Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  {statuses.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                placeholder="Describe your event..."
                className="w-full px-4 py-3 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200 resize-none"
              />
            </div>
          </div>

          {/* ─── Sidebar ─── */}
          <div className="space-y-5">
            {/* Image Upload */}
            <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
              <label className="block text-sm font-medium text-[#9A9A9A] mb-3">
                Event Image
              </label>
              {imagePreview ? (
                <div className="relative rounded-xl overflow-hidden">
                  <Image
                    src={imagePreview}
                    alt="Event preview"
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-[#0A0A0A]/80 text-white hover:bg-red-500/80 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-48 rounded-xl border-2 border-dashed border-[#2A2A2A] hover:border-[#C9973A]/40 transition-all duration-200 cursor-pointer bg-[#0A0A0A]">
                  <Upload size={32} className="text-[#5A5A5A] mb-2" />
                  <p className="text-sm text-[#5A5A5A]">Click to upload image</p>
                  <p className="text-xs text-[#3A3A3A]">PNG, JPG up to 5MB</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Quick Tips */}
            <div className="p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
              <h3 className="text-sm font-semibold text-white mb-3">Quick Tips</h3>
              <div className="space-y-2 text-xs text-[#5A5A5A]">
                <div className="flex items-start gap-2">
                  <Check size={12} className="text-[#C9973A] mt-0.5 shrink-0" />
                  <span>Add a clear event title</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check size={12} className="text-[#C9973A] mt-0.5 shrink-0" />
                  <span>Set a realistic budget</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check size={12} className="text-[#C9973A] mt-0.5 shrink-0" />
                  <span>Upload a cover image</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check size={12} className="text-[#C9973A] mt-0.5 shrink-0" />
                  <span>Add venue details</span>
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex flex-col gap-3">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                }}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                    Creating Event...
                  </div>
                ) : (
                  "Create Event"
                )}
              </button>
              <Link
                href="/planner/events"
                className="w-full py-3 text-center text-sm font-medium text-[#9A9A9A] border border-[#2A2A2A] rounded-xl hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
              >
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}