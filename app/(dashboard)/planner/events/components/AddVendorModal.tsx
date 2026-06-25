"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Search, Plus, Check } from "lucide-react";
import { toast } from "sonner";

interface Event {
  id: string;
  title: string;
}

interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  image: string;
  price: string;
}

const mockVendors: Vendor[] = [
  { id: "v1", name: "Flavours Catering", category: "Catering", rating: 4.9, image: "/vendor1.png", price: "From ₦800K" },
  { id: "v2", name: "LightHouse Decor", category: "Decoration", rating: 4.8, image: "/event20.png", price: "From ₦350K" },
  { id: "v3", name: "SoundWave AV", category: "Audio/Visual", rating: 4.7, image: "/event19.png", price: "From ₦500K" },
  { id: "v4", name: "SnapPro Studios", category: "Photography", rating: 4.6, image: "/event6.png", price: "From ₦250K" },
  { id: "v5", name: "Bloom Decor", category: "Decoration", rating: 4.8, image: "/event20.png", price: "From ₦400K" },
];

interface AddVendorModalProps {
  event: Event;
  onClose: () => void;
  onSave: (vendorIds: string[]) => void;
}

export default function AddVendorModal({ event, onClose, onSave }: AddVendorModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const filteredVendors = mockVendors.filter((vendor) =>
    vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vendor.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleVendor = (vendorId: string) => {
    setSelectedVendors((prev) =>
      prev.includes(vendorId)
        ? prev.filter((id) => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  const handleSave = () => {
    if (selectedVendors.length === 0) {
      toast.error("Please select at least one vendor");
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      onSave(selectedVendors);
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
          className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#141414] border border-[#2A2A2A] p-6"
        >
          {/* ─── Header ─── */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Add Vendors</h3>
              <p className="text-sm text-[#9A9A9A]">
                Add vendors to <span className="text-white font-medium">{event.title}</span>
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          {/* ─── Search ─── */}
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] focus-within:border-[#C9973A]/50 transition-colors duration-200 mb-4">
            <Search size={16} className="text-[#5A5A5A] shrink-0" />
            <input
              type="text"
              placeholder="Search vendors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
            />
          </div>

          {/* ─── Vendor List ─── */}
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {filteredVendors.length === 0 ? (
              <div className="text-center py-8 text-[#5A5A5A] text-sm">
                No vendors found. Try adjusting your search.
              </div>
            ) : (
              filteredVendors.map((vendor) => {
                const isSelected = selectedVendors.includes(vendor.id);
                return (
                  <div
                    key={vendor.id}
                    onClick={() => toggleVendor(vendor.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? "bg-[#1a1200] border border-[#C9973A]/40"
                        : "bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#C9973A]/40"
                    }`}
                  >
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#2A2A2A] shrink-0">
                      <Image src={vendor.image} alt={vendor.name} fill className="object-cover" sizes="40px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{vendor.name}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#5A5A5A]">{vendor.category}</span>
                        <span className="text-[10px] text-[#5A5A5A]">·</span>
                        <span className="text-xs text-[#F59E0B]">⭐ {vendor.rating}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#C9973A] font-medium">{vendor.price}</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      isSelected
                        ? "bg-[#C9973A] border-[#C9973A]"
                        : "border-[#2A2A2A]"
                    }`}>
                      {isSelected && <Check size={12} className="text-[#0A0A0A]" />}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* ─── Selected Count ─── */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#2A2A2A]">
            <span className="text-sm text-[#9A9A9A]">
              {selectedVendors.length} vendor{selectedVendors.length !== 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving || selectedVendors.length === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
              >
                {isSaving ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                    Adding...
                  </div>
                ) : (
                  <>
                    <Plus size={15} /> Add Vendors
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}