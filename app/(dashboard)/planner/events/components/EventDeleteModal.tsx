"use client";

import { X, Trash2 } from "lucide-react";

interface Event {
  id: string;
  title: string;
}

interface EventDeleteModalProps {
  event: Event;
  onClose: () => void;
  onConfirm: () => void;
}

export default function EventDeleteModal({ event, onClose, onConfirm }: EventDeleteModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-3xl bg-[#141414] border border-[#2A2A2A] p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-white">Delete Event</p>
            <h2 className="text-xl font-bold text-white">Confirm deletion</h2>
          </div>
          <button onClick={onClose} className="text-[#9A9A9A] hover:text-white">
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-[#9A9A9A] mb-6">
          Are you sure you want to delete <span className="font-semibold text-white">{event.title}</span>? This action cannot be undone.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            className="rounded-2xl border border-[#2A2A2A] px-4 py-3 text-sm font-medium text-[#9A9A9A] hover:text-white"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-2xl bg-[#EF4444] px-4 py-3 text-sm font-semibold text-white hover:bg-[#dc2626]"
          >
            Delete Event
          </button>
        </div>
      </div>
    </div>
  );
}
