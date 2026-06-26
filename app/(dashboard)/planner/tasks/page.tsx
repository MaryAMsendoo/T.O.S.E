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
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Calendar,
  Flag,
  User,
  AlertCircle,
  X,
  ChevronDown,
  Tag,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ───
type TaskPriority = "High" | "Medium" | "Low";
type TaskStatus = "Pending" | "In Progress" | "Completed" | "Cancelled";

interface Task {
  id: string;
  title: string;
  description: string;
  event: string;
  eventId: string;
  assignee: string;
  assigneeAvatar?: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
}

// ─── Mock Data ───
const mockTasks: Task[] = [
  {
    id: "t1",
    title: "Finalize vendor contracts",
    description: "Review and sign contracts with all confirmed vendors",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    assignee: "Adaeze Okonkwo",
    assigneeAvatar: "/art15.png",
    dueDate: "2026-05-20",
    priority: "High",
    status: "In Progress",
    createdAt: "2026-05-10",
  },
  {
    id: "t2",
    title: "Venue setup checklist",
    description: "Confirm all setup requirements with venue manager",
    event: "Wedding — Kemi & Tunde",
    eventId: "1",
    assignee: "Chidi Okafor",
    assigneeAvatar: "/art4.png",
    dueDate: "2026-05-22",
    priority: "High",
    status: "Pending",
    createdAt: "2026-05-12",
  },
  {
    id: "t3",
    title: "Send guest invitations",
    description: "Design and send invitations to all guests",
    event: "Corporate Gala Dinner",
    eventId: "2",
    assignee: "Adaeze Okonkwo",
    assigneeAvatar: "/art15.png",
    dueDate: "2026-05-30",
    priority: "Medium",
    status: "In Progress",
    createdAt: "2026-05-05",
  },
  {
    id: "t4",
    title: "Confirm catering menu",
    description: "Finalize menu selections with catering team",
    event: "Corporate Gala Dinner",
    eventId: "2",
    assignee: "Tunde Bello",
    assigneeAvatar: "/art9.png",
    dueDate: "2026-06-01",
    priority: "Medium",
    status: "Pending",
    createdAt: "2026-05-08",
  },
  {
    id: "t5",
    title: "DJ booking confirmation",
    description: "Confirm DJ Krizbeatz for the event",
    event: "Birthday Celebration",
    eventId: "3",
    assignee: "Adaeze Okonkwo",
    assigneeAvatar: "/art15.png",
    dueDate: "2026-06-10",
    priority: "Low",
    status: "Completed",
    createdAt: "2026-04-25",
  },
  {
    id: "t6",
    title: "Decoration layout approval",
    description: "Review and approve decoration layout designs",
    event: "Birthday Celebration",
    eventId: "3",
    assignee: "Chioma Eze",
    assigneeAvatar: "/event6.png",
    dueDate: "2026-06-15",
    priority: "Low",
    status: "Pending",
    createdAt: "2026-05-15",
  },
];

const priorityConfig: Record<TaskPriority, { color: string; bg: string; label: string; icon: React.ElementType }> = {
  "High": { color: "#EF4444", bg: "#1f0a0a", label: "High", icon: Flag },
  "Medium": { color: "#F59E0B", bg: "#1a1200", label: "Medium", icon: Flag },
  "Low": { color: "#3B82F6", bg: "#0a0f1f", label: "Low", icon: Flag },
};

const statusConfig: Record<TaskStatus, { color: string; bg: string; label: string; icon: React.ElementType }> = {
  "Pending": { color: "#F59E0B", bg: "#1a1200", label: "Pending", icon: Clock },
  "In Progress": { color: "#3B82F6", bg: "#0a0f1f", label: "In Progress", icon: Clock },
  "Completed": { color: "#4CAF50", bg: "#0a1f0a", label: "Completed", icon: CheckCircle2 },
  "Cancelled": { color: "#EF4444", bg: "#1f0a0a", label: "Cancelled", icon: XCircle },
};

const statusOptions: TaskStatus[] = ["Pending", "In Progress", "Completed", "Cancelled"];
const priorityOptions: TaskPriority[] = ["High", "Medium", "Low"];

