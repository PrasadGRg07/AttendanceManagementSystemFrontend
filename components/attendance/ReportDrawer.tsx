"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useToast } from "@/hooks/useToast";
import {
  downloadAttendanceFile,
  type AttendanceRecord,
  type EmployeeProfile,
} from "@/lib/attendance";

export type ReportFormat = "Excel" | "CSV" | "PDF";

interface ReportDrawerProps {
  open: boolean;
  onClose: () => void;
  employee: EmployeeProfile;
  records: AttendanceRecord[];
}

export function ReportDrawer({
  open,
  onClose,
  employee,
  records,
}: ReportDrawerProps) {
  const { showToast } = useToast();
  const [filename, setFilename] = useState("shiftgrid-december-2026-attendance");
  const [format, setFormat] = useState<ReportFormat>("Excel");

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleExport = (event: FormEvent) => {
    event.preventDefault();
    const cleanName = filename.trim() || "shiftgrid-attendance-report";
    if (format === "PDF") {
      onClose();
      showToast(`Prepared PDF report "${cleanName}.pdf" (${records.length} rows).`);
      window.print();
      return;
    }

    downloadAttendanceFile(records, cleanName, format);
    onClose();
    showToast(`Exported "${cleanName}" as ${format}.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm"
    >
      <aside className="flex h-full w-full max-w-md flex-col justify-between border-l border-slate-200 bg-white shadow-2xl">
        <div className="overflow-y-auto p-6">
          <div className="flex items-center justify-between border-b border-[#ECECE8] pb-4">
            <div>
              <h2
                id="report-drawer-title"
                className="text-base font-bold tracking-tight text-neutral-900"
              >
                In-Report Design & Export
              </h2>
              <p className="mt-0.5 text-xs text-neutral-500">
                Customize filename, output format, and document header.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close report drawer"
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E3E3DF] text-neutral-500 transition-colors hover:bg-[#F7F7F5] hover:text-neutral-900"
            >
              ✕
            </button>
          </div>

          <form
            id="report-export-form"
            onSubmit={handleExport}
            className="mt-5 space-y-5"
          >
            <div>
              <label
                htmlFor="report-filename"
                className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500"
              >
                Filename
              </label>
              <input
                id="report-filename"
                type="text"
                value={filename}
                onChange={(event) => setFilename(event.target.value)}
                className="mt-1.5 w-full rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-2 font-mono text-xs text-neutral-900 focus:border-[#164E33] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Export Format
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(["Excel", "CSV", "PDF"] as const).map((option) => {
                  const selected = format === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormat(option)}
                      className={`rounded-[4px] border py-2 text-xs font-semibold transition-colors ${
                        selected
                          ? "border-[#164E33] bg-[#EEF7F1] text-[#164E33]"
                          : "border-[#D4D4CE] bg-white text-neutral-700 hover:bg-[#F7F7F5]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Document Header Preview
              </span>
              <div className="mt-1.5 rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] p-4">
                <div className="flex items-start justify-between border-b border-[#E3E3DF] pb-3">
                  <div>
                    <p className="text-xs font-bold text-neutral-900">
                      ShiftGrid · Personal Attendance Report
                    </p>
                    <p className="mt-0.5 text-[11px] text-neutral-600">
                      {employee.name} ({employee.employeeId}) ·{" "}
                      {employee.department}
                    </p>
                  </div>
                  <span className="rounded-[4px] border border-[#D4D4CE] bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-neutral-700">
                    {format}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-600">
                  <span>
                    Rows:{" "}
                    <strong className="font-mono text-neutral-900">
                      {records.length}
                    </strong>
                  </span>
                  <span className="font-mono text-neutral-700">
                    {filename.trim() || "shiftgrid-attendance-report"}
                  </span>
                </div>
              </div>
            </div>
          </form>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#ECECE8] bg-[#FAFAF8] p-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[4px] border border-[#D4D4CE] bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:bg-[#F7F7F5]"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="report-export-form"
            className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700"
          >
            {format === "PDF" ? "Print / Save PDF" : `Download ${format}`}
          </button>
        </div>
      </aside>
    </div>
  );
}
