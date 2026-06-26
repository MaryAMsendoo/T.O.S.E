"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BrainCircuit,
  Send,
  Sparkles,
  Zap,
  Mic,
  Square,
  Plus,
  History,
  Trash2,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  Calendar,
  Users,
  Wallet,
  FileText,
  MessageSquare,
  Clock,
  ArrowRight,
  X,
  Loader2,
  Lightbulb,
  TrendingUp,
  Shield,
  Star,
  Bot,
  User,
  Briefcase,
  Music,
  Building2,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ───
type MessageRole = "user" | "assistant" | "system";

interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  suggestions?: string[];
  actions?: Action[];
}

interface Action {
  label: string;
  icon: React.ElementType;
  action: () => void;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ElementType;
  prompt: string;
  color: string;
}

// ─── Mock Data ───
const quickActions: QuickAction[] = [
  {
    id: "plan",
    label: "Plan an Event",
    icon: Calendar,
    prompt: "Help me plan a wedding for 200 guests on December 15th.",
    color: "#C9973A",
  },
  {
    id: "find",
    label: "Find Vendors",
    icon: Store,
    prompt: "Find 3 verified DJs for my event on November 20th under ₦200K.",
    color: "#3B82F6",
  },
  {
    id: "budget",
    label: "Budget Planning",
    icon: Wallet,
    prompt: "Help me allocate my ₦5,000,000 budget for a corporate event.",
    color: "#4CAF50",
  },
  {
    id: "contract",
    label: "Draft Contract",
    icon: FileText,
    prompt: "Draft a contract for a vendor for my wedding event.",
    color: "#F59E0B",
  },
];

const mockResponses: Record<string, string> = {
  "plan": "I'll help you plan your event. Let me break down what we need to do:\n\n**1. Event Overview**\n- Type: Wedding\n- Guest count: 200\n- Date: December 15th\n\n**2. Key Tasks**\n- [ ] Book a venue\n- [ ] Find a caterer\n- [ ] Hire a photographer\n- [ ] Book entertainment\n- [ ] Send invitations\n\n**3. Timeline**\n- 6 months out: Book venue and major vendors\n- 4 months out: Finalize guest list\n- 3 months out: Send invitations\n- 2 months out: Finalize menu and decor\n- 1 month out: Confirm all vendors\n- 1 week out: Final walkthrough\n\nWould you like me to help you with any specific task?",
  
  "find": "I've found 3 verified DJs that match your criteria:\n\n**🎧 DJ Krizbeatz**\n- Rating: ⭐ 4.9 (28 reviews)\n- Price: ₦180,000\n- Available: November 20th ✅\n- [View Profile →]\n\n**🎧 DJ Baddo**\n- Rating: ⭐ 4.8 (22 reviews)\n- Price: ₦150,000\n- Available: November 20th ✅\n- [View Profile →]\n\n**🎧 DJ Spinall**\n- Rating: ⭐ 4.7 (19 reviews)\n- Price: ₦200,000\n- Available: November 20th ⚠️ (Limited)\n- [View Profile →]\n\nWould you like me to send booking requests to any of these DJs?",
  
  "budget": "Here's a suggested budget breakdown for your ₦5,000,000 corporate event:\n\n**📊 Budget Allocation**\n\n| Category | Amount | % of Budget |\n|----------|--------|-------------|\n| Venue | ₦1,500,000 | 30% |\n| Catering | ₦1,250,000 | 25% |\n| Entertainment | ₦750,000 | 15% |\n| Decor | ₦500,000 | 10% |\n| AV Equipment | ₦400,000 | 8% |\n| Marketing | ₦300,000 | 6% |\n| Contingency | ₦300,000 | 6% |\n\n**⚠️ Recommendations**\n- Consider allocating more to entertainment for better engagement\n- Build a 10-15% contingency buffer\n- Track spending weekly to stay on budget\n\nWould you like me to create a detailed budget tracker?",
  
  "contract": "I'll draft a vendor contract template for you. Here's the structure:\n\n**📄 EVENT VENDOR CONTRACT**\n\n**1. Parties**\n- **Client**: [Your Name/Company]\n- **Vendor**: [Vendor Name]\n\n**2. Event Details**\n- **Event**: [Event Name]\n- **Date**: [Event Date]\n- **Venue**: [Venue Location]\n\n**3. Services**\n- [Description of services]\n- [Scope of work]\n- [Timeline]\n\n**4. Payment Terms**\n- **Total Fee**: ₦[Amount]\n- **Deposit**: 50% due upon signing\n- **Balance**: 50% due 7 days before event\n\n**5. Cancellation Policy**\n- 30+ days notice: Full refund\n- 15-29 days notice: 50% refund\n- Less than 15 days: No refund\n\n**6. Liability**\n- Vendor agrees to maintain liability insurance\n- Client agrees to provide safe working conditions\n\nWould you like me to customize this contract for your specific vendor?",
};

