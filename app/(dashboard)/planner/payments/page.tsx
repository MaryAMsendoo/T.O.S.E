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
  Wallet,
  CreditCard,
  TrendingUp,
  Clock,
  AlertCircle,
  X,
  ChevronDown,
  Send,
  FileText,
  Users,
  Banknote,
  Printer,
  Copy,
  Check,
  Building2,
  Hash,
  Calendar as CalendarIcon,
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ───
type PaymentStatus = "Completed" | "Pending" | "In Escrow" | "Failed" | "Refunded";

interface Payment {
  id: string;
  event: string;
  eventId: string;
  vendor: string;
  vendorAvatar?: string;
  amount: string;
  date: string;
  dueDate?: string;
  status: PaymentStatus;
  type: "Payment" | "Refund" | "Deposit" | "Release";
  reference: string;
  description: string;
}

// ─── Mock Data ───
const mockPayments: Payment[] = [
  {
    id: "p1",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    vendor: "Flavours Catering",
    vendorAvatar: "/vendor1.png",
    amount: "₦1,200,000",
    date: "2026-05-20",
    dueDate: "2026-05-25",
    status: "Completed",
    type: "Payment",
    reference: "PAY-2026-001",
    description: "Full catering service for wedding reception",
  },
  {
    id: "p2",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    vendor: "LightHouse Decor",
    vendorAvatar: "/event20.png",
    amount: "₦450,000",
    date: "2026-05-18",
    dueDate: "2026-05-22",
    status: "In Escrow",
    type: "Deposit",
    reference: "ESC-2026-023",
    description: "Deposit for decoration services",
  },
  {
    id: "p3",
    event: "Corporate Gala Dinner",
    eventId: "2",
    vendor: "SoundWave AV",
    vendorAvatar: "/event19.png",
    amount: "₦500,000",
    date: "2026-06-01",
    dueDate: "2026-06-15",
    status: "Pending",
    type: "Payment",
    reference: "PAY-2026-002",
    description: "Audio/visual equipment and setup",
  },
  {
    id: "p4",
    event: "Corporate Gala Dinner",
    eventId: "2",
    vendor: "SnapPro Studios",
    vendorAvatar: "/event6.png",
    amount: "₦280,000",
    date: "2026-06-05",
    status: "In Escrow",
    type: "Deposit",
    reference: "ESC-2026-045",
    description: "Photography and video coverage",
  },
  {
    id: "p5",
    event: "Birthday Celebration",
    eventId: "3",
    vendor: "DJ Krizbeatz",
    vendorAvatar: "/art9.png",
    amount: "₦350,000",
    date: "2026-06-10",
    status: "Completed",
    type: "Payment",
    reference: "PAY-2026-003",
    description: "DJ performance for birthday party",
  },
  {
    id: "p6",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    vendor: "Chef Tunde",
    vendorAvatar: "/vendor3.png",
    amount: "₦850,000",
    date: "2026-05-15",
    dueDate: "2026-05-30",
    status: "Failed",
    type: "Payment",
    reference: "PAY-2026-004",
    description: "Additional catering services",
  },
  {
    id: "p7",
    event: "Birthday Celebration",
    eventId: "3",
    vendor: "Bloom Decor",
    vendorAvatar: "/event20.png",
    amount: "₦150,000",
    date: "2026-06-12",
    status: "Refunded",
    type: "Refund",
    reference: "REF-2026-012",
    description: "Refund for canceled decoration service",
  },
];

const statusConfig: Record<PaymentStatus, { color: string; bg: string; label: string; icon: React.ElementType }> = {
  "Completed": { color: "#4CAF50", bg: "#0a1f0a", label: "Completed", icon: CheckCircle2 },
  "Pending": { color: "#F59E0B", bg: "#1a1200", label: "Pending", icon: Clock },
  "In Escrow": { color: "#3B82F6", bg: "#0a0f1f", label: "In Escrow", icon: ShieldIcon },
  "Failed": { color: "#EF4444", bg: "#1f0a0a", label: "Failed", icon: XCircle },
  "Refunded": { color: "#9A9A9A", bg: "#1A1A1A", label: "Refunded", icon: ArrowRight },
};

function ShieldIcon({ className }: { className?: string }) {
  return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>;
}