const stats = [
  { label: "Total Tasks", value: mockTasks.length, icon: CalendarDays, color: "#C9973A" },
  { label: "In Progress", value: mockTasks.filter(t => t.status === "In Progress").length, icon: Clock, color: "#3B82F6" },
  { label: "Pending", value: mockTasks.filter(t => t.status === "Pending").length, icon: AlertCircle, color: "#F59E0B" },
  { label: "Completed", value: mockTasks.filter(t => t.status === "Completed").length, icon: CheckCircle2, color: "#4CAF50" },
];

export default function TasksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus | "All">("All");
  const [selectedPriority, setSelectedPriority] = useState<TaskPriority | "All">("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  // Modal states
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  // ─── Handlers ───
  const handleViewDetails = (task: Task) => {
    setSelectedTask(task);
    setShowDetailModal(true);
  };

  const handleDelete = (task: Task) => {
    setSelectedTask(task);
    setShowDeleteModal(true);
  };

  const handleEdit = (task: Task) => {
    setSelectedTask(task);
    setShowEditModal(true);
  };

  const handleDeleteConfirm = () => {
    toast.success(`Task "${selectedTask?.title}" deleted successfully`);
    setShowDeleteModal(false);
    setSelectedTask(null);
  };

  const handleCreateTask = (data: any) => {
    toast.success(`Task "${data.title}" created successfully`);
    setShowCreateModal(false);
  };

  const handleEditTask = (data: any) => {
    toast.success(`Task "${data.title}" updated successfully`);
    setShowEditModal(false);
    setSelectedTask(null);
  };

  // ─── Filtering ───
  const filteredTasks = mockTasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.event.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || task.status === selectedStatus;
    const matchesPriority = selectedPriority === "All" || task.priority === selectedPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // ─── Format date ───
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = (dateStr: string) => {
    return new Date(dateStr) < new Date();
  };

  return (
    <div className="flex flex-col gap-6 max-w-[1400px]">
      
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            Tasks
          </h1>
          <p className="text-sm text-[#9A9A9A]">Manage your tasks and stay on top of your event planning.</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] shrink-0 transition-all duration-200 hover:scale-[1.02]"
          style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
        >
          <Plus size={16} /> Create New Task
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
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as TaskStatus | "All")}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value as TaskPriority | "All")}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#141414] border border-[#2A2A2A] text-[#9A9A9A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
          >
            <option value="All">All Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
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

      {/* ─── Tasks Grid/List ─── */}
      {filteredTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Calendar size={48} className="text-[#2A2A2A] mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No tasks found</h3>
          <p className="text-sm text-[#5A5A5A] max-w-sm">
            {searchQuery ? "Try adjusting your search or filters." : "Create your first task to get started."}
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02]"
            style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
          >
            <Plus size={16} /> Create Task
          </button>
        </div>
      ) : viewMode === "grid" ? (
        // ─── Grid View ───
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map((task) => {
            const priority = priorityConfig[task.priority];
            const status = statusConfig[task.status];
            const PriorityIcon = priority.icon;
            const StatusIcon = status.icon;
            const overdue = isOverdue(task.dueDate) && task.status !== "Completed";

            return (
              <div
                key={task.id}
                className="group rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/40 transition-all duration-200"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-white line-clamp-2 flex-1 mr-2">
                      {task.title}
                    </h3>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-[#2A2A2A]">
                      <MoreHorizontal size={14} className="text-[#9A9A9A]" />
                    </button>
                  </div>

                  <p className="text-xs text-[#5A5A5A] line-clamp-2 mb-3">
                    {task.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-[#5A5A5A] mb-3">
                    <Calendar size={12} className="shrink-0" />
                    <span className={overdue ? "text-red-500" : ""}>
                      Due: {formatDate(task.dueDate)}
                      {overdue && " (Overdue)"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                      style={{ background: priority.bg, border: `1px solid ${priority.color}30` }}>
                      <PriorityIcon size={10} style={{ color: priority.color }} />
                      <span className="text-[9px] font-semibold" style={{ color: priority.color }}>
                        {priority.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                      style={{ background: status.bg, border: `1px solid ${status.color}30` }}>
                      <StatusIcon size={10} style={{ color: status.color }} />
                      <span className="text-[9px] font-semibold" style={{ color: status.color }}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#2A2A2A]">
                    <div className="flex items-center gap-2">
                      <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#2A2A2A]">
                        {task.assigneeAvatar ? (
                          <Image src={task.assigneeAvatar} alt={task.assignee} fill className="object-cover" sizes="24px" />
                        ) : (
                          <div className="w-full h-full bg-[#2A2A2A] flex items-center justify-center">
                            <User size={10} className="text-[#5A5A5A]" />
                          </div>
                        )}
                      </div>
                      <span className="text-[10px] text-[#5A5A5A] truncate max-w-[80px]">{task.assignee}</span>
                    </div>
                    <span className="text-[10px] text-[#5A5A5A]">{task.event}</span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#2A2A2A]">
                    <button
                      onClick={() => handleViewDetails(task)}
                      className="flex-1 py-1.5 rounded-xl text-xs font-medium text-[#C9973A] hover:bg-[#1a1200] transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleEdit(task)}
                      className="flex-1 py-1.5 rounded-xl text-xs font-medium text-[#9A9A9A] hover:text-white hover:bg-[#1A1A1A] transition-colors"
                    >
                      Edit
                    </button>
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
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Task</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden sm:table-cell">Event</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden md:table-cell">Assignee</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3 hidden lg:table-cell">Due Date</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Priority</th>
                  <th className="text-left text-xs font-medium text-[#5A5A5A] px-4 py-3">Status</th>
                  <th className="text-right text-xs font-medium text-[#5A5A5A] px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => {
                  const priority = priorityConfig[task.priority];
                  const status = statusConfig[task.status];
                  const PriorityIcon = priority.icon;
                  const StatusIcon = status.icon;
                  const overdue = isOverdue(task.dueDate) && task.status !== "Completed";

                  return (
                    <tr key={task.id} className="border-b border-[#2A2A2A] hover:bg-[#1A1A1A] transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-white">{task.title}</p>
                          <p className="text-[10px] text-[#5A5A5A] sm:hidden">{task.event}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden sm:table-cell">{task.event}</td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#2A2A2A]">
                            {task.assigneeAvatar ? (
                              <Image src={task.assigneeAvatar} alt={task.assignee} fill className="object-cover" sizes="24px" />
                            ) : (
                              <div className="w-full h-full bg-[#2A2A2A] flex items-center justify-center">
                                <User size={10} className="text-[#5A5A5A]" />
                              </div>
                            )}
                          </div>
                          {task.assignee}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#9A9A9A] hidden lg:table-cell">
                        <span className={overdue ? "text-red-500" : ""}>
                          {formatDate(task.dueDate)}
                          {overdue && " ⚠️"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full w-fit"
                          style={{ background: priority.bg, border: `1px solid ${priority.color}30` }}>
                          <PriorityIcon size={10} style={{ color: priority.color }} />
                          <span className="text-[10px] font-semibold" style={{ color: priority.color }}>
                            {priority.label}
                          </span>
                        </div>
                      </td>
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
                            onClick={() => handleViewDetails(task)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="View Details"
                          >
                            <Eye size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                          </button>
                          <button
                            onClick={() => handleEdit(task)}
                            className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                            title="Edit Task"
                          >
                            <Edit size={14} className="text-[#9A9A9A] hover:text-[#C9973A]" />
                          </button>
                          <button
                            onClick={() => handleDelete(task)}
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
        <span>Showing {filteredTasks.length} of {mockTasks.length} tasks</span>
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

      {/* Create Task Modal */}
      {showCreateModal && (
        <TaskFormModal
          mode="create"
          onClose={() => setShowCreateModal(false)}
          onConfirm={handleCreateTask}
        />
      )}

      {/* Edit Task Modal */}
      {showEditModal && selectedTask && (
        <TaskFormModal
          mode="edit"
          task={selectedTask}
          onClose={() => {
            setShowEditModal(false);
            setSelectedTask(null);
          }}
          onConfirm={handleEditTask}
        />
      )}

      {/* Task Detail Modal */}
      {showDetailModal && selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedTask(null);
          }}
          onEdit={() => {
            setShowDetailModal(false);
            handleEdit(selectedTask);
          }}
          onDelete={() => {
            setShowDetailModal(false);
            handleDelete(selectedTask);
          }}
        />
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedTask && (
        <DeleteModal
          title="Delete Task"
          message={`Are you sure you want to delete "${selectedTask.title}"? This action cannot be undone.`}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedTask(null);
          }}
          onConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
}

// ─── TASK FORM MODAL (Create/Edit) ───
function TaskFormModal({ mode, task, onClose, onConfirm }: any) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    eventId: task?.eventId || "",
    assignee: task?.assignee || "",
    dueDate: task?.dueDate || "",
    priority: task?.priority || "Medium",
    status: task?.status || "Pending",
  });

  const events = [
    { id: "1", name: "Wedding — Kemi & Tunde" },
    { id: "2", name: "Corporate Gala Dinner" },
    { id: "3", name: "Birthday Celebration" },
  ];

  const teamMembers = ["Adaeze Okonkwo", "Chidi Okafor", "Tunde Bello", "Chioma Eze"];

  const handleSubmit = () => {
    if (!formData.title || !formData.eventId || !formData.dueDate) {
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
            <h3 className="text-lg font-semibold text-white">
              {mode === "create" ? "Create New Task" : "Edit Task"}
            </h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Task Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Finalize vendor contracts"
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the task..."
                rows={3}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200 resize-none"
              />
            </div>

            {/* Event */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Related Event *
              </label>
              <select
                value={formData.eventId}
                onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
              >
                <option value="">Select event</option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>{event.name}</option>
                ))}
              </select>
            </div>

            {/* Assignee & Due Date */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Assignee
                </label>
                <select
                  value={formData.assignee}
                  onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  <option value="">Assign to</option>
                  {teamMembers.map((member) => (
                    <option key={member} value={member}>{member}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Due Date *
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                />
              </div>
            </div>

            {/* Priority & Status */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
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
                  {mode === "create" ? "Creating..." : "Saving..."}
                </div>
              ) : (
                mode === "create" ? "Create Task" : "Save Changes"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ─── TASK DETAIL MODAL ───
function TaskDetailModal({ task, onClose, onEdit, onDelete }: any) {
  const priority = priorityConfig[task.priority as TaskPriority];
  const status = statusConfig[task.status as TaskStatus];
  const PriorityIcon = priority.icon;
  const StatusIcon = status.icon;
  const overdue = isOverdue(task.dueDate) && task.status !== "Completed";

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
            <h3 className="text-lg font-semibold text-white">Task Details</h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors">
              <X size={18} className="text-[#9A9A9A]" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Title */}
            <div>
              <p className="text-sm font-semibold text-white">{task.title}</p>
              <p className="text-xs text-[#9A9A9A] mt-1">{task.description}</p>
            </div>

            {/* Event */}
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
              <Calendar size={14} className="text-[#C9973A] shrink-0" />
              <span className="text-sm text-white">{task.event}</span>
            </div>

            {/* Assignee & Due Date */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <User size={14} className="text-[#C9973A] shrink-0" />
                <span className="text-sm text-white">{task.assignee}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <Calendar size={14} className="text-[#C9973A] shrink-0" />
                <span className={`text-sm ${overdue ? "text-red-500" : "text-white"}`}>
                  {formatDate(task.dueDate)}
                  {overdue && " (Overdue)"}
                </span>
              </div>
            </div>

            {/* Priority & Status */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <PriorityIcon size={14} style={{ color: priority.color }} />
                <span className="text-sm text-white">{priority.label} Priority</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
                <StatusIcon size={14} style={{ color: status.color }} />
                <span className="text-sm text-white">{status.label}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-[#2A2A2A]">
              <button
                onClick={onEdit}
                className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#9A9A9A] hover:text-white hover:border-[#C9973A]/40 transition-all duration-200"
              >
                Edit Task
              </button>
              <button
                onClick={onDelete}
                className="flex-1 py-2.5 rounded-xl border border-[#2A2A2A] text-sm font-medium text-[#EF4444] hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 transition-all duration-200"
              >
                Delete
              </button>
            </div>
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

// ─── Helpers ───
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isOverdue(dateStr: string): boolean {
  return new Date(dateStr) < new Date();
}