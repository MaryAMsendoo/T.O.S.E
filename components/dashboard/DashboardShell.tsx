"use client";

import { useState } from "react";
import { type UserType } from "@/config/dashboardConfig";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";
import SideDrawer from "./SideDrawer";

interface DashboardShellProps {
  userType: UserType;
  pageTitle?: string;
  userName?: string;
  children: React.ReactNode;
}

export default function DashboardShell({
  userType,
  pageTitle,
  userName = "Adaeze",
  children,
}: DashboardShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">

      {/* Sidebar — desktop only */}
      <Sidebar userType={userType} userName={userName} />

      {/* TopBar — all screen sizes */}
      <TopBar
        userType={userType}
        pageTitle={pageTitle}
        userName={userName}
        onMenuClick={() => setDrawerOpen(true)}
      />

      {/* Side Drawer — mobile only */}
      <SideDrawer
        userType={userType}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        userName={userName}
      />

      {/* Main content area */}
      <main
        className="
          pt-[64px]           
          pb-[64px]           
          lg:pb-0             
          lg:pl-[72px]        
          min-h-screen
          transition-all duration-300
        "
      >
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>

      {/* Bottom Nav — mobile only */}
      <BottomNav userType={userType} />
    </div>
  );
}