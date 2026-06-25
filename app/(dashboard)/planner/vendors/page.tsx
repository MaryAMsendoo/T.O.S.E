"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Filter,
  Plus,
  ArrowRight,
  MoreHorizontal,
  LayoutGrid,
  List,
  MapPin,
  Star,
  Users,
  CheckCircle2,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Store,
  TrendingUp,
  Clock,
  MessageSquare,
  Phone,
  Mail,
  X,
  Calendar as CalendarIcon,
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ───
type VendorStatus = "Available" | "Booked" | "Shortlisted" | "Not Available";

interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  price: string;
  location: string;
  status: VendorStatus;
  image: string;
  phone?: string;
  email?: string;
  description?: string;
  services?: string[];
  availability?: string;
  totalBookings?: number;
}

// ─── Mock Data ───
const mockVendors: Vendor[] = [
  {
    id: "v1",
    name: "Flavours Catering",
    category: "Catering",
    rating: 4.9,
    reviews: 124,
    price: "From ₦800K",
    location: "Lagos",
    status: "Available",
    image: "/vendor1.png",
    phone: "+234 800 000 0001",
    email: "info@flavourscatering.com",
    description: "Premium catering services for weddings, corporate events, and private parties.",
    services: ["Full Catering", "Buffet Service", "Cocktail Reception", "Fine Dining"],
    availability: "Available for bookings",
    totalBookings: 87,
  },
  {
    id: "v2",
    name: "LightHouse Decor",
    category: "Decoration",
    rating: 4.8,
    reviews: 98,
    price: "From ₦350K",
    location: "Lagos",
    status: "Booked",
    image: "/event20.png",
    phone: "+234 800 000 0002",
    email: "info@lighthousedecor.com",
    description: "Transform any space with our premium decoration services.",
    services: ["Floral Decoration", "Event Styling", "Lighting Design", "Balloon Art"],
    availability: "Fully booked until next month",
    totalBookings: 65,
  },
  {
    id: "v3",
    name: "SoundWave AV",
    category: "Audio/Visual",
    rating: 4.7,
    reviews: 76,
    price: "From ₦500K",
    location: "Lagos",
    status: "Available",
    image: "/event19.png",
    phone: "+234 800 000 0003",
    email: "info@soundwaveav.com",
    description: "Professional audio and visual solutions for events of all sizes.",
    services: ["Sound System", "LED Screens", "Stage Lighting", "AV Production"],
    availability: "Available for bookings",
    totalBookings: 52,
  },
  {
    id: "v4",
    name: "SnapPro Studios",
    category: "Photography",
    rating: 4.6,
    reviews: 54,
    price: "From ₦250K",
    location: "Lagos",
    status: "Shortlisted",
    image: "/event6.png",
    phone: "+234 800 000 0004",
    email: "info@snapprostudios.com",
    description: "Capturing moments that last a lifetime with our professional photography.",
    services: ["Event Photography", "Video Coverage", "Photo Booth", "Drone Shots"],
    availability: "Limited availability",
    totalBookings: 41,
  },
  {
    id: "v5",
    name: "Bloom Decor",
    category: "Decoration",
    rating: 4.8,
    reviews: 112,
    price: "From ₦400K",
    location: "Abuja",
    status: "Available",
    image: "/event20.png",
    phone: "+234 800 000 0005",
    email: "info@bloomdecor.com",
    description: "Creating stunning visual experiences through innovative decoration.",
    services: ["Event Styling", "Floral Design", "Drapery", "Custom Fabrication"],
    availability: "Available for bookings",
    totalBookings: 73,
  },
  {
    id: "v6",
    name: "Chef Tunde",
    category: "Catering",
    rating: 4.9,
    reviews: 89,
    price: "From ₦500K",
    location: "Lagos",
    status: "Not Available",
    image: "/vendor3.png",
    phone: "+234 800 000 0006",
    email: "info@cheftunde.com",
    description: "Exquisite cuisine crafted by one of Nigeria's top chefs.",
    services: ["Fine Dining", "Private Chef", "Event Catering", "Menu Design"],
    availability: "Not available - Fully booked",
    totalBookings: 94,
  },
];

const categories = ["All", "Catering", "Decoration", "Audio/Visual", "Photography", "Other"];

const statusConfig: Record<VendorStatus, { color: string; bg: string; label: string }> = {
  "Available": { color: "#4CAF50", bg: "#0a1f0a", label: "Available" },
  "Booked": { color: "#F59E0B", bg: "#1a1200", label: "Booked" },
  "Shortlisted": { color: "#3B82F6", bg: "#0a0f1f", label: "Shortlisted" },
  "Not Available": { color: "#EF4444", bg: "#1f0a0a", label: "Not Available" },
};

