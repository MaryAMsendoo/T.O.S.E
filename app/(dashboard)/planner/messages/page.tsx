"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Plus,
  MoreHorizontal,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  Info,
  X,
  Check,
  CheckCheck,
  Clock,
  Users,
  User,
  MessageSquare,
  ArrowLeft,
  Pin,
  Trash2,
  Archive,
  Flag,
  Star,
  Bell,
  Settings,
  ChevronDown,
  ChevronRight,
  Mic,
  Camera,
  Image as ImageIcon,
  File,
  Link as LinkIcon,
  Calendar,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ───
type MessageStatus = "sent" | "delivered" | "read";
type ChatType = "direct" | "group" | "vendor" | "team";

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: MessageStatus;
  attachments?: { name: string; size: string; type: string }[];
}

interface Chat {
  id: string;
  name: string;
  avatar?: string;
  type: ChatType;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  online: boolean;
  lastSeen?: string;
  messages: Message[];
  participants?: string[];
  eventName?: string;
}

// ─── Mock Data ───
const mockChats: Chat[] = [
  {
    id: "chat1",
    name: "Flavours Catering",
    avatar: "/vendor1.png",
    type: "vendor",
    lastMessage: "Perfect! We'll confirm the menu by tomorrow.",
    lastMessageTime: "2 min ago",
    unread: 2,
    online: true,
    eventName: "Wedding — Kemi & Tunde",
    messages: [
      { id: "m1", senderId: "vendor", text: "Hi Adaeze! We've received the menu requirements.", timestamp: "10:30 AM", status: "read" },
      { id: "m2", senderId: "me", text: "Great! Have you reviewed the changes we discussed?", timestamp: "10:32 AM", status: "read" },
      { id: "m3", senderId: "vendor", text: "Yes, we'll adjust the portions and add the extra dishes.", timestamp: "10:35 AM", status: "read" },
      { id: "m4", senderId: "me", text: "Perfect! We'll confirm the menu by tomorrow.", timestamp: "10:38 AM", status: "delivered" },
      { id: "m5", senderId: "vendor", text: "Perfect! We'll confirm the menu by tomorrow.", timestamp: "10:40 AM", status: "delivered" },
    ],
  },
  {
    id: "chat2",
    name: "DJ Krizbeatz",
    avatar: "/art9.png",
    type: "vendor",
    lastMessage: "See you at the venue at 4pm! 🎧",
    lastMessageTime: "1 hour ago",
    unread: 0,
    online: false,
    lastSeen: "Last seen 2 hours ago",
    eventName: "Birthday Celebration",
    messages: [
      { id: "m6", senderId: "me", text: "Hey Kriz! Confirming your set time for Saturday.", timestamp: "9:00 AM", status: "read" },
      { id: "m7", senderId: "vendor", text: "Sure thing! I'm available from 4pm onwards.", timestamp: "9:15 AM", status: "read" },
      { id: "m8", senderId: "me", text: "Perfect! We'll have you on stage at 5pm.", timestamp: "9:20 AM", status: "read" },
      { id: "m9", senderId: "vendor", text: "See you at the venue at 4pm! 🎧", timestamp: "9:25 AM", status: "read" },
    ],
  },
  {
    id: "chat3",
    name: "Team Weddings",
    avatar: "",
    type: "group",
    lastMessage: "Venue setup is complete ✅",
    lastMessageTime: "3 hours ago",
    unread: 5,
    online: true,
    eventName: "Wedding — Kemi & Tunde",
    participants: ["You", "Chidi Okafor", "Tunde Bello", "Chioma Eze"],
    messages: [
      { id: "m10", senderId: "Chidi", text: "I've confirmed the sound system.", timestamp: "8:00 AM", status: "read" },
      { id: "m11", senderId: "Tunde", text: "Decor team is on site.", timestamp: "8:30 AM", status: "read" },
      { id: "m12", senderId: "Chioma", text: "Guest list is finalized.", timestamp: "9:00 AM", status: "read" },
      { id: "m13", senderId: "me", text: "Great work everyone! Keep it up.", timestamp: "9:30 AM", status: "read" },
      { id: "m14", senderId: "Chidi", text: "Venue setup is complete ✅", timestamp: "10:00 AM", status: "delivered" },
    ],
  },
  {
    id: "chat4",
    name: "LightHouse Decor",
    avatar: "/event20.png",
    type: "vendor",
    lastMessage: "We'll deliver the floral arrangements by 9am.",
    lastMessageTime: "5 hours ago",
    unread: 0,
    online: false,
    lastSeen: "Last seen 6 hours ago",
    eventName: "Wedding — Kemi & Tunde",
    messages: [
      { id: "m15", senderId: "vendor", text: "Hello Adaeze! We're finalizing the decor designs.", timestamp: "Yesterday", status: "read" },
      { id: "m16", senderId: "me", text: "Please share the final mockups when ready.", timestamp: "Yesterday", status: "read" },
      { id: "m17", senderId: "vendor", text: "We'll deliver the floral arrangements by 9am.", timestamp: "Today", status: "read" },
    ],
  },
  {
    id: "chat5",
    name: "SoundWave AV",
    avatar: "/event19.png",
    type: "vendor",
    lastMessage: "Equipment checked and ready for setup.",
    lastMessageTime: "1 day ago",
    unread: 0,
    online: true,
    eventName: "Corporate Gala Dinner",
    messages: [
      { id: "m18", senderId: "vendor", text: "We've received the AV requirements.", timestamp: "Yesterday", status: "read" },
      { id: "m19", senderId: "me", text: "Great! We'll share the event timeline.", timestamp: "Yesterday", status: "read" },
      { id: "m20", senderId: "vendor", text: "Equipment checked and ready for setup.", timestamp: "Yesterday", status: "read" },
    ],
  },
  {
    id: "chat6",
    name: "SnapPro Studios",
    avatar: "/event6.png",
    type: "vendor",
    lastMessage: "Photos will be edited by Monday.",
    lastMessageTime: "2 days ago",
    unread: 0,
    online: false,
    lastSeen: "Last seen 3 days ago",
    eventName: "Corporate Gala Dinner",
    messages: [
      { id: "m21", senderId: "vendor", text: "The photos from the event are ready.", timestamp: "2 days ago", status: "read" },
      { id: "m22", senderId: "me", text: "Can't wait to see them!", timestamp: "2 days ago", status: "read" },
      { id: "m23", senderId: "vendor", text: "Photos will be edited by Monday.", timestamp: "2 days ago", status: "read" },
    ],
  },
];

