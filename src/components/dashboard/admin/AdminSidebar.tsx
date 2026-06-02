"use client";

import {
  LayoutDashboard,
  Users,
  ClipboardList,
  FileText,
  Building2,
  User,
  Briefcase,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { View } from "./types";

interface AdminSidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  userName: string;
  orgName?: string;
  onLogout: () => void;
}

const NAV_ITEMS: { title: string; icon: any; view: View }[] = [
  { title: "Dashboard", icon: LayoutDashboard, view: "dashboard" },
  { title: "Employees", icon: Users, view: "employees" },
  { title: "Attendance Logs", icon: ClipboardList, view: "attendance" },
  { title: "Reports", icon: FileText, view: "reports" },
  { title: "Organization", icon: Building2, view: "organization" },
];

export default function AdminSidebar({
  currentView,
  onViewChange,
  userName,
  orgName,
}: AdminSidebarProps) {
  return (
    <Sidebar
      className="border-r border-[rgba(109,93,252,0.08)] bg-white w-64"
      style={{ fontFamily: "var(--font-outfit)" }}
    >
      <SidebarHeader className="border-b border-[rgba(109,93,252,0.08)] px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] shadow-lg shadow-[#6D5DFC]/20">
            <Briefcase className="w-5 h-5 text-white" />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold text-[#111827]">GeoMark</span>
            <span className="text-xs text-[#6B7280] font-medium">
              Admin Portal
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 mb-2 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.view;
                return (
                  <SidebarMenuItem key={item.view}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => onViewChange(item.view)}
                      className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all duration-200 w-full
                        ${
                          isActive
                            ? "bg-[#6D5DFC]/10 text-[#6D5DFC] shadow-sm"
                            : "text-[#6B7280] hover:bg-[#F5F3FF] hover:text-[#6D5DFC]"
                        }`}
                    >
                      <Icon
                        className={`w-5 h-5 flex-shrink-0 transition-colors duration-200 ${isActive ? "text-[#6D5DFC]" : "text-[#6B7280] group-hover:text-[#6D5DFC]"}`}
                      />
                      <span
                        className={`text-sm font-medium ${isActive ? "font-semibold" : ""}`}
                      >
                        {item.title}
                      </span>
                      {isActive && (
                        <div className="absolute right-0 w-1 h-6 bg-[#6D5DFC] rounded-l-full" />
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-[rgba(109,93,252,0.08)] p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#F5F3FF] transition-colors duration-200">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] flex items-center justify-center shadow-md shadow-[#6D5DFC]/15">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111827] truncate">
                  {userName}
                </div>
                <div className="text-xs text-[#6B7280] truncate">
                  Administrator
                </div>
                {orgName && (
                  <div className="text-xs text-[#B794F4] truncate mt-0.5 font-medium">
                    {orgName}
                  </div>
                )}
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
