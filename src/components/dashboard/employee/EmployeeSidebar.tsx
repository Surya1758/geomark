"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Home,
  History,
  User,
  ChevronLeft,
  Building2,
  Bell,
  CreditCard,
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
import { toast } from "sonner";

type View = "dashboard" | "history" | "profile";

interface EmployeeSidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function EmployeeSidebar({
  currentView,
  onViewChange,
}: EmployeeSidebarProps) {
  const { user, organization } = useAuth();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!profileMenuRef.current) return;
      if (!profileMenuRef.current.contains(e.target as Node))
        setProfileMenuOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const navigationItems = [
    { title: "Dashboard", icon: Home, view: "dashboard" as View },
    { title: "Attendance", icon: History, view: "history" as View },
    { title: "Profile", icon: User, view: "profile" as View },
  ];

  return (
    <>
      <Sidebar
        className="border-r border-[rgba(109,93,252,0.08)] bg-white w-64"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {/* Header */}
        <SidebarHeader className="px-5 py-4 border-b border-[rgba(109,93,252,0.08)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] flex items-center justify-center shadow-lg shadow-[#6D5DFC]/20">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-[#111827]">
                  GeoMark
                </span>
                <span className="text-xs text-[#6B7280] font-medium">
                  Employee Portal
                </span>
              </div>
            </div>

            <button
              className="p-1.5 rounded-xl hover:bg-[#F5F3FF] transition-colors duration-200"
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <ChevronLeft className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
        </SidebarHeader>

        {/* Navigation */}
        <SidebarContent className="py-4">
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">
              Navigation
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu className="space-y-1 px-3">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const active = currentView === item.view;
                  return (
                    <SidebarMenuItem key={item.view}>
                      <SidebarMenuButton
                        onClick={() => onViewChange(item.view)}
                        className={`
                          group relative flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all duration-200 w-full
                          ${active ? "bg-[#6D5DFC]/10 text-[#6D5DFC] shadow-sm" : "text-[#6B7280] hover:bg-[#F5F3FF] hover:text-[#6D5DFC]"}
                        `}
                        aria-current={active ? "page" : undefined}
                      >
                        <Icon
                          className={`w-5 h-5 flex-shrink-0 transition-colors duration-200 ${active ? "text-[#6D5DFC]" : "text-[#6B7280] group-hover:text-[#6D5DFC]"}`}
                        />
                        <span
                          className={`text-sm font-medium ${active ? "font-semibold" : ""}`}
                        >
                          {item.title}
                        </span>
                        {active && (
                          <div className="absolute right-0 w-1 h-6 bg-[#6D5DFC] rounded-l-full" />
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Organization Info */}
          <div className="mt-6 px-4">
            <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">
              Organization
            </div>
            <div className="bg-[#FAFAFC] rounded-2xl p-3 border border-[rgba(109,93,252,0.08)] shadow-sm">
              <div className="flex items-start gap-2 mb-2">
                <Building2 className="w-4 h-4 text-[#6D5DFC] mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[#111827] truncate">
                    {organization?.name || "My Organization"}
                  </div>
                  <div className="text-xs text-[#6B7280] truncate">
                    {organization?.orgID || "N/A"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[rgba(109,93,252,0.08)]">
                <span className="text-xs text-[#6B7280]">Role</span>
                <Badge
                  variant="secondary"
                  className="text-xs bg-[#6D5DFC]/10 text-[#6D5DFC] hover:bg-[#6D5DFC]/15 border-0"
                >
                  {user?.role === "admin" ? "Admin" : "Employee"}
                </Badge>
              </div>
            </div>
          </div>
        </SidebarContent>

        {/* Footer - User Profile */}
        <SidebarFooter className="border-t border-[rgba(109,93,252,0.08)] mt-auto p-0">
          <SidebarMenu>
            <SidebarMenuItem>
              <div className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] flex items-center justify-center text-white text-sm font-bold shadow-md shadow-[#6D5DFC]/15">
                      {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-[#111827] truncate">
                      {user?.name || "User"}
                    </div>
                    <div className="text-xs text-[#6B7280] truncate">
                      {user?.email || "No email"}
                    </div>
                  </div>

                  <div className="ml-2 relative" ref={profileMenuRef}>
                    <button
                      aria-haspopup="true"
                      aria-expanded={profileMenuOpen}
                      onClick={() => setProfileMenuOpen((s) => !s)}
                      className="p-1 rounded-full hover:bg-[#F5F3FF] transition-colors duration-200"
                      title="Open account menu"
                    >
                      <ChevronLeft
                        className={`w-4 h-4 transform ${profileMenuOpen ? "rotate-180" : ""} text-[#6B7280] transition-transform duration-200`}
                      />
                    </button>

                    {/* Profile dropdown */}
                    {profileMenuOpen && (
                      <div
                        role="menu"
                        aria-orientation="vertical"
                        className="absolute right-0 bottom-12 w-56 bg-white border border-[rgba(109,93,252,0.08)] rounded-2xl shadow-xl shadow-[#6D5DFC]/5 py-2 z-50"
                      >
                        <button
                          role="menuitem"
                          className="w-full text-left px-4 py-2.5 text-sm text-[#111827] hover:bg-[#F5F3FF] hover:text-[#6D5DFC] flex items-center gap-2 transition-colors duration-200"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            onViewChange("profile");
                          }}
                        >
                          <User className="w-4 h-4 text-[#6B7280]" />
                          Account
                        </button>

                        <button
                          role="menuitem"
                          className="w-full text-left px-4 py-2.5 text-sm text-[#111827] hover:bg-[#F5F3FF] hover:text-[#6D5DFC] flex items-center gap-2 transition-colors duration-200"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            toast("Billing coming soon");
                          }}
                        >
                          <CreditCard className="w-4 h-4 text-[#6B7280]" />
                          Billing
                        </button>

                        <button
                          role="menuitem"
                          className="w-full text-left px-4 py-2.5 text-sm text-[#111827] hover:bg-[#F5F3FF] hover:text-[#6D5DFC] flex items-center gap-2 transition-colors duration-200"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            toast("Notifications coming soon");
                          }}
                        >
                          <Bell className="w-4 h-4 text-[#6B7280]" />
                          Notifications
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick actions */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onViewChange("profile")}
                    className="flex-1 h-9 text-xs font-medium border-[rgba(109,93,252,0.12)] hover:bg-[#F5F3FF] hover:text-[#6D5DFC] hover:border-[#6D5DFC]/20 rounded-xl transition-all duration-200"
                  >
                    <User className="w-4 h-4 mr-1.5" />
                    Profile
                  </Button>

                  {/* logout removed from sidebar: moved to header per request */}
                  <div className="h-9 w-9" aria-hidden />
                </div>
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>
    </>
  );
}
