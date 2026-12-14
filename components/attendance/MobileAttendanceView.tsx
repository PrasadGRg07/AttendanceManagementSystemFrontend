"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/hooks/useToast";
import {
  ATTENDANCE_RECORDS,
  EMPLOYEE_PROFILE,
  MONTHLY_SUMMARY,
  downloadAttendanceFile,
} from "@/lib/attendance";
import { LeaveRequestsView } from "./LeaveRequestsView";
import { MyReportsView } from "./MyReportsView";
import { ShiftScheduleView } from "./ShiftScheduleView";
import type { NavTab } from "./TopNavBar";

type MobileShiftState = "On Time" | "On Break" | "Checked Out";

function formatElapsed(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((u) => String(u).padStart(2, "0")).join(":");
}

const BOTTOM_TABS: { label: string; tab: NavTab }[] = [
  { label: "Check-In", tab: "My Attendance" },
  { label: "Schedule", tab: "Shift Schedule" },
  { label: "Leave", tab: "Leave & Requests" },
  { label: "Reports", tab: "My Reports" },
];

export function MobileAttendanceView({
  activeTab,
  onSelectTab,
}: {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}) {
  const { showToast } = useToast();
  const [shiftState, setShiftState] = useState<MobileShiftState>("On Time");
  const [elapsed, setElapsed] = useState(5 * 3600 + 24 * 60 + 18);
  const [exportBanner, setExportBanner] = useState<string | null>(null);

  useEffect(() => {
    if (shiftState !== "On Time") return;
    const timer = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [shiftState]);

  const handleExport = (format: "Excel" | "CSV") => {
    downloadAttendanceFile(
      ATTENDANCE_RECORDS,
      `shiftgrid-mobile-${format.toLowerCase()}`,
      format
    );
    const ext = format === "Excel" ? ".xlsx" : ".csv";
    setExportBanner(`Exported ${ATTENDANCE_RECORDS.length} logs (${ext})`);
    showToast(`Downloaded ${format} report.`);
  };

  return (
    <div className="min-h-screen bg-[#F6F6F3] pb-20 font-sans text-neutral-900 antialiased md:hidden">
      {/* 1. Compact Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex h-13 items-center justify-between border-b border-[#E3E3DF] bg-white px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-gradient-to-br from-brand-500 to-brand-600 text-xs font-black text-white">
            A
          </div>
          <span className="text-sm font-bold tracking-tight text-neutral-900">
            ShiftGrid
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] px-2 py-0.5 font-mono text-[11px] font-medium text-neutral-700">
            {EMPLOYEE_PROFILE.employeeId}
          </span>
          <div className="flex h-7 w-7 items-center justify-center rounded-[4px] border border-[#D4D4CE] bg-[#F7F7F5] font-mono text-[11px] font-semibold text-neutral-800">
            {EMPLOYEE_PROFILE.initials}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[430px] space-y-3.5 px-4 py-4">
        {activeTab === "My Attendance" && (
          <>
            {/* 2. Live Shift Status Card */}
        <section className="rounded-[4px] border border-[#E3E3DF] bg-white p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h1 className="text-base font-bold tracking-tight text-neutral-900">
                {EMPLOYEE_PROFILE.name}
              </h1>
              <p className="mt-0.5 text-xs text-neutral-500">
                {EMPLOYEE_PROFILE.department} ·{" "}
                <span className="font-mono tabular-nums text-neutral-700">
                  {EMPLOYEE_PROFILE.shiftHours}
                </span>
              </p>
            </div>
            <span
              className={`shrink-0 rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold ${
                shiftState === "On Time"
                  ? "border-[#B7DEC7] bg-[#EEF7F1] text-[#164E33]"
                  : shiftState === "On Break"
                    ? "border-[#F3D59B] bg-[#FEF7E6] text-[#9A5B06]"
                    : "border-[#D9D9D4] bg-[#F3F3F0] text-neutral-700"
              }`}
            >
              {shiftState}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-[4px] border border-[#ECECE8] bg-[#FAFAF8] px-3.5 py-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                Elapsed Today
              </p>
              <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-neutral-900">
                {formatElapsed(elapsed)}
              </p>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-neutral-500">
              Mon, Dec 14
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={shiftState === "Checked Out"}
              onClick={() =>
                setShiftState((s) => (s === "On Break" ? "On Time" : "On Break"))
              }
              className="rounded-[4px] border border-[#F3D59B] bg-[#FEF7E6] py-2.5 text-xs font-semibold text-[#9A5B06] disabled:opacity-45"
            >
              {shiftState === "On Break" ? "Resume Shift" : "Start Break"}
            </button>
            <button
              type="button"
              onClick={() =>
                setShiftState((s) =>
                  s === "Checked Out" ? "On Time" : "Checked Out"
                )
              }
              className="rounded-[4px] border border-[#164E33] bg-[#164E33] py-2.5 text-xs font-semibold text-white"
            >
              {shiftState === "Checked Out" ? "Check In" : "Check Out"}
            </button>
          </div>
        </section>

        {/* 3. 2-Column Summary Row */}
        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-[4px] border border-[#E3E3DF] bg-white p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
              Punctuality (Dec)
            </p>
            <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#164E33]">
              {MONTHLY_SUMMARY.punctualityRate}%
            </p>
          </div>
          <div className="rounded-[4px] border border-[#E3E3DF] bg-white p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
              Hours Logged
            </p>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-mono text-2xl font-bold tabular-nums text-neutral-900">
                {MONTHLY_SUMMARY.hoursLogged}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#B45309]">
                {MONTHLY_SUMMARY.approvedOvertime}
              </span>
            </div>
          </div>
        </section>

        {/* 4. Download My Report Card */}
        <section className="rounded-[4px] border border-[#E3E3DF] bg-white p-4">
          <p className="text-xs font-bold text-neutral-900">
            Download My Report
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleExport("Excel")}
              className="rounded-[4px] border border-[#164E33] bg-[#164E33] py-2 text-xs font-semibold text-white"
            >
              Excel (.xlsx)
            </button>
            <button
              type="button"
              onClick={() => handleExport("CSV")}
              className="rounded-[4px] border border-[#D4D4CE] bg-white py-2 text-xs font-semibold text-neutral-800"
            >
              CSV (.csv)
            </button>
          </div>
          {exportBanner && (
            <p className="mt-2.5 rounded-[4px] border border-[#B7DEC7] bg-[#EEF7F1] px-3 py-1.5 font-mono text-[11px] font-medium text-[#164E33]">
              {exportBanner}
            </p>
          )}
        </section>

        {/* 5. Recent Logs Stacked Mobile Cards */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
            Recent Logs
          </h2>
          {ATTENDANCE_RECORDS.slice(0, 4).map((row) => (
            <div
              key={row.id}
              className="rounded-[4px] border border-[#E3E3DF] bg-white p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tabular-nums text-neutral-900">
                  {row.date} · {row.day}
                </span>
                <span
                  className={`rounded-[4px] border px-2 py-0.5 text-[10px] font-semibold ${
                    row.status === "On Time"
                      ? "border-[#B7DEC7] bg-[#EEF7F1] text-[#164E33]"
                      : row.status === "Late"
                        ? "border-[#F3D59B] bg-[#FEF7E6] text-[#9A5B06]"
                        : "border-[#D9D9D4] bg-[#F3F3F0] text-neutral-700"
                  }`}
                >
                  {row.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-neutral-600">{row.shift}</p>
              <div className="mt-2 flex items-center justify-between border-t border-[#ECECE8] pt-2 font-mono text-[11px] tabular-nums text-neutral-700">
                <span>
                  {row.checkIn} → {row.checkOut}
                </span>
                <span className="font-semibold text-neutral-900">
                  {row.workedHours}
                </span>
              </div>
            </div>
          ))}
        </section>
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

      {/* Sticky 4-Tab Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-[#E3E3DF] bg-white"
      >
        {BOTTOM_TABS.map((item) => {
          const active = activeTab === item.tab;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectTab(item.tab)}
              className={`py-3 text-center text-[11px] font-semibold transition-colors ${
                active
                  ? "border-t-2 border-[#164E33] text-[#164E33]"
                  : "text-neutral-500"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
