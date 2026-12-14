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
      className="rounded-[4px] border border-[#E3E3DF] bg-white"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#E3E3DF] p-5 lg:flex-row lg:items-center">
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
                  className={`rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#164E33] bg-[#164E33] text-white"
                      : "border-[#D4D4CE] bg-white text-neutral-700 hover:bg-[#F7F7F5]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-l border-[#ECECE8] pl-3">
            <button
              type="button"
              onClick={() => handleDirectDownload("Excel")}
              className="rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-[#F7F7F5]"
            >
              Download Excel
            </button>
            <button
              type="button"
              onClick={() => handleDirectDownload("CSV")}
              className="rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-[#F7F7F5]"
            >
              Download CSV
            </button>
            <button
              type="button"
              onClick={() => onOpenReportDesign(filteredRecords)}
              className="rounded-[4px] border border-[#164E33] bg-[#EEF7F1] px-3 py-1.5 text-xs font-semibold text-[#164E33] transition-colors hover:bg-[#E1F1E7]"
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
                  ? "border-[#B7DEC7] bg-[#EEF7F1] text-[#164E33]"
                  : row.status === "Late"
                    ? "border-[#F3D59B] bg-[#FEF7E6] text-[#9A5B06]"
                    : "border-[#D9D9D4] bg-[#F3F3F0] text-neutral-700";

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
                      className={`inline-flex items-center rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold ${statusStyle}`}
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
