"use client";

import { useState } from "react";
import { useToast } from "@/hooks/useToast";
import {
  ATTENDANCE_RECORDS,
  MONTHLY_SUMMARY,
  downloadAttendanceFile,
  type EmployeeProfile,
} from "@/lib/attendance";

const RECENT_DOWNLOADS = [
  {
    id: "dl-1",
    name: "attendx-december-2026-attendance",
    period: "Dec 01 – Dec 14, 2026",
    format: "Excel" as const,
    generated: "2026-12-14 09:15",
  },
  {
    id: "dl-2",
    name: "attendx-november-2026-summary",
    period: "Nov 01 – Nov 30, 2026",
    format: "CSV" as const,
    generated: "2026-12-01 10:02",
  },
];

export function MyReportsView({ employee }: { employee: EmployeeProfile }) {
  const { showToast } = useToast();
  const [template, setTemplate] = useState("Monthly Attendance Summary");
  const [period, setPeriod] = useState("December 2026");
  const [columns, setColumns] = useState({
    checkInOut: true,
    workedHours: true,
    overtime: true,
    status: true,
  });

  const handleDownload = (format: "Excel" | "CSV" | "PDF") => {
    if (format === "PDF") {
      showToast("Prepared PDF report for printing.");
      window.print();
      return;
    }
    downloadAttendanceFile(
      ATTENDANCE_RECORDS,
      `attendx-${period.toLowerCase().replace(/\s+/g, "-")}`,
      format
    );
    showToast(`Downloaded ${template} (${format}).`);
  };

  return (
    <div className="space-y-5">
      {/* 2-Column Report Designer Workspace */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Report Configuration */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-5">
          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            Report Configuration
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Customize template, period, and columns before exporting.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="report-template"
                className="block text-[11px] font-bold uppercase tracking-wide text-slate-500"
              >
                Template
              </label>
              <select
                id="report-template"
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-500 focus:bg-white focus:outline-none"
              >
                <option>Monthly Attendance Summary</option>
                <option>Detailed Timesheet & Overtime</option>
                <option>Punctuality & Leave Audit</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="report-period"
                className="block text-[11px] font-bold uppercase tracking-wide text-slate-500"
              >
                Reporting Period
              </label>
              <select
                id="report-period"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-500 focus:bg-white focus:outline-none"
              >
                <option>December 2026</option>
                <option>November 2026</option>
                <option>Q4 2026</option>
              </select>
            </div>

            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Included Columns
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                {[
                  { key: "checkInOut", label: "Check-In / Out" },
                  { key: "workedHours", label: "Worked Hours" },
                  { key: "overtime", label: "Overtime" },
                  { key: "status", label: "Status" },
                ].map((col) => {
                  const checked = columns[col.key as keyof typeof columns];
                  return (
                    <label
                      key={col.key}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setColumns((prev) => ({
                            ...prev,
                            [col.key]: !prev[col.key as keyof typeof columns],
                          }))
                        }
                        className="h-4 w-4 rounded border-slate-300 text-brand-600 accent-brand-600"
                      />
                      {col.label}
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleDownload("Excel")}
                className="rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white shadow-md shadow-brand-600/25 hover:bg-brand-700"
              >
                Excel
              </button>
              <button
                type="button"
                onClick={() => handleDownload("CSV")}
                className="rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                CSV
              </button>
              <button
                type="button"
                onClick={() => handleDownload("PDF")}
                className="rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                PDF
              </button>
            </div>
          </div>
        </div>

        {/* Right: In-Report Document Preview */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-7">
          <div className="flex items-start justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                In-Report Document Preview
              </p>
              <h2 className="mt-1 text-base font-extrabold text-slate-900">
                {template} — {period}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {employee.name} ({employee.employeeId}) · {employee.department}
              </p>
            </div>
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-700 ring-1 ring-brand-200">
              Live Preview
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-3.5 text-xs ring-1 ring-slate-200/70">
            <div>
              <span className="text-slate-500">Punctuality</span>
              <p className="font-mono font-bold tabular-nums text-emerald-700">
                {MONTHLY_SUMMARY.punctualityRate}%
              </p>
            </div>
            <div>
              <span className="text-slate-500">Hours Logged</span>
              <p className="font-mono font-bold tabular-nums text-slate-900">
                {MONTHLY_SUMMARY.hoursLogged}
              </p>
            </div>
            <div>
              <span className="text-slate-500">Overtime</span>
              <p className="font-mono font-bold tabular-nums text-amber-700">
                {MONTHLY_SUMMARY.approvedOvertime}
              </p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-2 pr-3">Date</th>
                  {columns.checkInOut && <th className="py-2 pr-3">In / Out</th>}
                  {columns.workedHours && <th className="py-2 pr-3">Worked</th>}
                  {columns.overtime && <th className="py-2 pr-3">OT</th>}
                  {columns.status && <th className="py-2">Status</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ATTENDANCE_RECORDS.slice(0, 4).map((row) => (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-900">
                      {row.date}
                    </td>
                    {columns.checkInOut && (
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-600">
                        {row.checkIn} – {row.checkOut}
                      </td>
                    )}
                    {columns.workedHours && (
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-800">
                        {row.workedHours}
                      </td>
                    )}
                    {columns.overtime && (
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-amber-700">
                        {row.overtime}
                      </td>
                    )}
                    {columns.status && (
                      <td className="py-2.5 font-semibold text-slate-700">
                        {row.status}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Recent Downloads Table */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-300/30">
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-sm font-bold text-slate-900">Recent Downloads</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Report</th>
                <th className="px-5 py-3">Period</th>
                <th className="px-5 py-3">Format</th>
                <th className="px-5 py-3">Generated</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {RECENT_DOWNLOADS.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-900">
                    {item.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{item.period}</td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                      {item.format}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-slate-500">
                    {item.generated}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        downloadAttendanceFile(
                          ATTENDANCE_RECORDS,
                          item.name,
                          item.format
                        );
                        showToast(`Downloaded ${item.name} (${item.format}).`);
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
