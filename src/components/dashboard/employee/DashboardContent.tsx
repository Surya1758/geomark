"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import MarkAttendanceCard from "./MarkAttendanceCard";
import TodayStatusCard from "./TodayStatusCard";
import MonthlyStatsGrid from "./MonthlyStatsGrid";
import RecentAttendanceList from "./RecentAttendanceList";

import {
  getTodayAttendance,
  getAttendanceHistory,
  getAttendanceStats,
  getOfficeLocation,
  type AttendanceRecord,
} from "@/lib/firebase/attendance";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { RefreshCw, LogOut } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function DashboardContent() {
  const { user, organization, logout } = useAuth();

  const [todayAttendance, setTodayAttendance] =
    useState<AttendanceRecord | null>(null);
  const [attendanceHistory, setAttendanceHistory] = useState<
    AttendanceRecord[]
  >([]);
  const [stats, setStats] = useState({
    daysPresent: 0,
    totalWorkingDays: 0,
    attendanceRate: 0,
  });

  // Office location state
  const [officeLocation, setOfficeLocation] = useState<{
    latitude: number;
    longitude: number;
  }>({
    latitude: 23.0225,
    longitude: 72.5714,
  });

  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [pollingEnabled, setPollingEnabled] = useState(false);

  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const expectedShiftMinutes =
    (organization as any)?.shiftMinutes ??
    (organization as any)?.settings?.shiftMinutes ??
    9 * 60;

  // ✅ Load office location on mount
  useEffect(() => {
    if (organization?.orgID) {
      getOfficeLocation(organization.orgID)
        .then((loc) => {
          setOfficeLocation(loc);
          console.log("✅ Office location loaded:", loc);
        })
        .catch((err) => {
          console.error("❌ Failed to load office location:", err);
          // Keep default fallback
          setOfficeLocation({
            latitude: 23.0225,
            longitude: 72.5714,
          });
        });
    }
  }, [organization?.orgID]);

  // ✅ FIXED: Load attendance data with better logging
  const loadAttendanceData = useCallback(
    async (opts?: { suppressToast?: boolean }) => {
      if (!user) {
        console.log("⚠️ No user found, skipping attendance load");
        return;
      }

      console.log("🔄 Loading attendance data for user:", user.uid);
      
      try {
        setLoading(true);
        const [today, history, statistics] = await Promise.all([
          getTodayAttendance(user.uid),
          getAttendanceHistory(user.uid),
          getAttendanceStats(user.uid),
        ]);

        console.log("📊 Today's attendance:", today);
        console.log("📈 Stats:", statistics);

        setTodayAttendance(today);
        setAttendanceHistory(history);
        setStats({
          daysPresent: statistics.daysPresent,
          totalWorkingDays: statistics.totalWorkingDays,
          attendanceRate: statistics.attendanceRate,
        });

        setLastUpdated(Date.now());

        if (!opts?.suppressToast) {
          console.log("✅ Attendance data loaded successfully");
        }
      } catch (error: any) {
        console.error("❌ Error loading attendance data:", error);
        if (!opts?.suppressToast) {
          toast.error("Failed to load attendance data");
        }
      } finally {
        setLoading(false);
      }
    },
    [user],
  );

  // Initial load
  useEffect(() => {
    if (user) {
      console.log("🚀 Initial attendance data load");
      loadAttendanceData();
    }
  }, [user, loadAttendanceData]);

  // Listen for custom attendance update events
  useEffect(() => {
    const onUpdated = () => {
      console.log("🔔 Attendance updated event received");
      loadAttendanceData();
    };
    window.addEventListener("attendance:updated", onUpdated);
    return () => window.removeEventListener("attendance:updated", onUpdated);
  }, [loadAttendanceData]);

  // Auto-refresh polling
  useEffect(() => {
    if (!pollingEnabled) return;
    console.log("🔄 Auto-refresh enabled (30s interval)");
    const interval = setInterval(
      () => loadAttendanceData({ suppressToast: true }),
      30_000,
    );
    return () => clearInterval(interval);
  }, [pollingEnabled, loadAttendanceData]);



  const handleManualRefresh = async () => {
    console.log("🔄 Manual refresh triggered");
    await loadAttendanceData();
    toast.success("Dashboard refreshed");
  };

  const handleLogoutConfirm = async () => {
    try {
      setLoggingOut(true);
      await logout();
      toast.success("Logged out successfully");
      setLogoutDialogOpen(false);
    } catch (err: any) {
      console.error("Logout error", err);
      toast.error(err?.message || "Failed to log out");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[rgba(109,93,252,0.08)] bg-white/80 backdrop-blur-sm px-5 sticky top-0 z-10">
          <SidebarTrigger className="text-[#6B7280] hover:text-[#6D5DFC] hover:bg-[#F5F3FF] rounded-xl transition-all duration-200" />
          <div className="mx-2 h-5 border-l border-[rgba(109,93,252,0.12)]" aria-hidden />
          <div className="flex-1 flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h1 className="text-base sm:text-lg font-semibold text-[#111827] truncate">
                Dashboard
              </h1>
              <p className="text-xs text-[#6B7280] hidden sm:block">
                {lastUpdated
                  ? `Last updated ${new Date(lastUpdated).toLocaleTimeString()}`
                  : "Not updated yet"}
              </p>
            </div>

            {/* Action Buttons - Responsive */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Refresh Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleManualRefresh}
                disabled={loading}
                title="Refresh dashboard"
                className="h-9 px-2 sm:px-3 text-[#6B7280] hover:text-[#6D5DFC] hover:bg-[#F5F3FF] rounded-xl"
              >
                <RefreshCw
                  className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                />
                <span className="hidden lg:inline ml-2">Refresh</span>
              </Button>

              {/* Auto-refresh Toggle - Hidden on small screens */}
              <Button
                variant={pollingEnabled ? "secondary" : "outline"}
                size="sm"
                onClick={() => setPollingEnabled((v) => !v)}
                title="Toggle auto-refresh"
                className="hidden md:flex h-9 rounded-xl border-[rgba(109,93,252,0.12)]"
              >
                <span className="text-xs">
                  Auto: {pollingEnabled ? "ON" : "OFF"}
                </span>
              </Button>

              {/* Logout Button - Always Visible */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLogoutDialogOpen(true)}
                className="h-9 px-2 sm:px-3 bg-[#6D5DFC]/5 text-[#6D5DFC] border border-[#6D5DFC]/10 hover:bg-[#6D5DFC]/10 rounded-xl transition-all duration-200"
                aria-label="Logout"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline ml-2">Logout</span>
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4">
          {loading ? (
            <div className="space-y-6">
              <Skeleton className="h-8 w-3/5 mb-2" />
              <div className="grid md:grid-cols-2 gap-6">
                <Skeleton className="h-40" />
                <Skeleton className="h-40" />
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </div>
              <Skeleton className="h-48" />
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-1">
                  Welcome, {user?.name || "User"}!
                </h2>
                <p className="text-sm sm:text-base text-gray-600">
                  Track your attendance and view your records
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* ✅ FIXED: Pass loadAttendanceData as callback */}
                <MarkAttendanceCard
                  todayAttendance={todayAttendance}
                  onMarkAttendance={loadAttendanceData}
                  officeLocation={{
                    lat: officeLocation.latitude,
                    lng: officeLocation.longitude,
                  }}
                  radiusMeters={50}
                />
                <TodayStatusCard
                  todayAttendance={todayAttendance}
                  expectedShiftMinutes={expectedShiftMinutes}
                />
              </div>

              <MonthlyStatsGrid
                stats={stats}
                attendanceHistory={attendanceHistory}
              />

              <RecentAttendanceList
                attendanceHistory={attendanceHistory}
                showViewAll
              />
            </div>
          )}
        </main>
      </SidebarInset>

      {/* Logout Confirmation Dialog */}
      <Dialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl border-[rgba(109,93,252,0.08)] shadow-xl shadow-[#6D5DFC]/5">
          <DialogHeader>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#6D5DFC]/10 flex items-center justify-center flex-shrink-0">
                <LogOut className="w-5 h-5 text-[#6D5DFC]" />
              </div>
              <div className="flex-1">
                <DialogTitle className="text-[#111827]">
                  Sign Out?
                </DialogTitle>
                <DialogDescription className="text-[#6B7280] mt-1">
                  You will need to sign in again to access your account.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
            <Button
              onClick={() => setLogoutDialogOpen(false)}
              disabled={loggingOut}
              variant="outline"
              className="w-full sm:w-auto rounded-xl border-[rgba(109,93,252,0.12)] hover:bg-[#F5F3FF]"
            >
              Cancel
            </Button>
            <button
              onClick={handleLogoutConfirm}
              disabled={loggingOut}
              className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-white rounded-xl bg-gradient-to-r from-[#6D5DFC] to-[#B794F4] shadow-md shadow-[#6D5DFC]/20 hover:shadow-lg hover:shadow-[#6D5DFC]/25 transition-all duration-200 disabled:opacity-60"
            >
              {loggingOut ? (
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Signing out...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Yes, Sign Out
                </span>
              )}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}