const defaultResponse = "I understand you're asking about that. Let me help you with your request. Could you provide more details about what you're trying to accomplish? I'm here to assist with event planning, vendor management, budgeting, contracts, and more!";

// ─── Helper Functions ───
const getInitials = (name: string) => {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

// ─── Main Component ───
export default function AIPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [conversations] = useState([
    { id: "1", title: "Wedding Planning", date: "Today", preview: "I'll help you plan your wedding..." },
    { id: "2", title: "Vendor Search", date: "Yesterday", preview: "I've found 3 verified DJs..." },
    { id: "3", title: "Budget Discussion", date: "3 days ago", preview: "Here's a suggested budget breakdown..." },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [currentTime, setCurrentTime] = useState("");

  // ─── Set mounted state and welcome message ───
  useEffect(() => {
    setIsMounted(true);
    const now = new Date();
    const timeStr = now.toLocaleTimeString();
    setCurrentTime(timeStr);
    
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "👋 Hello! I'm your AI Chief of Staff. I can help you plan events, find vendors, manage budgets, draft contracts, and more. What would you like to do today?",
        timestamp: timeStr,
        suggestions: [
          "Plan a wedding for 200 guests",
          "Find vendors for my event",
          "Help me with my budget",
          "Draft a vendor contract",
        ],
      },
    ]);
  }, []);

  // ─── Scroll to bottom ───
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // ─── Auto-resize textarea ───
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + "px";
    }
  }, [inputValue]);

  // ─── Handlers ───
  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString();

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue.trim(),
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const now2 = new Date();
      const response = generateResponse(userMessage.content);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: now2.toLocaleTimeString(),
        suggestions: getSuggestions(userMessage.content),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500 + Math.random() * 1000);
  };

  const generateResponse = (input: string): string => {
    const lower = input.toLowerCase();
    
    if (lower.includes("plan") || lower.includes("organize") || lower.includes("arrange")) {
      return mockResponses["plan"];
    }
    if (lower.includes("find") || lower.includes("search") || lower.includes("vendor") || lower.includes("dj")) {
      return mockResponses["find"];
    }
    if (lower.includes("budget") || lower.includes("cost") || lower.includes("money")) {
      return mockResponses["budget"];
    }
    if (lower.includes("contract") || lower.includes("agreement") || lower.includes("legal")) {
      return mockResponses["contract"];
    }
    if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
      return "Hello! 👋 How can I help you today? I can assist with event planning, finding vendors, budgeting, contracts, and more. Just tell me what you need!";
    }
    
    return defaultResponse;
  };

  const getSuggestions = (input: string): string[] => {
    const lower = input.toLowerCase();
    if (lower.includes("plan") || lower.includes("organize")) {
      return ["Book a venue", "Find a caterer", "Hire entertainment", "Send invitations"];
    }
    if (lower.includes("vendor") || lower.includes("find")) {
      return ["Filter by budget", "Check availability", "Read reviews", "Request a quote"];
    }
    if (lower.includes("budget")) {
      return ["View expense breakdown", "Track spending", "Adjust allocation", "Add contingency"];
    }
    return ["Plan an event", "Find vendors", "Create budget", "Draft contract"];
  };

  const handleQuickAction = (prompt: string) => {
    setInputValue(prompt);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard");
  };

  const handleClearConversation = () => {
    const now = new Date();
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "👋 Hello! I'm your AI Chief of Staff. How can I help you today?",
        timestamp: now.toLocaleTimeString(),
        suggestions: [
          "Plan a wedding for 200 guests",
          "Find vendors for my event",
          "Help me with my budget",
          "Draft a vendor contract",
        ],
      },
    ]);
    toast.success("Conversation cleared");
  };

  const handleNewChat = () => {
    handleClearConversation();
    setShowHistory(false);
  };

  const handleLoadConversation = (id: string) => {
    setShowHistory(false);
    toast.success("Conversation loaded");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast.info("Voice recording started...");
      setTimeout(() => {
        setIsRecording(false);
        toast.success("Voice input captured! (Demo)");
      }, 3000);
    }
  };

  // ─── Don't render until mounted ───
  if (!isMounted) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-[#C9973A]/30 border-t-[#C9973A] rounded-full animate-spin" />
          <p className="text-sm text-[#5A5A5A]">Loading AI Assistant...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-[1400px] mx-auto overflow-hidden">
      <div className="flex flex-1 min-h-0 rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#141414]">
        
        {/* ─── Sidebar ─── */}
        <div className="hidden lg:flex lg:flex-col w-[280px] border-r border-[#2A2A2A] h-full flex-shrink-0">
          {/* Sidebar Header - fixed */}
          <div className="p-4 border-b border-[#2A2A2A] flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#C9973A]/20 flex items-center justify-center">
                <BrainCircuit size={18} className="text-[#C9973A]" />
              </div>
              <h2 className="text-sm font-semibold text-white">AI Chief of Staff</h2>
            </div>
          </div>

          {/* Quick Actions - fixed */}
          <div className="p-3 border-b border-[#2A2A2A] flex-shrink-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5A5A5A] mb-2">Quick Actions</p>
            <div className="space-y-1.5">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action.prompt)}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs text-[#9A9A9A] hover:text-white hover:bg-[#1A1A1A] transition-all duration-200"
                >
                  <action.icon size={14} style={{ color: action.color }} />
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Conversations - scrollable */}
          <div className="flex-1 overflow-y-auto p-3 min-h-0">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5A5A5A]">Recent Chats</p>
              <button
                onClick={handleNewChat}
                className="text-xs text-[#C9973A] hover:text-[#E8C56A] transition-colors"
              >
                New Chat
              </button>
            </div>
            <div className="space-y-1">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => handleLoadConversation(conv.id)}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#1A1A1A] transition-all duration-200"
                >
                  <p className="text-sm font-medium text-white truncate">{conv.title}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#5A5A5A] truncate max-w-[150px]">{conv.preview}</p>
                    <span className="text-[9px] text-[#5A5A5A]">{conv.date}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom - fixed */}
          <div className="p-3 border-t border-[#2A2A2A] flex-shrink-0">
            <button
              onClick={handleClearConversation}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs text-[#EF4444] hover:bg-[#EF4444]/10 transition-all duration-200"
            >
              <Trash2 size={14} /> Clear Conversation
            </button>
          </div>
        </div>

        {/* ─── Main Chat Area ─── */}
        <div className="flex-1 flex flex-col min-w-0 h-full">
          {/* Header - fixed */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#2A2A2A] bg-[#0A0A0A] flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#C9973A]/20 flex items-center justify-center flex-shrink-0">
                <BrainCircuit size={16} className="text-[#C9973A]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">AI Chief of Staff</p>
                <p className="text-[10px] text-[#5A5A5A]">Online · Ready to assist</p>
              </div>
              <span className="ml-2 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#4CAF50]/20 border border-[#4CAF50]/30 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50] animate-pulse" />
                <span className="text-[8px] font-medium text-[#4CAF50] hidden sm:inline">Active</span>
              </span>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={handleNewChat}
                className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors"
              >
                <Plus size={16} className="text-[#9A9A9A]" />
              </button>
              <button
                onClick={handleClearConversation}
                className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors"
              >
                <Trash2 size={16} className="text-[#9A9A9A]" />
              </button>
            </div>
          </div>

          {/* Messages - scrollable */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[85%] ${message.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
                  {/* Avatar */}
                  <div className="flex items-center gap-2 mb-1">
                    {message.role === "assistant" && (
                      <div className="w-6 h-6 rounded-full bg-[#C9973A]/20 flex items-center justify-center flex-shrink-0">
                        <Bot size={12} className="text-[#C9973A]" />
                      </div>
                    )}
                    <span className="text-[10px] text-[#5A5A5A]">
                      {message.role === "assistant" ? "AI Chief of Staff" : "You"}
                    </span>
                    {message.role === "user" && (
                      <div className="w-6 h-6 rounded-full bg-[#C9973A] flex items-center justify-center flex-shrink-0">
                        <span className="text-[10px] font-bold text-[#0A0A0A]">A</span>
                      </div>
                    )}
                  </div>

                  {/* Message Content */}
                  <div
                    className={`px-4 py-3 rounded-2xl ${
                      message.role === "user"
                        ? "rounded-tr-sm bg-[#C9973A] text-[#0A0A0A]"
                        : "rounded-tl-sm bg-[#1A1A1A] text-white border border-[#2A2A2A]"
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap leading-relaxed break-words">
                      {message.content}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-1.5 px-1">
                    <span className="text-[9px] text-[#5A5A5A]">{message.timestamp}</span>
                    {message.role === "assistant" && (
                      <button
                        onClick={() => handleCopyMessage(message.content)}
                        className="p-0.5 rounded hover:bg-[#2A2A2A] transition-colors"
                      >
                        <Copy size={12} className="text-[#5A5A5A] hover:text-[#C9973A]" />
                      </button>
                    )}
                  </div>

                  {/* Suggestions */}
                  {message.suggestions && message.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {message.suggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="px-3 py-1.5 rounded-full text-xs border border-[#2A2A2A] text-[#9A9A9A] hover:text-[#C9973A] hover:border-[#C9973A]/40 transition-all duration-200"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-center gap-2 px-4 py-3 rounded-2xl rounded-tl-sm bg-[#1A1A1A] border border-[#2A2A2A]">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#C9973A] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#C9973A] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#C9973A] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="text-xs text-[#5A5A5A]">AI is thinking...</span>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ─── Input Area - fixed ─── */}
          <div className="p-3 border-t border-[#2A2A2A] bg-[#0A0A0A] flex-shrink-0">
            {/* Quick suggestions row */}
            <div className="flex flex-wrap gap-2 mb-3">
              {quickActions.slice(0, 3).map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action.prompt)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-[#2A2A2A] text-[#9A9A9A] hover:text-[#C9973A] hover:border-[#C9973A]/40 transition-all duration-200"
                >
                  <action.icon size={12} style={{ color: action.color }} />
                  {action.label}
                </button>
              ))}
            </div>

            <div className="flex items-end gap-2">
              <button
                onClick={toggleRecording}
                className={`p-2.5 rounded-xl transition-all duration-200 flex-shrink-0 ${
                  isRecording
                    ? "bg-red-500 text-white animate-pulse"
                    : "hover:bg-[#2A2A2A] text-[#5A5A5A]"
                }`}
              >
                <Mic size={18} />
              </button>

              <textarea
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask your AI Chief of Staff anything..."
                className="flex-1 max-h-32 px-4 py-2.5 bg-[#141414] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-[#C9973A] focus:outline-none focus:ring-2 focus:ring-[#C9973A]/20 transition-all duration-200 text-sm resize-none"
                rows={1}
              />

              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 rounded-xl bg-[#C9973A] text-[#0A0A0A] transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
              >
                <Send size={18} />
              </button>
            </div>
            
            {/* Footer */}
            <div className="flex items-center justify-between mt-2">
              <span className="text-[9px] text-[#3A3A3A]">
                T.O.S.E AI may occasionally provide inaccurate information
              </span>
              <span className="text-[9px] text-[#3A3A3A] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]" />
                Powered by T.O.S.E AI
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}