const typeConfig: Record<Payment["type"], { color: string; label: string }> = {
  "Payment": { color: "#C9973A", label: "Payment" },
  "Refund": { color: "#EF4444", label: "Refund" },
  "Deposit": { color: "#3B82F6", label: "Deposit" },
  "Release": { color: "#4CAF50", label: "Release" },
};

const stats = [
  { label: "Total Payments", value: "₦3.78M", sub: "This month", icon: CreditCard, color: "#C9973A" },
  { label: "In Escrow", value: "₦730K", sub: "Protected funds", icon: ShieldIcon, color: "#3B82F6" },
  { label: "Pending", value: "₦500K", sub: "Awaiting action", icon: Clock, color: "#F59E0B" },
  { label: "Completed", value: "₦2.55M", sub: "Successfully paid", icon: CheckCircle2, color: "#4CAF50" },
];

export default function PaymentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<PaymentStatus | "All">("All");
  const [selectedType, setSelectedType] = useState<Payment["type"] | "All">("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  // Modal states
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showInitiateModal, setShowInitiateModal] = useState(false);
  const [showReleaseModal, setShowReleaseModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // ─── Handlers ───
  const handleViewDetails = (payment: Payment) => {
    setSelectedPayment(payment);
    setShowDetailModal(true);
  };

  const handleViewReceipt = (payment: Payment) => {
    setSelectedPayment(payment);
    setShowReceiptModal(true);
  };

  const handleInitiatePayment = () => {
    setShowInitiateModal(true);
  };

  const handleInitiateConfirm = (data: any) => {
    toast.success(`Payment of ${data.amount} initiated successfully`);
    setShowInitiateModal(false);
  };

  const handleReleasePayment = (payment: Payment) => {
    setSelectedPayment(payment);
    setShowReleaseModal(true);
  };

  const handleReleaseConfirm = () => {
    toast.success(`Payment of ${selectedPayment?.amount} released from escrow successfully`);
    setShowReleaseModal(false);
    setSelectedPayment(null);
  };

  const handleCancelPayment = (payment: Payment) => {
    setSelectedPayment(payment);
    setShowCancelModal(true);
  };

  const handleCancelConfirm = () => {
    toast.success(`Payment ${selectedPayment?.reference} cancelled successfully`);
    setShowCancelModal(false);
    setSelectedPayment(null);
  };

  const handleDownloadReceipt = () => {
    toast.success("Receipt downloaded successfully");
  };

  const handleCopyReference = (ref: string) => {
    navigator.clipboard.writeText(ref);
    toast.success("Reference copied to clipboard");
  };

  // ─── Filtering ───
  const filteredPayments = mockPayments.filter((payment) => {
    const matchesSearch = payment.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || payment.status === selectedStatus;
    const matchesType = selectedType === "All" || payment.type === selectedType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatFullDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">
      
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            Payments
          </h1>
          <p className="text-sm text-[#9A9A9A]">Manage all your payments, escrow, and financial transactions.</p>
        </div>
        <button
          onClick={handleInitiatePayment}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] shrink-0 transition-all duration-200 hover:scale-[1.02]"
          style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
        >
          <Plus size={16} /> Initiate Payment
        </button>
      </div>

      {/* ─── Stats ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 p-4 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
              <Icon size={18} style={{ color }} />
            </div>
            <div>
              <p className="text-xl font-bold text-white">{value}</p>
              <p className="text-xs text-[#5A5A5A]">{sub}</p>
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
            placeholder="Search payments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as PaymentStatus | "All")}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
          >
            <option value="All">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="In Escrow">In Escrow</option>
            <option value="Failed">Failed</option>
            <option value="Refunded">Refunded</option>
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as Payment["type"] | "All")}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
          >
            <option value="All">All Types</option>
            <option value="Payment">Payment</option>
            <option value="Deposit">Deposit</option>
            <option value="Release">Release</option>
            <option value="Refund">Refund</option>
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

      {/* ─── Payments Grid/List ─── */}
      {filteredPayments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Wallet size={48} className="text-[#2A2A2A] mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No payments found</h3>
          <p className="text-sm text-[#5A5A5A] max-w-sm">
            {searchQuery ? "Try adjusting your search or filters." : "Initiate your first payment to get started."}
          </p>
          <button
            onClick={handleInitiatePayment}
            className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02]"
            style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
          >
            <Plus size={16} /> Initiate Payment
          </button>
        </div>
      ) : viewMode === "grid" ? (
        // ─── Grid View ───
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPayments.map((payment: Payment) => {
            const status = statusConfig[payment.status];
            const StatusIcon = status.icon;
            const type = typeConfig[payment.type];

            return (
              <div
                key={payment.id}
                className="group rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-200"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#2A2A2A] shrink-0">
                        {payment.vendorAvatar ? (
                          <Image src={payment.vendorAvatar} alt={payment.vendor} fill className="object-cover" sizes="40px" />
                        ) : (
                          <div className="w-full h-full bg-[#2A2A2A] flex items-center justify-center">
                            <Users size={14} className="text-[#5A5A5A]" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{payment.vendor}</p>
                        <p className="text-xs text-[#5A5A5A]">{payment.event}</p>
                      </div>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]">
                      <MoreHorizontal size={14} className="text-[#9A9A9A]" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xl font-bold text-white">{payment.amount}</p>
                      <p className="text-xs text-[#5A5A5A]">{payment.reference}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-medium" style={{ color: type.color }}>
                        {type.label}
                      </span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                        style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                        <StatusIcon size={10} style={{ color: status.color }} />
                        <span className="text-[9px] font-semibold" style={{ color: status.color }}>
                          {status.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#5A5A5A] pt-3 border-t border-[#2A2A2A]">
                    <span>{formatDate(payment.date)}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(payment)}
                        className="text-[#C9973A] hover:text-[#E8C56A] transition-colors"
                      >
                        View
                      </button>
                      {payment.status === "Completed" && (
                        <button
                          onClick={() => handleViewReceipt(payment)}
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
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Transaction</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden sm:table-cell">Event</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Amount</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden lg:table-cell">Date</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Status</th>
                  <th className="text-right text-xs font-medium text-[#5A5A5A] px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => {
                  const status = statusConfig[payment.status];
                  const StatusIcon = status.icon;

                  return (
                    <tr key={payment.id} className="border-b border-[#2A2A2A] hover:bg-[#1A1A1A] transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-white">{payment.vendor}</p>
                          <p className="text-[10px] text-[#5A5A5A]">{payment.reference}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden sm:table-cell">{payment.event}</td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-semibold text-white">{payment.amount}</p>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden lg:table-cell">{formatDate(payment.date)}</td>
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
                            onClick={() => handleViewDetails(payment)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="View Details"
                          >
                            <Eye size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                          </button>
                          {payment.status === "Completed" && (
                            <button
                              onClick={() => handleViewReceipt(payment)}
                              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                              title="View Receipt"
                            >
                              <FileText size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                            </button>
                          )}
                          {payment.status === "In Escrow" && (
                            <button
                              onClick={() => handleReleasePayment(payment)}
                              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                              title="Release Payment"
                            >
                              <Send size={14} className="text-[#9A9A9A] hover:text-[#4CAF50]" />
                            </button>
                          )}
                          {(payment.status === "Pending" || payment.status === "In Escrow") && (
                            <button
                              onClick={() => handleCancelPayment(payment)}
                              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                              title="Cancel"
                            >
                              <XCircle size={14} className="text-[#9A9A9A] hover:text-red-500" />
                            </button>
                          )}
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
        <span>Showing {filteredPayments.length} of {mockPayments.length} transactions</span>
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

      {/* Payment Detail Modal */}
      {showDetailModal && selectedPayment && (
        <PaymentDetailModal
          payment={selectedPayment}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedPayment(null);
          }}
          onRelease={() => {
            setShowDetailModal(false);
            handleReleasePayment(selectedPayment);
          }}
          onCancel={() => {
            setShowDetailModal(false);
            handleCancelPayment(selectedPayment);
          }}
          onReceipt={() => {
            setShowDetailModal(false);
            handleViewReceipt(selectedPayment);
          }}
        />
      )}

      {/* Fintech Receipt Modal */}
      {showReceiptModal && selectedPayment && (
        <ReceiptModal
          payment={selectedPayment}
          onClose={() => {
            setShowReceiptModal(false);
            setSelectedPayment(null);
          }}
          onDownload={handleDownloadReceipt}
          onPrint={() => window.print()}
          onCopy={() => handleCopyReference(selectedPayment.reference)}
        />
      )}

      {/* Initiate Payment Modal */}
      {showInitiateModal && (
        <InitiatePaymentModal
          onClose={() => setShowInitiateModal(false)}
          onConfirm={handleInitiateConfirm}
        />
      )}

      {/* Release Payment Modal */}
      {showReleaseModal && selectedPayment && (
        <ConfirmActionModal
          title="Release Payment from Escrow"
          message={`You're about to release ${selectedPayment.amount} to ${selectedPayment.vendor} for ${selectedPayment.event}. This action cannot be undone.`}
          confirmText="Release Payment"
          confirmColor="#4CAF50"
          onClose={() => {
            setShowReleaseModal(false);
            setSelectedPayment(null);
          }}
          onConfirm={handleReleaseConfirm}
        />
      )}

      {/* Cancel Payment Modal */}
      {showCancelModal && selectedPayment && (
        <ConfirmActionModal
          title="Cancel Transaction"
          message={`You're about to cancel payment ${selectedPayment.reference} of ${selectedPayment.amount} to ${selectedPayment.vendor}. This action cannot be undone.`}
          confirmText="Cancel Transaction"
          confirmColor="#EF4444"
          onClose={() => {
            setShowCancelModal(false);
            setSelectedPayment(null);
          }}
          onConfirm={handleCancelConfirm}
        />
      )}
    </div>
  );
}

// ─── FINtech RECEIPT MODAL ───
function ReceiptModal({ payment, onClose, onDownload, onPrint, onCopy }: { payment: Payment; onClose: () => void; onDownload: () => void; onPrint: () => void; onCopy: () => void; }) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md max-h-[95vh] overflow-y-auto rounded-2xl bg-white text-[#0A0A0A] p-6 shadow-2xl"
        >
          {/* ─── Receipt Header ─── */}
          <div className="text-center border-b border-gray-200 pb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-16 h-12 flex items-center justify-center">
                <img src="/logo.png" alt="T.O.S.E Logo" />
              </div>
              
            </div>
            <p className="text-xs text-gray-500">Trust Operating System for Entertainment</p>
            <p className="text-xs text-gray-400 mt-1">Payment Receipt</p>
          </div>

          {/* ─── Receipt Body ─── */}
          <div className="py-4 space-y-4">
            {/* Status Badge */}
            <div className="flex justify-center">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 border border-green-300">
                <CheckCircle2 size={12} className="text-green-600" />
                <span className="text-xs font-semibold text-green-600">PAID</span>
              </div>
            </div>

            {/* Amount */}
            <div className="text-center">
              <p className="text-3xl font-bold text-[#0A0A0A]" style={{ fontFamily: "var(--font-heading)" }}>
                {payment.amount}
              </p>
              <p className="text-xs text-gray-500">Amount Paid</p>
            </div>

            {/* Divider */}
            <div className="border-t border-dashed border-gray-200 pt-4 space-y-3">
              {/* Transaction Details */}
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Transaction ID</span>
                <span className="font-mono text-[#0A0A0A] font-medium">{payment.reference}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Type</span>
                <span className="text-[#0A0A0A] font-medium">{payment.type}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Date</span>
                <span className="text-[#0A0A0A] font-medium">{formatDate(payment.date)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Time</span>
                <span className="text-[#0A0A0A] font-medium">{formatTime(payment.date)}</span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-dashed border-gray-200 pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Vendor</span>
                <span className="text-[#0A0A0A] font-medium">{payment.vendor}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Event</span>
                <span className="text-[#0A0A0A] font-medium">{payment.event}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Description</span>
                <span className="text-[#0A0A0A] font-medium text-right max-w-[150px]">{payment.description}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="border-t border-dashed border-gray-200 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Payment Method</span>
                <span className="text-[#0A0A0A] font-medium flex items-center gap-2">
                  <CreditCard size={14} className="text-[#C9973A]" />
                  Escrow Payment
                </span>
              </div>
            </div>

            {/* QR / Footer */}
            <div className="border-t border-dashed border-gray-200 pt-4 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100">
                <ShieldIcon className="w-4 h-4 text-[#C9973A]" />
                <span className="text-[10px] text-gray-600">Verified by T.O.S.E Escrow</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-3">
                This is an electronically generated receipt. No signature required.
              </p>
            </div>
          </div>

          {/* ─── Actions ─── */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
            <button
              onClick={onCopy}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200"
            >
              <Copy size={14} /> Copy Reference
            </button>
            <button
              onClick={onDownload}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200"
            >
              <Download size={14} /> Download
            </button>
            <button
              onClick={onPrint}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200"
            >
              <Printer size={14} /> Print
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full mt-3 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-500 hover:bg-gray-50 transition-all duration-200"
          >
            Close
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── PAYMENT DETAIL MODAL ───
function PaymentDetailModal({ payment, onClose, onRelease, onCancel, onReceipt }: { payment: Payment; onClose: () => void; onRelease: () => void; onCancel: () => void; onReceipt: () => void; }) {
  const status = statusConfig[payment.status];
  const StatusIcon = status.icon;
  const type = typeConfig[payment.type];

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
            <h3 className="text-lg font-semibold text-white">Payment Details</h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
              <div>
                <p className="text-xs text-[#5A5A5A]">Amount</p>
                <p className="text-2xl font-bold text-white">{payment.amount}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs font-medium" style={{ color: type.color }}>{type.label}</span>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                  style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                  <StatusIcon size={10} style={{ color: status.color }} />
                  <span className="text-[10px] font-semibold" style={{ color: status.color }}>
                    {status.label}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Vendor</p>
                <p className="text-sm font-medium text-white">{payment.vendor}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Event</p>
                <p className="text-sm font-medium text-white">{payment.event}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Reference</p>
                <p className="text-sm font-medium text-white">{payment.reference}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Date</p>
                <p className="text-sm font-medium text-white">{formatDate(payment.date)}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
              <p className="text-xs text-[#5A5A5A]">Description</p>
              <p className="text-sm text-white">{payment.description}</p>
            </div>

            {payment.dueDate && (
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <p className="text-xs text-[#5A5A5A]">Due Date</p>
                <p className="text-sm text-white">{formatDate(payment.dueDate)}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#2A2A2A]">
              {payment.status === "Completed" && (
                <button
                  onClick={onReceipt}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
                >
                  <FileText size={14} /> View Receipt
                </button>
              )}
              {payment.status === "In Escrow" && (
                <button
                  onClick={onRelease}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02]"
                  style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
                >
                  <Send size={14} /> Release Payment
                </button>
              )}
              {(payment.status === "Pending" || payment.status === "In Escrow") && (
                <button
                  onClick={onCancel}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#EF4444] hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 transition-all duration-200"
                >
                  <XCircle size={14} /> Cancel
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── INITIATE PAYMENT MODAL ───
function InitiatePaymentModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: (data: any) => void; }) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    vendor: "",
    event: "",
    amount: "",
    description: "",
    type: "Payment",
  });

  const events = ["Wedding — Kemi & Tunde", "Corporate Gala Dinner", "Birthday Celebration"];
  const vendors = ["Flavours Catering", "LightHouse Decor", "SoundWave AV", "SnapPro Studios", "DJ Krizbeatz", "Chef Tunde", "Bloom Decor"];

  const handleSubmit = () => {
    if (!formData.vendor || !formData.event || !formData.amount) {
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
            <h3 className="text-lg font-semibold text-white">Initiate Payment</h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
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
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  <option value="Payment">Payment</option>
                  <option value="Deposit">Deposit</option>
                  <option value="Release">Release</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Payment description..."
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
                  Processing...
                </div>
              ) : (
                "Initiate Payment"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── CONFIRM ACTION MODAL ───
function ConfirmActionModal({ title, message, confirmText, confirmColor, onClose, onConfirm }: { title: string; message: string; confirmText: string; confirmColor: string; onClose: () => void; onConfirm: () => void; }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = () => {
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
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: `${confirmColor}20` }}>
              {confirmColor === "#4CAF50" ? (
                <Send size={20} style={{ color: confirmColor }} />
              ) : (
                <XCircle size={20} style={{ color: confirmColor }} />
              )}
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
              disabled={isLoading}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: confirmColor }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                confirmText
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}