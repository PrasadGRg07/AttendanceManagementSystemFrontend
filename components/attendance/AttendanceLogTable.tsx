"use client";

import { useMemo, useState } from "react";
import { useToast } from "@/hooks/useToast";
import {
  downloadAttendanceFile,
  type AttendanceRecord,
  type AttendanceStatus,
} from "@/lib/attendance";

type FilterOption = "All" | AttendanceStatus;

const FILTER_OPTIONS: FilterOption[] = ["All", "On Time", "Late", "On Leave"];

interface AttendanceLogTableProps {
  records: AttendanceRecord[];
  onOpenReportDesign: (filteredRecords: AttendanceRecord[]) => void;
}

export function AttendanceLogTable({
  records,
  onOpenReportDesign,
}: AttendanceLogTableProps) {
  const { showToast } = useToast();
  const [filter, setFilter] = useState<FilterOption>("All");

  const filteredRecords = useMemo(() => {
    if (filter === "All") return records;
    return records.filter((item) => item.status === filter);
  }, [records, filter]);

  const handleDirectDownload = (format: "Excel" | "CSV") => {
    downloadAttendanceFile(
      filteredRecords,
      `shiftgrid-attendance-${filter.toLowerCase().replace(/\s+/g, "-")}`,
      format
    );
    showToast(`Downloaded ${filteredRecords.length} rows as ${format}.`);
  };

  return (
    <section
      aria-label="Personal Attendance Log"
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-300/30"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-6 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-sm font-bold tracking-tight text-neutral-900">
            Personal Attendance Log
          </h2>
          <p className="mt-0.5 text-xs text-neutral-500">
            Showing{" "}
            <span className="font-mono tabular-nums font-medium text-neutral-700">
              {filteredRecords.length}
            </span>{" "}
            of{" "}
            <span className="font-mono tabular-nums font-medium text-neutral-700">
              {records.length}
            </span>{" "}
            recorded shifts
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter by status"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-brand-600 text-white shadow-sm shadow-brand-600/25"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-l border-slate-200 pl-3">
            <button
              type="button"
              onClick={() => handleDirectDownload("Excel")}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Download Excel
            </button>
            <button
              type="button"
              onClick={() => handleDirectDownload("CSV")}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Download CSV
            </button>
            <button
              type="button"
              onClick={() => onOpenReportDesign(filteredRecords)}
              className="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-100"
            >
              In-Report Design
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E3E3DF] bg-[#FAFAF8] text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Session / Shift</th>
              <th className="px-5 py-3">Check-In</th>
              <th className="px-5 py-3">Check-Out</th>
              <th className="px-5 py-3">Worked Hours</th>
              <th className="px-5 py-3">Overtime</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECECE8] text-[13px]">
            {filteredRecords.map((row) => {
              const hasOvertime = row.overtime.startsWith("+");
              const statusStyle =
                row.status === "On Time"
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                  : row.status === "Late"
                    ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                    : "bg-slate-100 text-slate-600 ring-1 ring-slate-200";

              return (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-[#FAFAF8]"
                >
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span className="font-mono font-medium tabular-nums text-neutral-900">
                      {row.date}
                    </span>
                    <span className="ml-2 text-xs text-neutral-500">
                      {row.day}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-neutral-700">
                    {row.shift}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono tabular-nums text-neutral-800">
                    {row.checkIn}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono tabular-nums text-neutral-800">
                    {row.checkOut}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono font-medium tabular-nums text-neutral-900">
                    {row.workedHours}
                  </td>
                  <td
                    className={`whitespace-nowrap px-5 py-3.5 font-mono tabular-nums ${
                      hasOvertime
                        ? "font-semibold text-[#B45309]"
                        : "text-neutral-500"
                    }`}
                  >
                    {row.overtime}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