const stats = [
  { label: "Total Vendors", value: mockVendors.length, icon: Store, color: "#C9973A" },
  { label: "Available", value: mockVendors.filter(v => v.status === "Available").length, icon: CheckCircle2, color: "#4CAF50" },
  { label: "Booked", value: mockVendors.filter(v => v.status === "Booked").length, icon: Clock, color: "#F59E0B" },
  { label: "Shortlisted", value: mockVendors.filter(v => v.status === "Shortlisted").length, icon: Star, color: "#3B82F6" },
];

export default function VendorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState<VendorStatus | "All">("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  // Modal states
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showBookModal, setShowBookModal] = useState(false);
  const [showAddVendorModal, setShowAddVendorModal] = useState(false);

  // ─── Handlers ───
  const handleViewDetails = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setShowDetailModal(true);
  };

  const handleBookVendor = (vendor: Vendor) => {
    if (vendor.status === "Not Available") {
      toast.error("This vendor is currently not available");
      return;
    }
    setSelectedVendor(vendor);
    setShowBookModal(true);
  };

  const handleDelete = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    toast.success(`Vendor "${selectedVendor?.name}" removed successfully`);
    setShowDeleteModal(false);
    setSelectedVendor(null);
  };

  const handleBookConfirm = () => {
    toast.success(`Booking request sent to ${selectedVendor?.name}`);
    setShowBookModal(false);
    setSelectedVendor(null);
  };

  const handleAddVendor = () => {
    setShowAddVendorModal(true);
  };

  const handleAddVendorConfirm = (vendorData: any) => {
    toast.success(`Vendor "${vendorData.name}" added successfully`);
    setShowAddVendorModal(false);
  };

  // ─── Filtering ───
  const filteredVendors = mockVendors.filter((vendor) => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || vendor.category === selectedCategory;
    const matchesStatus = selectedStatus === "All" || vendor.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">
      
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            Vendors
          </h1>
          <p className="text-sm text-[#9A9A9A]">Manage your vendor relationships and discover new talent.</p>
        </div>
        <button
          onClick={handleAddVendor}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] shrink-0 transition-all duration-200 hover:scale-[1.02]"
          style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
        >
          <Plus size={16} /> Add New Vendor
        </button>
      </div>

      {/* ─── Stats ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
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
            placeholder="Search vendors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as VendorStatus | "All")}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Booked">Booked</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Not Available">Not Available</option>
          </select>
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

      {/* ─── Vendors Grid/List ─── */}
      {filteredVendors.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Store size={48} className="text-[#2A2A2A] mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No vendors found</h3>
          <p className="text-sm text-[#5A5A5A] max-w-sm">
            {searchQuery ? "Try adjusting your search or filters." : "Add your first vendor to get started."}
          </p>
          <button
            onClick={handleAddVendor}
            className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02]"
            style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
          >
            <Plus size={16} /> Add New Vendor
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVendors.map((vendor) => {
            const status = statusConfig[vendor.status];
            return (
              <div
                key={vendor.id}
                className="group rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-200"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={vendor.image}
                    alt={vendor.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                    style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                    <span className="text-[9px] font-semibold" style={{ color: status.color }}>
                      {status.label}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-semibold text-white">{vendor.name}</h3>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]">
                      <MoreHorizontal size={14} className="text-[#9A9A9A]" />
                    </button>
                  </div>
                  <p className="text-xs text-[#5A5A5A] mb-2">{vendor.category}</p>
                  
                  <div className="flex items-center gap-3 text-xs text-[#5A5A5A] mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                      <span className="text-white">{vendor.rating}</span>
                      <span>({vendor.reviews})</span>
                    </div>
                    <span>·</span>
                    <span>{vendor.price}</span>
                    <span>·</span>
                    <div className="flex items-center gap-1">
                      <MapPin size={10} />
                      {vendor.location}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#2A2A2A]">
                    <button
                      onClick={() => handleViewDetails(vendor)}
                      className="flex-1 py-2 rounded-xl text-xs font-medium text-[#C9973A] hover:bg-[#1a1200] transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleBookVendor(vendor)}
                      disabled={vendor.status === "Not Available"}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold text-[#0A0A0A] transition-all duration-200 ${
                        vendor.status === "Not Available"
                          ? "opacity-50 cursor-not-allowed bg-[#2A2A2A]"
                          : "hover:scale-[1.02]"
                      }`}
                      style={{
                        background: vendor.status === "Not Available" ? "#2A2A2A" : "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                      }}
                    >
                      {vendor.status === "Not Available" ? "Unavailable" : "Book Now"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#141414] border border-[#2A2A2A] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2A2A2A]">
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Vendor</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden sm:table-cell">Category</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden md:table-cell">Rating</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden lg:table-cell">Price</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Status</th>
                  <th className="text-right text-xs font-medium text-[#5A5A5A] px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.map((vendor) => {
                  const status = statusConfig[vendor.status];
                  return (
                    <tr key={vendor.id} className="border-b border-[#2A2A2A] hover:bg-[#1A1A1A] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#2A2A2A] shrink-0">
                            <Image src={vendor.image} alt={vendor.name} fill className="object-cover" sizes="40px" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{vendor.name}</p>
                            <p className="text-[10px] text-[#5A5A5A] sm:hidden">{vendor.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden sm:table-cell">{vendor.category}</td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden md:table-cell">
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                          {vendor.rating} ({vendor.reviews})
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-white font-semibold hidden lg:table-cell">{vendor.price}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full w-fit"
                          style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                          <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                            {status.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleViewDetails(vendor)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="View Details"
                          >
                            <Eye size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                          </button>
                          <button
                            onClick={() => handleBookVendor(vendor)}
                            disabled={vendor.status === "Not Available"}
                            className={`p-1.5 rounded-lg transition-colors ${
                              vendor.status === "Not Available"
                                ? "cursor-not-allowed opacity-50"
                                : "hover:bg-[#2A2A2A]"
                            }`}
                            title={vendor.status === "Not Available" ? "Unavailable" : "Book Vendor"}
                          >
                            <Users size={14} className={vendor.status === "Not Available" ? "text-[#5A5A5A]" : "text-[#9A9A9A] hover:text-[#4CAF50]"} />
                          </button>
                          <button
                            onClick={() => handleDelete(vendor)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="Remove"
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
        <span>Showing {filteredVendors.length} of {mockVendors.length} vendors</span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-colors disabled:opacity-50">
            Previous
          </button>
          <button className="px-3 py-1 rounded-lg bg-[#C9973A] text-[#0A0A0A] font-semibold">1</button>
          <button className="px-3 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-colors">
            2
          </button>
          <button className="px-3 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#C9973A]/40 transition-colors">
            Next
          </button>
        </div>
      </div>

      {/* ─── MODALS ─── */}

      {/* Vendor Detail Modal */}
      {showDetailModal && selectedVendor && (
        <VendorDetailModal
          vendor={selectedVendor}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedVendor(null);
          }}
          onBook={() => {
            setShowDetailModal(false);
            handleBookVendor(selectedVendor);
          }}
          onDelete={() => {
            setShowDetailModal(false);
            handleDelete(selectedVendor);
          }}
        />
      )}

      {/* Book Vendor Modal */}
      {showBookModal && selectedVendor && (
        <BookVendorModal
          vendor={selectedVendor}
          onClose={() => {
            setShowBookModal(false);
            setSelectedVendor(null);
          }}
          onConfirm={handleBookConfirm}
        />
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedVendor && (
        <DeleteModal
          title="Remove Vendor"
          message={`Are you sure you want to remove "${selectedVendor.name}" from your vendor list?`}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedVendor(null);
          }}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {/* Add Vendor Modal */}
      {showAddVendorModal && (
        <AddVendorModal
          onClose={() => setShowAddVendorModal(false)}
          onConfirm={handleAddVendorConfirm}
        />
      )}
    </div>
  );
}

// ─── ADD VENDOR MODAL ───
function AddVendorModal({ onClose, onConfirm }: any) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    location: "",
    phone: "",
    email: "",
    description: "",
  });

  const categories = ["Catering", "Decoration", "Audio/Visual", "Photography", "Entertainment", "Venue", "Transport", "Other"];

  const handleSubmit = () => {
    if (!formData.name || !formData.category || !formData.price) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      onConfirm(formData);
      setIsLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#141414] border border-[#2A2A2A] p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Add New Vendor</h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Vendor Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Flavours Catering"
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Price *
              </label>
              <input
                type="text"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g., From ₦800K"
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Lagos"
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              />
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Phone
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+234 800 000 0000"
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="vendor@example.com"
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the vendor's services..."
                rows={3}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200 resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6 pt-4 border-t border-[#2A2A2A]">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                  Adding...
                </div>
              ) : (
                "Add Vendor"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── VENDOR DETAIL MODAL ───
function VendorDetailModal({ vendor, onClose, onBook, onDelete }: any) {
  const status = statusConfig[vendor.status as VendorStatus];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#141414] border border-[#2A2A2A] p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#2A2A2A] shrink-0">
                <Image src={vendor.image} alt={vendor.name} fill className="object-cover" sizes="48px" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{vendor.name}</h3>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-[#5A5A5A]">{vendor.category}</p>
                  <span className="text-[#2A2A2A]">·</span>
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full"
                    style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                    <span className="text-[9px] font-semibold" style={{ color: status.color }}>
                      {status.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Rating</p>
                <p className="text-sm font-semibold text-white flex items-center gap-1">
                  <Star size={14} className="text-[#F59E0B] fill-[#F59E0B]" />
                  {vendor.rating} ({vendor.reviews} reviews)
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Price</p>
                <p className="text-sm font-semibold text-white">{vendor.price}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Location</p>
                <p className="text-sm font-semibold text-white">{vendor.location}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Total Bookings</p>
                <p className="text-sm font-semibold text-white">{vendor.totalBookings}</p>
              </div>
            </div>

            {vendor.phone && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <Phone size={14} className="text-[#C9973A] shrink-0" />
                <span className="text-xs text-[#9A9A9A]">{vendor.phone}</span>
              </div>
            )}
            {vendor.email && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <Mail size={14} className="text-[#C9973A] shrink-0" />
                <span className="text-xs text-[#9A9A9A] truncate">{vendor.email}</span>
              </div>
            )}

            {vendor.description && (
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A] mb-1">Description</p>
                <p className="text-sm text-[#9A9A9A]">{vendor.description}</p>
              </div>
            )}

            {vendor.services && vendor.services.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {vendor.services.map((service: string) => (
                  <span key={service} className="px-3 py-1.5 rounded-full text-xs bg-[#1A1A1A] border border-[#2A2A2A] text-[#9A9A9A]">
                    {service}
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-[#2A2A2A]">
              <button
                onClick={onBook}
                disabled={vendor.status === "Not Available"}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 ${
                  vendor.status === "Not Available"
                    ? "opacity-50 cursor-not-allowed bg-[#2A2A2A]"
                    : "hover:scale-[1.02]"
                }`}
                style={{
                  background: vendor.status === "Not Available" ? "#2A2A2A" : "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)",
                }}
              >
                {vendor.status === "Not Available" ? "Not Available" : "Book This Vendor"}
              </button>
              <button
                onClick={onDelete}
                className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#EF4444] hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 transition-all duration-200"
              >
                Remove
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── BOOK VENDOR MODAL ───
function BookVendorModal({ vendor, onClose, onConfirm }: any) {
  const [isLoading, setIsLoading] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingNote, setBookingNote] = useState("");

  const handleConfirm = () => {
    if (!bookingDate) {
      toast.error("Please select a booking date");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      onConfirm();
      setIsLoading(false);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#2A2A2A] shrink-0">
                <Image src={vendor.image} alt={vendor.name} fill className="object-cover" sizes="48px" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Book {vendor.name}</h3>
                <p className="text-xs text-[#5A5A5A]">{vendor.category}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors shrink-0">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
              <div>
                <p className="text-[10px] text-[#5A5A5A]">Rating</p>
                <p className="text-xs font-semibold text-white flex items-center gap-1">
                  <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                  {vendor.rating}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-[#5A5A5A]">Price</p>
                <p className="text-xs font-semibold text-white">{vendor.price}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Booking Date *
              </label>
              <input
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Note (Optional)
              </label>
              <textarea
                value={bookingNote}
                onChange={(e) => setBookingNote(e.target.value)}
                placeholder="Any special requirements or details..."
                rows={3}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200 resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6 pt-4 border-t border-[#2A2A2A]">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={isLoading || !bookingDate}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                  Sending...
                </div>
              ) : (
                "Send Booking Request"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── DELETE MODAL ───
function DeleteModal({ title, message, onClose, onConfirm }: any) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onConfirm();
      setIsDeleting(false);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
              <Trash2 size={20} className="text-red-500" />
            </div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
          </div>
          <p className="text-sm text-[#9A9A9A] mb-6">{message}</p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={isDeleting}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDeleting ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Deleting...
                </div>
              ) : (
                "Confirm"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}