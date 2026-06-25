"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { type UserType, dashboardConfigs } from "@/config/dashboardConfig";

interface BottomNavProps {
  userType: UserType;
}

export default function BottomNav({ userType }: BottomNavProps) {
  const pathname = usePathname();
  const config = dashboardConfigs[userType];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-[64px] flex items-center bg-[#0D0D0D]/98 backdrop-blur-md border-t border-[#2A2A2A]">
      <div className="flex items-center justify-around w-full px-2">
        {config.bottomTabs.map((tab) => {
          const isActive = pathname === tab.href || pathname.startsWith(tab.href + "/");
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 flex-1 py-2 rounded-xl transition-all duration-200",
                isActive ? "text-[#D4A843]" : "text-[#5A5A5A] hover:text-[#9A9A9A]"
              )}
            >
              <div className="relative">
                <Icon
                  size={22}
                  className={cn(
                    "transition-all duration-200",
                    isActive ? "text-[#D4A843]" : "text-[#5A5A5A]"
                  )}
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
                {/* Active dot */}
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: "linear-gradient(135deg, #E8C56A, #C9973A)" }}
                  />
                )}
              </div>
              <span className={cn(
                "text-[10px] font-medium transition-colors duration-200",
                isActive ? "text-[#D4A843]" : "text-[#5A5A5A]"
              )}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}