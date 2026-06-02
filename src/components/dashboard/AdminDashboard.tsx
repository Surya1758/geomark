"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import { DashboardView } from "@/components/dashboard/admin/DashboardView";
import { EmployeesView } from "@/components/dashboard/admin/EmployeesView";
import { AttendanceLogsView } from "@/components/dashboard/admin/AttendanceLogsView";
import { ReportsView } from "@/components/dashboard/admin/ReportsView";
import { OrganizationView } from "@/components/dashboard/admin/OrganizationView";
import { View } from "@/components/dashboard/admin/types";
import { LogOut, Loader2 } from "lucide-react";

export function AdminDashboard() {
  const { user, logout } = useAuth();
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      toast.success("Logged out successfully");
    } catch (err: any) {
      toast.error(err?.message || "Failed to logout");
    } finally {
      setLoggingOut(false);
    }
  };

  const getViewTitle = () => {
    switch (currentView) {
      case "dashboard":
        return "Dashboard";
      case "employees":
        return "Employees";
      case "attendance":
        return "Attendance Logs";
      case "reports":
        return "Reports";
      case "organization":
        return "Organization";
      default:
        return "Dashboard";
    }
  };

  if (!user) return null;

  return (
    <SidebarProvider>
      <div
        className="flex min-h-screen w-full"
        style={{
          background: "#FAFAFC",
          fontFamily: "var(--font-outfit)",
        }}
      >
        <AdminSidebar
          currentView={currentView}
          onViewChange={setCurrentView}
          userName={user.name}
          onLogout={() => setShowLogoutConfirm(true)}
        />

        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[rgba(109,93,252,0.08)] bg-white/80 backdrop-blur-sm px-5 sticky top-0 z-10">
            <SidebarTrigger className="text-[#6B7280] hover:text-[#6D5DFC] hover:bg-[#F5F3FF] rounded-xl transition-all duration-200" />
            <div className="mx-2 h-5 border-l border-[rgba(109,93,252,0.12)]" />
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-[#111827]">
                {getViewTitle()}
              </h1>
            </div>
          </header>

          <main className="flex-1 p-6">
            {currentView === "dashboard" && <DashboardView />}
            {currentView === "employees" && <EmployeesView />}
            {currentView === "attendance" && <AttendanceLogsView />}
            {currentView === "reports" && <ReportsView />}
            {currentView === "organization" && <OrganizationView />}
          </main>
        </SidebarInset>
      </div>

      <AlertDialog
        open={showLogoutConfirm}
        onOpenChange={setShowLogoutConfirm}
      >
        <AlertDialogContent className="rounded-2xl border-[rgba(109,93,252,0.08)] shadow-xl shadow-[#6D5DFC]/5">
          <AlertDialogHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#6D5DFC]/10 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-[#6D5DFC]" />
              </div>
              <div>
                <AlertDialogTitle className="text-[#111827]">
                  Are you sure you want to logout?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-[#6B7280]">
                  You will need to sign in again to access your admin dashboard.
                </AlertDialogDescription>
              </div>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <button
              onClick={() => setShowLogoutConfirm(false)}
              disabled={loggingOut}
              className="px-5 py-2.5 text-sm font-medium text-[#6B7280] rounded-xl border border-[rgba(109,93,252,0.12)] hover:bg-[#F5F3FF] transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="px-5 py-2.5 text-sm font-medium text-white rounded-xl bg-gradient-to-r from-[#6D5DFC] to-[#B794F4] shadow-md shadow-[#6D5DFC]/20 hover:shadow-lg hover:shadow-[#6D5DFC]/25 transition-all duration-200 disabled:opacity-60"
            >
              {loggingOut ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Logging out...
                </span>
              ) : (
                "Yes, Logout"
              )}
            </button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
}
