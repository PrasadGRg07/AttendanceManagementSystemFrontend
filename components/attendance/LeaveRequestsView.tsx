"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useToast } from "@/hooks/useToast";

type LeaveStatus = "Pending" | "Approved";

interface LeaveRequest {
  id: string;
  type: "Annual PTO" | "Sick & Wellness" | "Personal Leave";
  dates: string;
  duration: string;
  approver: string;
  status: LeaveStatus;
}

const INITIAL_REQUESTS: LeaveRequest[] = [
  {
    id: "REQ-2048",
    type: "Annual PTO",
    dates: "2026-12-28 → 2026-12-30",
    duration: "3.0d",
    approver: "Maya Lin",
    status: "Pending",
  },
  {
    id: "REQ-2031",
    type: "Sick & Wellness",
    dates: "2026-12-08",
    duration: "1.0d",
    approver: "Maya Lin",
    status: "Approved",
  },
  {
    id: "REQ-1994",
    type: "Annual PTO",
    dates: "2026-11-18 → 2026-11-19",
    duration: "2.0d",
    approver: "Maya Lin",
    status: "Approved",
  },
];

export function LeaveRequestsView() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState<LeaveRequest[]>(INITIAL_REQUESTS);
  const [filter, setFilter] = useState<"All" | LeaveStatus>("All");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [leaveType, setLeaveType] = useState<LeaveRequest["type"]>("Annual PTO");
  const [startDate, setStartDate] = useState("2026-12-22");
  const [endDate, setEndDate] = useState("2026-12-22");
  const [notes, setNotes] = useState("");

  const filteredRequests = useMemo(() => {
    if (filter === "All") return requests;
    return requests.filter((r) => r.status === filter);
  }, [requests, filter]);

  const pendingCount = useMemo(
    () => requests.filter((r) => r.status === "Pending").length,
    [requests]
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextId = `REQ-${2050 + requests.length}`;
    const dates =
      startDate === endDate ? startDate : `${startDate} → ${endDate}`;
    setRequests((prev) => [
      {
        id: nextId,
        type: leaveType,
        dates,
        duration: startDate === endDate ? "1.0d" : "2.0d",
        approver: "Maya Lin",
        status: "Pending",
      },
      ...prev,
    ]);
    setDrawerOpen(false);
    setNotes("");
    showToast(`Submitted ${nextId} for supervisor approval.`);
  };

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            Leave & Requests
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Manage time-off balances and track supervisor approvals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700"
        >
          New Leave Request
        </button>
      </section>

      {/* 3-Card Balance Summary Row */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Annual PTO Remaining
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
            8.5d
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Of <span className="font-mono">14.0d</span> annual allocation
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Sick & Wellness Leave
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
            3.0d
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Of <span className="font-mono">4.0d</span> annual allocation
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Pending Approvals
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-amber-600">
            {pendingCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Awaiting review by Maya Lin
          </p>
        </div>
      </section>

      {/* Request History Table */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-300/30">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-center">
          <h2 className="text-sm font-bold text-slate-900">Request History</h2>
          <div className="flex items-center gap-1.5">
            {(["All", "Pending", "Approved"] as const).map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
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
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Request ID</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Dates</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Approver</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {filteredRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono font-semibold tabular-nums text-slate-900">
                    {req.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-800">
                    {req.type}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono tabular-nums text-slate-700">
                    {req.dates}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono tabular-nums text-slate-800">
                    {req.duration}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                    {req.approver}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        req.status === "Approved"
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                      }`}
                    >
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Slide-Over New Leave Request Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm"
        >
          <aside className="flex h-full w-full max-w-md flex-col justify-between border-l border-slate-200 bg-white shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <h2 className="text-base font-bold text-slate-900">
                  New Leave Request
                </h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <form
                id="leave-request-form"
                onSubmit={handleSubmit}
                className="mt-5 space-y-4"
              >
                <div>
                  <label
                    htmlFor="leave-type"
                    className="block text-[11px] font-bold uppercase tracking-wide text-slate-500"
                  >
                    Leave Type
                  </label>
                  <select
                    id="leave-type"
                    value={leaveType}
                    onChange={(e) =>
                      setLeaveType(e.target.value as LeaveRequest["type"])
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/15"
                  >
                    <option value="Annual PTO">Annual PTO</option>
                    <option value="Sick & Wellness">Sick & Wellness</option>
                    <option value="Personal Leave">Personal Leave</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="leave-start"
                      className="block text-[11px] font-bold uppercase tracking-wide text-slate-500"
                    >
                      Start Date
                    </label>
                    <input
                      id="leave-start"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 font-mono text-xs text-slate-800 focus:border-brand-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="leave-end"
                      className="block text-[11px] font-bold uppercase tracking-wide text-slate-500"
                    >
                      End Date
                    </label>
                    <input
                      id="leave-end"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 font-mono text-xs text-slate-800 focus:border-brand-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="leave-notes"
                    className="block text-[11px] font-bold uppercase tracking-wide text-slate-500"
                  >
                    Supervisor Notes
                  </label>
                  <textarea
                    id="leave-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional handoff or coverage details..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/15"
                  />
                </div>
              </form>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-slate-200 bg-slate-50 p-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="leave-request-form"
                className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-600/25 hover:bg-brand-700"
              >
                Submit Request
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
