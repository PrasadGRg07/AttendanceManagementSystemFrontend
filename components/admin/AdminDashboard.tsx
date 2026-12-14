"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSession } from "@/hooks/useSession";
import { useToast } from "@/hooks/useToast";
import {
  ADMIN_ATTENDANCE_RECORDS,
  downloadAdminReport,
  type AdminAttendanceStatus,
  type WorkforceGroup,
} from "@/lib/adminAttendance";

type AdminNavTab =
  | "Attendance Logs"
  | "Daily Check-In"
  | "Report Designer"
  | "Shifts & Events";

const NAV_TABS: AdminNavTab[] = [
  "Attendance Logs",
  "Daily Check-In",
  "Report Designer",
  "Shifts & Events",
];

const GROUPS: ("All Teams" | WorkforceGroup)[] = [
  "All Teams",
  "Office & HR",
  "Shift Crews",
  "Training Events",
];

const STATUS_CHIPS: ("All" | AdminAttendanceStatus)[] = [
  "All",
  "On Time",
  "Late",
  "Absent",
  "On Leave",
];

const PAGE_SIZE = 5;

export function AdminDashboard() {
  const router = useRouter();
  const { session, ready, clearSession } = useSession();
  const { showToast } = useToast();

  const [activeNav, setActiveNav] = useState<AdminNavTab>("Attendance Logs");
  const [group, setGroup] = useState<"All Teams" | WorkforceGroup>("All Teams");
  const [statusFilter, setStatusFilter] = useState<
    "All" | AdminAttendanceStatus
  >("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reportFilename, setReportFilename] = useState(
    "shiftgrid-daily-attendance-2026-12-14"
  );
  const [reportFormat, setReportFormat] = useState<"Excel" | "CSV" | "PDF">(
    "Excel"
  );
  const [includeCols, setIncludeCols] = useState({
    team: true,
    timestamps: true,
    overtime: true,
    status: true,
  });

  useEffect(() => {
    if (ready && (!session || session.role !== "admin")) {
      router.replace("/");
    }
  }, [ready, session, router]);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ADMIN_ATTENDANCE_RECORDS.filter((row) => {
      if (group !== "All Teams" && row.group !== group) return false;
      if (statusFilter !== "All" && row.status !== statusFilter) return false;
      if (
        q &&
        !row.employee.toLowerCase().includes(q) &&
        !row.employeeId.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [group, statusFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedRecords = filteredRecords.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const exportTargetRecords = useMemo(() => {
    if (selectedIds.length === 0) return filteredRecords;
    return filteredRecords.filter((r) => selectedIds.includes(r.id));
  }, [filteredRecords, selectedIds]);

  if (!ready || !session || session.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F6F3] text-xs font-medium text-neutral-500">
        Verifying admin access...
      </div>
    );
  }

  const toggleSelectAll = () => {
    const pageIds = pagedRecords.map((r) => r.id);
    const allSelected = pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDrawerExport = (e: FormEvent) => {
    e.preventDefault();
    if (reportFormat === "PDF") {
      setDrawerOpen(false);
      showToast(`Prepared PDF report (${exportTargetRecords.length} rows).`);
      window.print();
      return;
    }
    downloadAdminReport(exportTargetRecords, reportFilename, reportFormat);
    setDrawerOpen(false);
    showToast(
      `Exported ${exportTargetRecords.length} rows as ${reportFormat}.`
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F6F3] font-sans text-neutral-900 antialiased">
      {/* 1. Compact Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E3E3DF] bg-white">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#164E33] text-white">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="2" y="2" width="5" height="5" />
                  <rect x="9" y="2" width="5" height="5" />
                  <rect x="2" y="9" width="5" height="5" />
                  <rect x="9" y="9" width="5" height="5" fill="currentColor" />
                </svg>
              </div>
              <span className="text-[15px] font-bold tracking-tight text-neutral-900">
                ShiftGrid
              </span>
            </div>

            <nav aria-label="Admin Navigation" className="hidden gap-1 md:flex">
              {NAV_TABS.map((tab) => {
                const active = tab === activeNav;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveNav(tab);
                      if (tab === "Report Designer") setDrawerOpen(true);
                    }}
                    className={`rounded-[4px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-[#F3F3F0] text-neutral-900"
                        : "text-neutral-600 hover:bg-[#F7F7F5] hover:text-neutral-900"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="rounded-[4px] border border-[#164E33] bg-[#164E33] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#113D28]"
            >
              Export Report
            </button>
            <div
              title={session.name}
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#D4D4CE] bg-[#F7F7F5] font-mono text-xs font-semibold text-neutral-800"
            >
              HA
            </div>
            <button
              type="button"
              onClick={() => {
                clearSession();
                router.push("/");
              }}
              className="rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-[#F7F7F5]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] space-y-5 px-6 py-6">
        {/* 2. Page Header */}
        <section className="flex flex-col justify-between gap-4 rounded-[4px] border border-[#E3E3DF] bg-white p-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-lg font-bold tracking-tight text-neutral-900">
              Attendance Overview
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#B7DEC7] bg-[#EEF7F1] px-2.5 py-0.5 text-xs font-semibold text-[#164E33]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#164E33]" />
              Live Roster
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] p-0.5">
              {GROUPS.map((g) => {
                const active = g === group;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setGroup(g);
                      setPage(1);
                    }}
                    className={`rounded-[3px] px-3 py-1 text-xs font-medium transition-colors ${
                      active
                        ? "bg-white text-neutral-900"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
            <span className="rounded-[4px] border border-[#E3E3DF] bg-white px-3 py-1.5 font-mono text-xs tabular-nums text-neutral-700">
              Mon, 2026-12-14
            </span>
          </div>
        </section>

        {/* 3. Asymmetric 3-Card Summary Row */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Wide Daily Attendance Rate Card */}
          <div className="rounded-[4px] border border-[#E3E3DF] bg-white p-5 lg:col-span-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Daily Attendance Rate
                </p>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-mono text-3xl font-bold tabular-nums text-neutral-900">
                    88.4%
                  </span>
                  <span className="rounded-[4px] border border-[#B7DEC7] bg-[#EEF7F1] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#164E33]">
                    6 On Time
                  </span>
                </div>
              </div>
              <span className="font-mono text-xs tabular-nums text-neutral-500">
                {ADMIN_ATTENDANCE_RECORDS.length} rostered
              </span>
            </div>

            <div className="mt-5 flex h-2.5 w-full overflow-hidden rounded-[2px] bg-[#EFEFEA]">
              <div style={{ width: "62%" }} className="bg-[#164E33]" />
              <div
                style={{ width: "25%" }}
                className="border-l border-white bg-[#D97706]"
              />
              <div
                style={{ width: "13%" }}
                className="border-l border-white bg-[#B91C1C]"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-6 text-xs">
              <span className="flex items-center gap-2 text-neutral-600">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#164E33]" />
                On Time <strong className="font-mono text-neutral-900">5</strong>
              </span>
              <span className="flex items-center gap-2 text-neutral-600">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#D97706]" />
                Late <strong className="font-mono text-neutral-900">2</strong>
              </span>
              <span className="flex items-center gap-2 text-neutral-600">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#B91C1C]" />
                Absent <strong className="font-mono text-neutral-900">1</strong>
              </span>
            </div>
          </div>

          {/* Avg. Logged Hours Card */}
          <div className="flex flex-col justify-between rounded-[4px] border border-[#E3E3DF] bg-white p-5 lg:col-span-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Avg. Logged Hours
              </p>
              <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-neutral-900">
                08h 32m
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#ECECE8] pt-3">
              <span className="text-xs text-neutral-600">Overtime Flagged</span>
              <span className="rounded-[4px] border border-[#F3D59B] bg-[#FEF7E6] px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#9A5B06]">
                +03h 27m
              </span>
            </div>
          </div>

          {/* Report Export Queue Card */}
          <div className="flex flex-col justify-between rounded-[4px] border border-[#E3E3DF] bg-white p-5 lg:col-span-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Report Export Queue
              </p>
              <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-neutral-900">
                {exportTargetRecords.length}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Rows ready for export
              </p>
            </div>
            <div className="mt-4 flex gap-1.5 border-t border-[#ECECE8] pt-3 font-mono text-[11px] font-semibold text-neutral-700">
              <span className="rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] px-2 py-0.5">
                Excel
              </span>
              <span className="rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] px-2 py-0.5">
                CSV
              </span>
              <span className="rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] px-2 py-0.5">
                PDF
              </span>
            </div>
          </div>
        </section>

        {/* 4. Full-Width Operational Attendance Log Panel */}
        <section className="rounded-[4px] border border-[#E3E3DF] bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E3E3DF] p-5 xl:flex-row xl:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search employee or ID..."
                aria-label="Search employee or ID"
                className="w-60 rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#164E33] focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-1.5">
                {STATUS_CHIPS.map((chip) => {
                  const active = statusFilter === chip;
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        setStatusFilter(chip);
                        setPage(1);
                      }}
                      className={`rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#164E33] bg-[#164E33] text-white"
                          : "border-[#D4D4CE] bg-white text-neutral-700 hover:bg-[#F7F7F5]"
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  downloadAdminReport(
                    exportTargetRecords,
                    reportFilename,
                    "Excel"
                  );
                  showToast(
                    `Downloaded ${exportTargetRecords.length} rows (.xlsx).`
                  );
                }}
                className="rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-[#F7F7F5]"
              >
                Download Excel (.xlsx)
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadAdminReport(
                    exportTargetRecords,
                    reportFilename,
                    "CSV"
                  );
                  showToast(
                    `Downloaded ${exportTargetRecords.length} rows (.csv).`
                  );
                }}
                className="rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-[#F7F7F5]"
              >
                Download CSV
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="rounded-[4px] border border-[#164E33] bg-[#EEF7F1] px-3 py-1.5 text-xs font-semibold text-[#164E33] hover:bg-[#E1F1E7]"
              >
                In-Report Design
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E3E3DF] bg-[#FAFAF8] text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  <th className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      aria-label="Select all rows on page"
                      checked={
                        pagedRecords.length > 0 &&
                        pagedRecords.every((r) => selectedIds.includes(r.id))
                      }
                      onChange={toggleSelectAll}
                      className="h-3.5 w-3.5 rounded-[2px] border-[#D4D4CE] accent-[#164E33]"
                    />
                  </th>
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Team / Shift</th>
                  <th className="px-4 py-3">Check-In</th>
                  <th className="px-4 py-3">Check-Out</th>
                  <th className="px-4 py-3">Duration</th>
                  <th className="px-4 py-3">Overtime</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECECE8] text-[13px]">
                {pagedRecords.map((row) => {
                  const isOvertime = row.overtime.startsWith("+");
                  const statusStyle =
                    row.status === "On Time"
                      ? "border-[#B7DEC7] bg-[#EEF7F1] text-[#164E33]"
                      : row.status === "Late"
                        ? "border-[#F3D59B] bg-[#FEF7E6] text-[#9A5B06]"
                        : row.status === "Absent"
                          ? "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]"
                          : "border-[#D9D9D4] bg-[#F3F3F0] text-neutral-700";

                  return (
                    <tr key={row.id} className="hover:bg-[#FAFAF8]">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          aria-label={`Select ${row.employee}`}
                          checked={selectedIds.includes(row.id)}
                          onChange={() => toggleRow(row.id)}
                          className="h-3.5 w-3.5 rounded-[2px] border-[#D4D4CE] accent-[#164E33]"
                        />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-semibold text-neutral-900">
                        {row.employee}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-neutral-600">
                        {row.employeeId}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-neutral-700">
                        {row.team}{" "}
                        <span className="font-mono text-xs text-neutral-400">
                          ({row.shift})
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-neutral-800">
                        {row.checkIn}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-neutral-800">
                        {row.checkOut}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono font-medium tabular-nums text-neutral-900">
                        {row.duration}
                      </td>
                      <td
                        className={`whitespace-nowrap px-4 py-3 font-mono tabular-nums ${
                          isOvertime
                            ? "font-semibold text-[#B45309]"
                            : "text-neutral-500"
                        }`}
                      >
                        {row.overtime}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold ${statusStyle}`}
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

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-[#E3E3DF] px-5 py-3 text-xs text-neutral-600">
            <span>
              Page{" "}
              <strong className="font-mono text-neutral-900">{safePage}</strong>{" "}
              of{" "}
              <strong className="font-mono text-neutral-900">
                {totalPages}
              </strong>{" "}
              ·{" "}
              <span className="font-mono">{filteredRecords.length}</span>{" "}
              records
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1 font-semibold text-neutral-700 hover:bg-[#F7F7F5] disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-[4px] border border-[#D4D4CE] bg-white px-3 py-1 font-semibold text-neutral-700 hover:bg-[#F7F7F5] disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Slide-Over Report Customization Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
          className="fixed inset-0 z-50 flex justify-end bg-neutral-900/25"
        >
          <aside className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#E3E3DF] bg-white">
            <div className="overflow-y-auto p-6">
              <div className="flex items-center justify-between border-b border-[#ECECE8] pb-4">
                <div>
                  <h2 className="text-base font-bold text-neutral-900">
                    In-Report Design & Export
                  </h2>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    Customize filename, format, and included columns.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E3E3DF] text-neutral-500 hover:bg-[#F7F7F5]"
                >
                  ✕
                </button>
              </div>

              <form
                id="admin-report-form"
                onSubmit={handleDrawerExport}
                className="mt-5 space-y-5"
              >
                <div>
                  <label
                    htmlFor="admin-filename"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500"
                  >
                    Filename
                  </label>
                  <input
                    id="admin-filename"
                    type="text"
                    value={reportFilename}
                    onChange={(e) => setReportFilename(e.target.value)}
                    className="mt-1.5 w-full rounded-[4px] border border-[#D4D4CE] px-3 py-2 font-mono text-xs text-neutral-900 focus:border-[#164E33] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Export Format
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {(["Excel", "CSV", "PDF"] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setReportFormat(fmt)}
                        className={`rounded-[4px] border py-2 text-xs font-semibold ${
                          reportFormat === fmt
                            ? "border-[#164E33] bg-[#EEF7F1] text-[#164E33]"
                            : "border-[#D4D4CE] bg-white text-neutral-700 hover:bg-[#F7F7F5]"
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Included Columns
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-neutral-700">
                    {[
                      { key: "team", label: "Team / Shift" },
                      { key: "timestamps", label: "Check-In / Out" },
                      { key: "overtime", label: "Overtime" },
                      { key: "status", label: "Status" },
                    ].map((col) => {
                      const checked =
                        includeCols[col.key as keyof typeof includeCols];
                      return (
                        <label
                          key={col.key}
                          className="flex items-center gap-2 rounded-[4px] border border-[#E3E3DF] bg-[#FAFAF8] px-3 py-2"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setIncludeCols((prev) => ({
                                ...prev,
                                [col.key]:
                                  !prev[col.key as keyof typeof includeCols],
                              }))
                            }
                            className="h-3.5 w-3.5 accent-[#164E33]"
                          />
                          {col.label}
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Live Report Header Preview
                  </span>
                  <div className="mt-1.5 rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] p-4 text-xs">
                    <div className="flex items-start justify-between border-b border-[#E3E3DF] pb-3">
                      <div>
                        <p className="font-bold text-neutral-900">
                          ShiftGrid · Manager Attendance Export
                        </p>
                        <p className="mt-0.5 text-[11px] text-neutral-600">
                          Group: {group} · Status: {statusFilter}
                        </p>
                      </div>
                      <span className="rounded-[4px] border border-[#D4D4CE] bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold">
                        {reportFormat}
                      </span>
                    </div>
                    <p className="mt-2.5 font-mono text-[11px] text-neutral-600">
                      {exportTargetRecords.length} rows · {reportFilename}
                    </p>
                  </div>
                </div>
              </form>
            </div>

            <div className="flex justify-end gap-2 border-t border-[#ECECE8] bg-[#FAFAF8] p-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-[4px] border border-[#D4D4CE] bg-white px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-[#F7F7F5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="admin-report-form"
                className="rounded-[4px] border border-[#164E33] bg-[#164E33] px-4 py-2 text-xs font-semibold text-white hover:bg-[#113D28]"
              >
                {reportFormat === "PDF"
                  ? "Print / Save PDF"
                  : `Download ${reportFormat}`}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
