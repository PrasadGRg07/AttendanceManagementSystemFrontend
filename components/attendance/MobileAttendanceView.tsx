"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/useToast";
import {
  ATTENDANCE_RECORDS,
  EMPLOYEE_PROFILE,
  MONTHLY_SUMMARY,
  downloadAttendanceFile,
} from "@/lib/attendance";
import { clearStoredSession } from "@/lib/auth";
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
  const router = useRouter();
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
      `attendx-mobile-${format.toLowerCase()}`,
      format
    );
    const ext = format === "Excel" ? ".xlsx" : ".csv";
    setExportBanner(`Exported ${ATTENDANCE_RECORDS.length} logs (${ext})`);
    showToast(`Downloaded ${format} report.`);
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20 font-sans text-slate-800 antialiased md:hidden">
      {/* 1. Compact Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-xs font-black text-white shadow-md shadow-brand-600/30">
            A
          </div>
          <span className="text-sm font-extrabold tracking-tight text-slate-900">
            AttendX
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
            {EMPLOYEE_PROFILE.employeeId}
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 font-mono text-[11px] font-bold text-brand-700 ring-1 ring-brand-200">
            {EMPLOYEE_PROFILE.initials}
          </div>
          <button
            type="button"
            onClick={() => {
              clearStoredSession();
              showToast("Signed out");
              router.push("/");
            }}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[430px] space-y-4 px-4 py-4">
        {activeTab === "My Attendance" && (
          <>
            {/* 2. Live Shift Status Card */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-300/30">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h1 className="text-base font-extrabold tracking-tight text-slate-900">
                    {EMPLOYEE_PROFILE.name}
                  </h1>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {EMPLOYEE_PROFILE.department} ·{" "}
                    <span className="font-mono tabular-nums text-slate-700">
                      {EMPLOYEE_PROFILE.shiftHours}
                    </span>
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    shiftState === "On Time"
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                      : shiftState === "On Break"
                        ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                        : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  {shiftState}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Elapsed Today
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-extrabold tabular-nums text-slate-900">
                    {formatElapsed(elapsed)}
                  </p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-slate-500">
                  Mon, Dec 14
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={shiftState === "Checked Out"}
                  onClick={() =>
                    setShiftState((s) =>
                      s === "On Break" ? "On Time" : "On Break"
                    )
                  }
                  className="rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-45"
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
                  className={`rounded-xl py-2.5 text-xs font-bold transition ${
                    shiftState === "Checked Out"
                      ? "bg-brand-600 text-white shadow-md shadow-brand-600/25 hover:bg-brand-700"
                      : "bg-amber-50 text-amber-700 ring-1 ring-amber-200 hover:bg-amber-100"
                  }`}
                >
                  {shiftState === "Checked Out" ? "Check In" : "Check Out"}
                </button>
              </div>
            </section>

            {/* 3. 2-Column Summary Row */}
            <section className="grid grid-cols-2 gap-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-300/30">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Punctuality (Dec)
                </p>
                <p className="mt-1.5 font-mono text-2xl font-extrabold tabular-nums text-emerald-700">
                  {MONTHLY_SUMMARY.punctualityRate}%
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-300/30">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Hours Logged
                </p>
                <div className="mt-1.5 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-extrabold tabular-nums text-slate-900">
                    {MONTHLY_SUMMARY.hoursLogged}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-amber-700">
                    {MONTHLY_SUMMARY.approvedOvertime}
                  </span>
                </div>
              </div>
            </section>

            {/* 4. Download My Report Card */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-300/30">
              <p className="text-xs font-bold text-slate-900">
                Download My Report
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleExport("Excel")}
                  className="rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white shadow-md shadow-brand-600/25 hover:bg-brand-700"
                >
                  Excel (.xlsx)
                </button>
                <button
                  type="button"
                  onClick={() => handleExport("CSV")}
                  className="rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  CSV (.csv)
                </button>
              </div>
              {exportBanner && (
                <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 font-mono text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200">
                  {exportBanner}
                </p>
              )}
            </section>

            {/* 5. Recent Logs Stacked Mobile Cards */}
            <section className="space-y-2.5">
              <h2 className="px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                Recent Logs
              </h2>
              {ATTENDANCE_RECORDS.slice(0, 4).map((row) => (
                <div
                  key={row.id}
                  className="rounded-3xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-300/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-900">
                      {row.date} · {row.day}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        row.status === "On Time"
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : row.status === "Late"
                            ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                            : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{row.shift}</p>
                  <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2.5 font-mono text-[11px] tabular-nums text-slate-700">
                    <span>
                      {row.checkIn} → {row.checkOut}
                    </span>
                    <span className="font-semibold text-slate-900">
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
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-slate-200 bg-white/95 backdrop-blur-sm"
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
                  ? "border-t-2 border-brand-600 text-brand-700"
                  : "text-slate-500"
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