// ─── Helper Functions ───
const formatTime = (timestamp: string) => {
  return timestamp;
};

const getInitials = (name: string) => {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

const getStatusIcon = (status: MessageStatus) => {
  switch(status) {
    case "sent": return <Check size={14} className="text-[#5A5A5A]" />;
    case "delivered": return <CheckCheck size={14} className="text-[#5A5A5A]" />;
    case "read": return <CheckCheck size={14} className="text-[#4CAF50]" />;
    default: return <Check size={14} className="text-[#5A5A5A]" />;
  }
};

// ─── Main Component ───
export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [isMobileView, setIsMobileView] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // ─── Filter chats ───
  const filteredChats = mockChats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (chat.eventName && chat.eventName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // ─── Scroll to bottom on new message ───
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChat?.messages]);

  // ─── Handle responsive ───
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ─── Handlers ───
  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    toast.success("Message sent");
    setNewMessage("");
  };

  const handleSelectChat = (chat: Chat) => {
    setSelectedChat(chat);
    // Mark as read
    chat.unread = 0;
  };

  const handleBack = () => {
    setSelectedChat(null);
  };

  const handleAttachFile = () => {
    toast.info("File attachment coming soon");
  };

  const handleStartCall = () => {
    toast.info("Call feature coming soon");
  };

  const handleStartVideo = () => {
    toast.info("Video call feature coming soon");
  };

  const handlePinChat = (chat: Chat) => {
    toast.success(`Chat with ${chat.name} pinned`);
  };

  const handleDeleteChat = (chat: Chat) => {
    toast.success(`Chat with ${chat.name} deleted`);
  };

  const handleArchiveChat = (chat: Chat) => {
    toast.success(`Chat with ${chat.name} archived`);
  };

  const handleReportChat = (chat: Chat) => {
    toast.info(`Reporting chat with ${chat.name}`);
  };

  // ─── Render chat list ───
  const renderChatList = () => (
    <div className="flex flex-col h-full">
      {/* Chat List Header */}
      <div className="p-4 border-b border-[#2A2A2A]">
        <h2 className="text-lg font-semibold text-white" style={{ fontFamily: "var(--font-heading)" }}>
          Messages
        </h2>
        <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] focus-within:border-[#C9973A]/50 transition-colors duration-200">
          <Search size={16} className="text-[#5A5A5A] shrink-0" />
          <input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-white placeholder:text-[#5A5A5A] outline-none w-full"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <MessageSquare size={40} className="text-[#2A2A2A] mb-4" />
            <h3 className="text-sm font-semibold text-white mb-1">No messages found</h3>
            <p className="text-xs text-[#5A5A5A]">Try adjusting your search</p>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleSelectChat(chat)}
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-[#1A1A1A] ${
                selectedChat?.id === chat.id ? "bg-[#1A1A1A]" : ""
              }`}
            >
              {/* Avatar */}
              <div className="relative shrink-0">
                {chat.avatar ? (
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-[#2A2A2A]">
                    <Image src={chat.avatar} alt={chat.name} fill className="object-cover" sizes="48px" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                    <span className="text-sm font-bold text-[#C9973A]">{getInitials(chat.name)}</span>
                  </div>
                )}
                {chat.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#4CAF50] border-2 border-[#0A0A0A]" />
                )}
                {chat.unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C9973A] flex items-center justify-center text-[9px] font-bold text-[#0A0A0A]">
                    {chat.unread}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white truncate">{chat.name}</p>
                  <span className="text-[10px] text-[#5A5A5A] shrink-0">{chat.lastMessageTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-xs text-[#5A5A5A] truncate flex-1">{chat.lastMessage}</p>
                  {chat.type === "group" && (
                    <Users size={12} className="text-[#5A5A5A] shrink-0" />
                  )}
                  {chat.type === "vendor" && (
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-[#1A1A1A] text-[#5A5A5A]">Vendor</span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // ─── Render chat view ───
  const renderChatView = () => {
    if (!selectedChat) return null;

    return (
      <div className="flex flex-col h-full">
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2A2A2A] bg-[#0A0A0A]">
          {isMobileView && (
            <button
              onClick={handleBack}
              className="p-1.5 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <ArrowLeft size={18} className="text-[#9A9A9A]" />
            </button>
          )}
          <div className="relative shrink-0">
            {selectedChat.avatar ? (
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#2A2A2A]">
                <Image src={selectedChat.avatar} alt={selectedChat.name} fill className="object-cover" sizes="40px" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                <span className="text-xs font-bold text-[#C9973A]">{getInitials(selectedChat.name)}</span>
              </div>
            )}
            {selectedChat.online && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#4CAF50] border-2 border-[#0A0A0A]" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white">{selectedChat.name}</p>
            <p className="text-[10px] text-[#5A5A5A]">
              {selectedChat.online ? "Online" : selectedChat.lastSeen || ""}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleStartCall}
              className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <Phone size={16} className="text-[#9A9A9A]" />
            </button>
            <button
              onClick={handleStartVideo}
              className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <Video size={16} className="text-[#9A9A9A]" />
            </button>
            <button
              className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <MoreHorizontal size={16} className="text-[#9A9A9A]" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {selectedChat.messages.map((message, index) => {
            const isMe = message.senderId === "me";
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] ${isMe ? "items-end" : "items-start"} flex flex-col`}>
                  {/* Sender name for group chats */}
                  {!isMe && selectedChat.type === "group" && (
                    <p className="text-[10px] text-[#5A5A5A] mb-0.5 ml-2">{message.senderId}</p>
                  )}
                  <div
                    className={`px-4 py-2.5 rounded-2xl ${
                      isMe
                        ? "rounded-tr-sm bg-[#C9973A] text-[#0A0A0A]"
                        : "rounded-tl-sm bg-[#1A1A1A] text-white"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    {message.attachments && message.attachments.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {message.attachments.map((file, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs bg-black/20 rounded-lg px-3 py-1.5">
                            <File size={12} />
                            <span>{file.name}</span>
                            <span className="text-[10px] opacity-60">({file.size})</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5 px-1">
                    <span className="text-[9px] text-[#5A5A5A]">{message.timestamp}</span>
                    {isMe && getStatusIcon(message.status)}
                  </div>
                </div>
              </motion.div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-3 border-t border-[#2A2A2A] bg-[#0A0A0A]">
          <div className="flex items-center gap-2">
            <button
              onClick={handleAttachFile}
              className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <Paperclip size={18} className="text-[#5A5A5A]" />
            </button>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2.5 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200 text-sm"
            />
            <button
              className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors"
            >
              <Smile size={18} className="text-[#5A5A5A]" />
            </button>
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="p-2.5 rounded-xl bg-[#C9973A] text-[#0A0A0A] transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-140px)] max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 h-full rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414]">
        {/* Chat List - hidden on mobile when chat selected */}
        <div className={`${isMobileView && selectedChat ? "hidden" : "block"} md:block md:col-span-1 border-r border-[#2A2A2A] h-full`}>
          {renderChatList()}
        </div>

        {/* Chat View - hidden on mobile when no chat selected */}
        <div className={`${isMobileView && !selectedChat ? "hidden" : "block"} md:block md:col-span-2 h-full`}>
          {selectedChat ? renderChatView() : (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="w-20 h-20 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-4">
                <MessageSquare size={32} className="text-[#2A2A2A]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Your Messages</h3>
              <p className="text-sm text-[#5A5A5A] max-w-sm">
                Select a conversation to start messaging or create a new chat with a vendor or team member.
              </p>
              <button className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}
                onClick={() => toast.info("New chat feature coming soon")}
              >
                <Plus size={16} /> New Message
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}