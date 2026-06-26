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
  Calendar,
  CheckCircle2,
  XCircle,
  Eye,
  Download,
  Trash2,
  FileText,
  Users,
  Clock,
  AlertCircle,
  X,
  ChevronDown,
  Send,
  FileSignature,
  Shield,
  Printer,
  Copy,
  Check,
  Building2,
  Hash,
  Calendar as CalendarIcon,
  ExternalLink,
  Edit,
  FileCheck,
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ───
type ContractStatus = "Draft" | "Pending" | "Signed" | "Expired" | "Cancelled";

interface Contract {
  id: string;
  title: string;
  description: string;
  vendor: string;
  vendorAvatar?: string;
  event: string;
  eventId: string;
  amount: string;
  dateCreated: string;
  dateSigned?: string;
  expiryDate?: string;
  status: ContractStatus;
  reference: string;
  parties: {
    client: string;
    vendor: string;
  };
}

// ─── Mock Data ───
const mockContracts: Contract[] = [
  {
    id: "c1",
    title: "Catering Services Agreement",
    description: "Full catering service for wedding reception including menu planning, food preparation, and service staff.",
    vendor: "Flavours Catering",
    vendorAvatar: "/vendor1.png",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    amount: "₦1,200,000",
    dateCreated: "2026-05-10",
    dateSigned: "2026-05-12",
    expiryDate: "2026-06-30",
    status: "Signed",
    reference: "CTR-2026-001",
    parties: {
      client: "Adaeze Okonkwo",
      vendor: "Flavours Catering",
    },
  },
  {
    id: "c2",
    title: "Decoration & Styling Contract",
    description: "Full decoration services including floral arrangements, lighting, and event styling.",
    vendor: "LightHouse Decor",
    vendorAvatar: "/event20.png",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    amount: "₦450,000",
    dateCreated: "2026-05-15",
    expiryDate: "2026-06-25",
    status: "Pending",
    reference: "CTR-2026-002",
    parties: {
      client: "Adaeze Okonkwo",
      vendor: "LightHouse Decor",
    },
  },
  {
    id: "c3",
    title: "AV Equipment & Setup",
    description: "Audio, visual, and lighting equipment rental with setup and technical support.",
    vendor: "SoundWave AV",
    vendorAvatar: "/event19.png",
    event: "Corporate Gala Dinner",
    eventId: "2",
    amount: "₦500,000",
    dateCreated: "2026-05-20",
    dateSigned: "2026-05-22",
    expiryDate: "2026-07-15",
    status: "Signed",
    reference: "CTR-2026-003",
    parties: {
      client: "Adaeze Okonkwo",
      vendor: "SoundWave AV",
    },
  },
  {
    id: "c4",
    title: "Photography & Video Coverage",
    description: "Professional photography and videography services for the entire event.",
    vendor: "SnapPro Studios",
    vendorAvatar: "/event6.png",
    event: "Corporate Gala Dinner",
    eventId: "2",
    amount: "₦280,000",
    dateCreated: "2026-05-25",
    expiryDate: "2026-07-10",
    status: "Draft",
    reference: "CTR-2026-004",
    parties: {
      client: "Adaeze Okonkwo",
      vendor: "SnapPro Studios",
    },
  },
  {
    id: "c5",
    title: "DJ Performance Contract",
    description: "Live DJ performance including sound system, lighting, and MC services.",
    vendor: "DJ Krizbeatz",
    vendorAvatar: "/art9.png",
    event: "Birthday Celebration",
    eventId: "3",
    amount: "₦350,000",
    dateCreated: "2026-06-01",
    dateSigned: "2026-06-02",
    expiryDate: "2026-07-20",
    status: "Signed",
    reference: "CTR-2026-005",
    parties: {
      client: "Adaeze Okonkwo",
      vendor: "DJ Krizbeatz",
    },
  },
  {
    id: "c6",
    title: "Catering Addendum",
    description: "Additional catering services for the wedding including cocktail hour and late-night snacks.",
    vendor: "Chef Tunde",
    vendorAvatar: "/vendor3.png",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    amount: "₦850,000",
    dateCreated: "2026-05-28",
    expiryDate: "2026-06-28",
    status: "Expired",
    reference: "CTR-2026-006",
    parties: {
      client: "Adaeze Okonkwo",
      vendor: "Chef Tunde",
    },
  },
  {
    id: "c7",
    title: "Decoration Service Cancellation",
    description: "Cancellation of decoration services for birthday celebration.",
    vendor: "Bloom Decor",
    vendorAvatar: "/event20.png",
    event: "Birthday Celebration",
    eventId: "3",
    amount: "₦0",
    dateCreated: "2026-06-10",
    status: "Cancelled",
    reference: "CTR-2026-007",
    parties: {
      client: "Adaeze Okonkwo",
      vendor: "Bloom Decor",
    },
  },
];

