import {
  LayoutDashboard,
  Calendar,
  Store,
  CheckSquare,
  CreditCard,
  BookOpen,
  Music,
  FileText,
  DollarSign,
  ShoppingBag,
  Receipt,
  Home,
  Search,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  BrainCircuit,
  Bell,
  FolderKanban,
  Wallet,
  MessageSquare,
  Shield,
  Building2,
  ClipboardList,
} from "lucide-react";

export type UserType =
  | "planner"
  | "artist"
  | "vendor"
  | "venue"
  | "buyer"
  | "enterprise";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

export interface DashboardConfig {
  userType: UserType;
  label: string;
  bottomTabs: NavItem[];
  sidebarLinks: NavItem[];
}

export const dashboardConfigs: Record<UserType, DashboardConfig> = {
  planner: {
    userType: "planner",
    label: "Event Planner",
    bottomTabs: [
      { label: "Home", href: "/planner/dashboard", icon: LayoutDashboard },
      { label: "Events", href: "/planner/events", icon: Calendar },
      { label: "Vendors", href: "/planner/vendors", icon: Store },
      { label: "Tasks", href: "/planner/tasks", icon: CheckSquare },
      { label: "Payments", href: "/planner/payments", icon: CreditCard },
    ],
    sidebarLinks: [
      { label: "Dashboard", href: "/planner/dashboard", icon: LayoutDashboard },
      { label: "Events", href: "/planner/events", icon: Calendar },
      { label: "Vendors", href: "/planner/vendors", icon: Store },
      { label: "Tasks", href: "/planner/tasks", icon: CheckSquare },
      { label: "Payments", href: "/planner/payments", icon: CreditCard },
      { label: "Contracts", href: "/planner/contracts", icon: FileText },
      { label: "Messages", href: "/planner/messages", icon: MessageSquare },
      { label: "AI Chief of Staff", href: "/planner/ai", icon: BrainCircuit },
      { label: "Analytics", href: "/planner/analytics", icon: BarChart3 },
    ],
  },

  artist: {
    userType: "artist",
    label: "Artist",
    bottomTabs: [
      { label: "Home", href: "/artist/dashboard", icon: LayoutDashboard },
      { label: "Bookings", href: "/artist/bookings", icon: BookOpen },
      { label: "Schedule", href: "/artist/schedule", icon: Calendar },
      { label: "Contracts", href: "/artist/contracts", icon: FileText },
      { label: "Earnings", href: "/artist/earnings", icon: DollarSign },
    ],
    sidebarLinks: [
      { label: "Dashboard", href: "/artist/dashboard", icon: LayoutDashboard },
      { label: "Bookings", href: "/artist/bookings", icon: BookOpen },
      { label: "Schedule", href: "/artist/schedule", icon: Calendar },
      { label: "Contracts", href: "/artist/contracts", icon: FileText },
      { label: "Earnings", href: "/artist/earnings", icon: DollarSign },
      { label: "Portfolio", href: "/artist/portfolio", icon: Music },
      { label: "Messages", href: "/artist/messages", icon: MessageSquare },
      { label: "AI Chief of Staff", href: "/artist/ai", icon: BrainCircuit },
      { label: "Analytics", href: "/artist/analytics", icon: BarChart3 },
    ],
  },

  vendor: {
    userType: "vendor",
    label: "Vendor",
    bottomTabs: [
      { label: "Home", href: "/vendor/dashboard", icon: LayoutDashboard },
      { label: "Orders", href: "/vendor/orders", icon: ShoppingBag },
      { label: "Listings", href: "/vendor/listings", icon: Store },
      { label: "Invoices", href: "/vendor/invoices", icon: Receipt },
      { label: "Earnings", href: "/vendor/earnings", icon: DollarSign },
    ],
    sidebarLinks: [
      { label: "Dashboard", href: "/vendor/dashboard", icon: LayoutDashboard },
      { label: "Orders", href: "/vendor/orders", icon: ShoppingBag },
      { label: "Listings", href: "/vendor/listings", icon: Store },
      { label: "Invoices", href: "/vendor/invoices", icon: Receipt },
      { label: "Earnings", href: "/vendor/earnings", icon: DollarSign },
      { label: "Contracts", href: "/vendor/contracts", icon: FileText },
      { label: "Messages", href: "/vendor/messages", icon: MessageSquare },
      { label: "AI Chief of Staff", href: "/vendor/ai", icon: BrainCircuit },
      { label: "Analytics", href: "/vendor/analytics", icon: BarChart3 },
    ],
  },

  venue: {
    userType: "venue",
    label: "Venue Owner",
    bottomTabs: [
      { label: "Home", href: "/venue/dashboard", icon: LayoutDashboard },
      { label: "Bookings", href: "/venue/bookings", icon: BookOpen },
      { label: "Calendar", href: "/venue/calendar", icon: Calendar },
      { label: "Contracts", href: "/venue/contracts", icon: FileText },
      { label: "Earnings", href: "/venue/earnings", icon: DollarSign },
    ],
    sidebarLinks: [
      { label: "Dashboard", href: "/venue/dashboard", icon: LayoutDashboard },
      { label: "Bookings", href: "/venue/bookings", icon: BookOpen },
      { label: "Calendar", href: "/venue/calendar", icon: Calendar },
      { label: "Contracts", href: "/venue/contracts", icon: FileText },
      { label: "Earnings", href: "/venue/earnings", icon: DollarSign },
      { label: "Listings", href: "/venue/listings", icon: Building2 },
      { label: "Messages", href: "/venue/messages", icon: MessageSquare },
      { label: "AI Chief of Staff", href: "/venue/ai", icon: BrainCircuit },
      { label: "Analytics", href: "/venue/analytics", icon: BarChart3 },
    ],
  },

  buyer: {
    userType: "buyer",
    label: "Buyer",
    bottomTabs: [
      { label: "Home", href: "/buyer/dashboard", icon: Home },
      { label: "Discover", href: "/buyer/discover", icon: Search },
      { label: "Bookings", href: "/buyer/bookings", icon: BookOpen },
      { label: "Payments", href: "/buyer/payments", icon: CreditCard },
      { label: "Support", href: "/buyer/support", icon: Shield },
    ],
    sidebarLinks: [
      { label: "Dashboard", href: "/buyer/dashboard", icon: LayoutDashboard },
      { label: "Discover", href: "/buyer/discover", icon: Search },
      { label: "Bookings", href: "/buyer/bookings", icon: BookOpen },
      { label: "Payments", href: "/buyer/payments", icon: CreditCard },
      { label: "Contracts", href: "/buyer/contracts", icon: FileText },
      { label: "Messages", href: "/buyer/messages", icon: MessageSquare },
      { label: "AI Chief of Staff", href: "/buyer/ai", icon: BrainCircuit },
      { label: "Support", href: "/buyer/support", icon: Shield },
    ],
  },

  enterprise: {
    userType: "enterprise",
    label: "Enterprise",
    bottomTabs: [
      { label: "Home", href: "/enterprise/dashboard", icon: LayoutDashboard },
      { label: "Projects", href: "/enterprise/projects", icon: FolderKanban },
      { label: "Team", href: "/enterprise/team", icon: Users },
      { label: "Analytics", href: "/enterprise/analytics", icon: BarChart3 },
      { label: "Payments", href: "/enterprise/payments", icon: Wallet },
    ],
    sidebarLinks: [
      { label: "Dashboard", href: "/enterprise/dashboard", icon: LayoutDashboard },
      { label: "Projects", href: "/enterprise/projects", icon: FolderKanban },
      { label: "Team", href: "/enterprise/team", icon: Users },
      { label: "Analytics", href: "/enterprise/analytics", icon: BarChart3 },
      { label: "Payments", href: "/enterprise/payments", icon: Wallet },
      { label: "Contracts", href: "/enterprise/contracts", icon: FileText },
      { label: "Listings", href: "/enterprise/listings", icon: ClipboardList },
      { label: "Messages", href: "/enterprise/messages", icon: MessageSquare },
      { label: "AI Chief of Staff", href: "/enterprise/ai", icon: BrainCircuit },
    ],
  },
};

// Shared bottom links for all sidebars
export const sharedBottomLinks: NavItem[] = [
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Help", href: "/help", icon: HelpCircle },
];