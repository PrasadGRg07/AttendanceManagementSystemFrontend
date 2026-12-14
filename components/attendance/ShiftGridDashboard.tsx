"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/hooks/useToast";
import {
  ATTENDANCE_RECORDS,
  EMPLOYEE_PROFILE,
  type AttendanceRecord,
} from "@/lib/attendance";
import { clearStoredSession } from "@/lib/auth";
import { AttendanceLogTable } from "./AttendanceLogTable";
import { LeaveRequestsView } from "./LeaveRequestsView";
import { MobileAttendanceView } from "./MobileAttendanceView";
import { MonthlySummaryRow } from "./MonthlySummaryRow";
import { MyReportsView } from "./MyReportsView";
import { ReportDrawer } from "./ReportDrawer";
import { ShiftScheduleView } from "./ShiftScheduleView";
import { ShiftStatusBanner } from "./ShiftStatusBanner";
import { TopNavBar, type NavTab } from "./TopNavBar";

export function ShiftGridDashboard() {
  const router = useRouter();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<NavTab>("My Attendance");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerRecords, setDrawerRecords] =
    useState<AttendanceRecord[]>(ATTENDANCE_RECORDS);

  const handleSignOut = () => {
    clearStoredSession();
    showToast("Signed out");
    router.push("/");
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
  };

  const handleOpenReportDrawer = (records?: AttendanceRecord[]) => {
    setDrawerRecords(records ?? ATTENDANCE_RECORDS);
    setDrawerOpen(true);
  };

  return (
    <>
      <MobileAttendanceView
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />
      <div className="hidden min-h-screen bg-slate-100 font-sans text-slate-800 antialiased md:block">
      <TopNavBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenReportDrawer={() => handleOpenReportDrawer(ATTENDANCE_RECORDS)}
        onSignOut={handleSignOut}
        initials={EMPLOYEE_PROFILE.initials}
        employeeName={EMPLOYEE_PROFILE.name}
      />

      <main className="mx-auto max-w-[1360px] space-y-5 px-6 py-6">
        {activeTab === "My Attendance" && (
          <>
            <ShiftStatusBanner employee={EMPLOYEE_PROFILE} />
            <MonthlySummaryRow />
            <AttendanceLogTable
              records={ATTENDANCE_RECORDS}
              onOpenReportDesign={(filtered) => handleOpenReportDrawer(filtered)}
            />
          </>
        )}
        {activeTab === "Shift Schedule" && (
          <ShiftScheduleView employee={EMPLOYEE_PROFILE} />
        )}
        {activeTab === "Leave & Requests" && <LeaveRequestsView />}
        {activeTab === "My Reports" && (
          <MyReportsView employee={EMPLOYEE_PROFILE} />
        )}
      </main>

      <ReportDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        employee={EMPLOYEE_PROFILE}
        records={drawerRecords}
      />
      </div>
    </>
  );
}