const statusConfig: Record<ContractStatus, { color: string; bg: string; label: string; icon: React.ElementType }> = {
  "Draft": { color: "#9A9A9A", bg: "#1A1A1A", label: "Draft", icon: FileText },
  "Pending": { color: "#F59E0B", bg: "#1a1200", label: "Pending", icon: Clock },
  "Signed": { color: "#4CAF50", bg: "#0a1f0a", label: "Signed", icon: CheckCircle2 },
  "Expired": { color: "#EF4444", bg: "#1f0a0a", label: "Expired", icon: AlertCircle },
  "Cancelled": { color: "#6B7280", bg: "#1A1A1A", label: "Cancelled", icon: XCircle },
};

const stats = [
  { label: "Total Contracts", value: mockContracts.length, icon: FileText, color: "#C9973A" },
  { label: "Signed", value: mockContracts.filter(c => c.status === "Signed").length, icon: CheckCircle2, color: "#4CAF50" },
  { label: "Pending", value: mockContracts.filter(c => c.status === "Pending").length, icon: Clock, color: "#F59E0B" },
  { label: "Draft", value: mockContracts.filter(c => c.status === "Draft").length, icon: FileText, color: "#9A9A9A" },
];

export default function ContractsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<ContractStatus | "All">("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  // Modal states
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSignModal, setShowSignModal] = useState(false);

  // ─── Handlers ───
  const handleViewDetails = (contract: Contract) => {
    setSelectedContract(contract);
    setShowDetailModal(true);
  };

  const handleDelete = (contract: Contract) => {
    setSelectedContract(contract);
    setShowDeleteModal(true);
  };

  const handleSign = (contract: Contract) => {
    setSelectedContract(contract);
    setShowSignModal(true);
  };

  const handleDeleteConfirm = () => {
    toast.success(`Contract "${selectedContract?.title}" deleted successfully`);
    setShowDeleteModal(false);
    setSelectedContract(null);
  };

  const handleCreateContract = (data: any) => {
    toast.success(`Contract "${data.title}" created successfully`);
    setShowCreateModal(false);
  };

  const handleSignConfirm = () => {
    toast.success(`Contract "${selectedContract?.title}" signed successfully`);
    setShowSignModal(false);
    setSelectedContract(null);
  };

  const handleDownload = (contract: Contract) => {
    toast.success(`Downloading "${contract.title}"...`);
  };

  const handleCopyReference = (ref: string) => {
    navigator.clipboard.writeText(ref);
    toast.success("Reference copied to clipboard");
  };

  // ─── Filtering ───
  const filteredContracts = mockContracts.filter((contract) => {
    const matchesSearch = contract.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || contract.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">
      
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            Contracts
          </h1>
          <p className="text-sm text-[#9A9A9A]">Manage all your contracts and agreements with vendors.</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] shrink-0 transition-all duration-200 hover:scale-[1.02]"
          style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
        >
          <Plus size={16} /> Create Contract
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
            placeholder="Search contracts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as ContractStatus | "All")}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
          >
            <option value="All">All Status</option>
            <option value="Draft">Draft</option>
            <option value="Pending">Pending</option>
            <option value="Signed">Signed</option>
            <option value="Expired">Expired</option>
            <option value="Cancelled">Cancelled</option>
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

      {/* ─── Contracts Grid/List ─── */}
      {filteredContracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <FileText size={48} className="text-[#2A2A2A] mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No contracts found</h3>
          <p className="text-sm text-[#5A5A5A] max-w-sm">
            {searchQuery ? "Try adjusting your search or filters." : "Create your first contract to get started."}
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02]"
            style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
          >
            <Plus size={16} /> Create Contract
          </button>
        </div>
      ) : viewMode === "grid" ? (
        // ─── Grid View ───
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredContracts.map((contract) => {
            const status = statusConfig[contract.status];
            const StatusIcon = status.icon;

            return (
              <div
                key={contract.id}
                className="group rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-200"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#0A0A0A] border border-[#2A2A2A]">
                        <FileSignature size={16} className="text-[#C9973A]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white line-clamp-1">{contract.title}</p>
                        <p className="text-xs text-[#5A5A5A]">{contract.vendor}</p>
                      </div>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]">
                      <MoreHorizontal size={14} className="text-[#9A9A9A]" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-lg font-bold text-white">{contract.amount}</p>
                      <p className="text-xs text-[#5A5A5A]">{contract.reference}</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                      style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                      <StatusIcon size={10} style={{ color: status.color }} />
                      <span className="text-[9px] font-semibold" style={{ color: status.color }}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#5A5A5A] pt-3 border-t border-[#2A2A2A]">
                    <span>{formatDate(contract.dateCreated)}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(contract)}
                        className="text-[#C9973A] hover:text-[#E8C56A] transition-colors"
                      >
                        View
                      </button>
                      {contract.status === "Pending" && (
                        <button
                          onClick={() => handleSign(contract)}
                          className="text-[#4CAF50] hover:text-[#66BB6A] transition-colors"
                        >
                          <FileCheck size={14} />
                        </button>
                      )}
                      {contract.status === "Signed" && (
                        <button
                          onClick={() => handleDownload(contract)}
                          className="text-[#9A9A9A] hover:text-[#C9973A] transition-colors"
                        >
                          <Download size={14} />
                        </button>
                      )}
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
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Contract</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden sm:table-cell">Vendor</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden md:table-cell">Event</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Amount</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden lg:table-cell">Date</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Status</th>
                  <th className="text-right text-xs font-medium text-[#5A5A5A] px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map((contract) => {
                  const status = statusConfig[contract.status];
                  const StatusIcon = status.icon;

                  return (
                    <tr key={contract.id} className="border-b border-[#2A2A2A] hover:bg-[#1A1A1A] transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-white line-clamp-1">{contract.title}</p>
                          <p className="text-[10px] text-[#5A5A5A]">{contract.reference}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden sm:table-cell">{contract.vendor}</td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden md:table-cell">{contract.event}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-white">{contract.amount}</td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden lg:table-cell">{formatDate(contract.dateCreated)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full w-fit"
                          style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                          <StatusIcon size={10} style={{ color: status.color }} />
                          <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                            {status.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleViewDetails(contract)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="View Details"
                          >
                            <Eye size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                          </button>
                          {contract.status === "Pending" && (
                            <button
                              onClick={() => handleSign(contract)}
                              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                              title="Sign Contract"
                            >
                              <FileCheck size={14} className="text-[#9A9A9A] hover:text-[#4CAF50]" />
                            </button>
                          )}
                          {contract.status === "Signed" && (
                            <button
                              onClick={() => handleDownload(contract)}
                              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                              title="Download"
                            >
                              <Download size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(contract)}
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
        <span>Showing {filteredContracts.length} of {mockContracts.length} contracts</span>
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

      {/* Create Contract Modal */}
      {showCreateModal && (
        <CreateContractModal
          onClose={() => setShowCreateModal(false)}
          onConfirm={handleCreateContract}
        />
      )}

      {/* Contract Detail Modal */}
      {showDetailModal && selectedContract && (
        <ContractDetailModal
          contract={selectedContract}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedContract(null);
          }}
          onSign={() => {
            setShowDetailModal(false);
            handleSign(selectedContract);
          }}
          onDelete={() => {
            setShowDetailModal(false);
            handleDelete(selectedContract);
          }}
          onDownload={() => {
            handleDownload(selectedContract);
          }}
        />
      )}

      {/* Sign Contract Modal */}
      {showSignModal && selectedContract && (
        <SignContractModal
          contract={selectedContract}
          onClose={() => {
            setShowSignModal(false);
            setSelectedContract(null);
          }}
          onConfirm={handleSignConfirm}
        />
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedContract && (
        <DeleteModal
          title="Delete Contract"
          message={`Are you sure you want to delete "${selectedContract.title}"? This action cannot be undone.`}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedContract(null);
          }}
          onConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
}

// ─── CREATE CONTRACT MODAL ───
function CreateContractModal({ onClose, onConfirm }: any) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    vendor: "",
    event: "",
    amount: "",
    description: "",
    expiryDate: "",
  });

  const events = ["Wedding — Kemi & Tunde", "Corporate Gala Dinner", "Birthday Celebration"];
  const vendors = ["Flavours Catering", "LightHouse Decor", "SoundWave AV", "SnapPro Studios", "DJ Krizbeatz", "Chef Tunde", "Bloom Decor"];

  const handleSubmit = () => {
    if (!formData.title || !formData.vendor || !formData.event || !formData.amount) {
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
            <h3 className="text-lg font-semibold text-white">Create New Contract</h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Contract Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Catering Services Agreement"
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Vendor *
                </label>
                <select
                  value={formData.vendor}
                  onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  <option value="">Select vendor</option>
                  {vendors.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Event *
                </label>
                <select
                  value={formData.event}
                  onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  <option value="">Select event</option>
                  {events.map((e) => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Amount *
                </label>
                <input
                  type="text"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="₦0.00"
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Expiry Date
                </label>
                <input
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Contract description..."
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
                  Creating...
                </div>
              ) : (
                "Create Contract"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── CONTRACT DETAIL MODAL ───
function ContractDetailModal({ contract, onClose, onSign, onDelete, onDownload }: any) {
  const status = statusConfig[contract.status as ContractStatus];
  const StatusIcon = status.icon;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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
            <h3 className="text-lg font-semibold text-white">Contract Details</h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#0A0A0A] border border-[#2A2A2A] shrink-0">
                <FileSignature size={18} className="text-[#C9973A]" />
              </div>
              <div className="flex-1">
                <p className="text-base font-semibold text-white">{contract.title}</p>
                <p className="text-xs text-[#5A5A5A]">{contract.reference}</p>
              </div>
            </div>

            {/* Amount & Status */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
              <div>
                <p className="text-xs text-[#5A5A5A]">Amount</p>
                <p className="text-xl font-bold text-white">{contract.amount}</p>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                <StatusIcon size={10} style={{ color: status.color }} />
                <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                  {status.label}
                </span>
              </div>
            </div>

            {/* Parties */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Client</p>
                <p className="text-sm font-medium text-white">{contract.parties.client}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Vendor</p>
                <p className="text-sm font-medium text-white">{contract.parties.vendor}</p>
              </div>
            </div>

            {/* Event & Dates */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Event</p>
                <p className="text-sm font-medium text-white">{contract.event}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Created</p>
                <p className="text-sm font-medium text-white">{formatDate(contract.dateCreated)}</p>
              </div>
            </div>

            {contract.dateSigned && (
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Signed Date</p>
                <p className="text-sm font-medium text-[#4CAF50]">{formatDate(contract.dateSigned)}</p>
              </div>
            )}

            {contract.expiryDate && (
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Expiry Date</p>
                <p className="text-sm font-medium text-white">{formatDate(contract.expiryDate)}</p>
              </div>
            )}

            {/* Description */}
            <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
              <p className="text-xs text-[#5A5A5A]">Description</p>
              <p className="text-sm text-white">{contract.description}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#2A2A2A]">
              {contract.status === "Pending" && (
                <button
                  onClick={onSign}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02]"
                  style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
                >
                  <FileCheck size={14} /> Sign Contract
                </button>
              )}
              {contract.status === "Signed" && (
                <button
                  onClick={onDownload}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
                >
                  <Download size={14} /> Download PDF
                </button>
              )}
              <button
                onClick={onDelete}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#EF4444] hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 transition-all duration-200"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── SIGN CONTRACT MODAL ───
function SignContractModal({ contract, onClose, onConfirm }: any) {
  const [isLoading, setIsLoading] = useState(false);
  const [signature, setSignature] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleConfirm = () => {
    if (!signature) {
      toast.error("Please enter your full name as signature");
      return;
    }
    if (!acceptTerms) {
      toast.error("Please accept the terms and conditions");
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
          className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#141414] border border-[#2A2A2A] p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#4CAF50]/20 flex items-center justify-center">
              <FileCheck size={20} className="text-[#4CAF50]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Sign Contract</h3>
              <p className="text-xs text-[#5A5A5A]">{contract.title}</p>
            </div>
            <button onClick={onClose} className="ml-auto p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Contract Summary */}
            <div className="p-4 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#5A5A5A]">Vendor</span>
                <span className="text-white">{contract.vendor}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#5A5A5A]">Amount</span>
                <span className="text-white font-semibold">{contract.amount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#5A5A5A]">Event</span>
                <span className="text-white">{contract.event}</span>
              </div>
            </div>

            {/* Signature */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Full Name (Signature) *
              </label>
              <input
                type="text"
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              />
              <p className="text-[10px] text-[#5A5A5A] mt-1">This will serve as your electronic signature</p>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="w-4 h-4 rounded border-[#2A2A2A] bg-[#0A0A0A] text-[#C9973A] focus:ring-[#C9973A] focus:ring-offset-0 mt-0.5"
              />
              <label className="text-xs text-[#9A9A9A]">
                I agree to the terms and conditions of this contract. I confirm that I have read and understood all the terms.
              </label>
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
              disabled={isLoading || !signature || !acceptTerms}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                  Signing...
                </div>
              ) : (
                "Sign Contract"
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