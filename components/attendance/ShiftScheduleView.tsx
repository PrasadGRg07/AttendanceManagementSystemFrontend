"use client";

import { useState } from "react";
import { useToast } from "@/hooks/useToast";
import { downloadAttendanceFile, ATTENDANCE_RECORDS, type EmployeeProfile } from "@/lib/attendance";

interface RosterDay {
  day: string;
  date: string;
  session: string;
  hours: string;
  location: string;
  duration: string;
  status: "Scheduled" | "Training" | "Rest Day";
  isToday?: boolean;
}

const WEEKS: { label: string; roster: RosterDay[] }[] = [
  {
    label: "Dec 14 – Dec 20, 2026",
    roster: [
      {
        day: "Mon",
        date: "2026-12-14",
        session: "Morning Operations Shift",
        hours: "09:00 – 18:00",
        location: "HQ · Gate A",
        duration: "08h 00m",
        status: "Scheduled",
        isToday: true,
      },
      {
        day: "Tue",
        date: "2026-12-15",
        session: "Morning Operations Shift",
        hours: "09:00 – 18:00",
        location: "HQ · Gate A",
        duration: "08h 00m",
        status: "Scheduled",
      },
      {
        day: "Wed",
        date: "2026-12-16",
        session: "Safety & Access Control Workshop",
        hours: "10:00 – 13:00",
        location: "Training Room B",
        duration: "03h 00m",
        status: "Training",
      },
      {
        day: "Thu",
        date: "2026-12-17",
        session: "Morning Operations Shift",
        hours: "09:00 – 18:00",
        location: "Remote · Dispatch",
        duration: "08h 00m",
        status: "Scheduled",
      },
      {
        day: "Fri",
        date: "2026-12-18",
        session: "Morning Operations Shift",
        hours: "09:00 – 18:00",
        location: "HQ · Gate A",
        duration: "08h 00m",
        status: "Scheduled",
      },
      {
        day: "Sat",
        date: "2026-12-19",
        session: "Weekly Rest",
        hours: "—",
        location: "—",
        duration: "00h 00m",
        status: "Rest Day",
      },
      {
        day: "Sun",
        date: "2026-12-20",
        session: "Weekly Rest",
        hours: "—",
        location: "—",
        duration: "00h 00m",
        status: "Rest Day",
      },
    ],
  },
  {
    label: "Dec 21 – Dec 27, 2026",
    roster: [
      {
        day: "Mon",
        date: "2026-12-21",
        session: "Morning Operations Shift",
        hours: "09:00 – 18:00",
        location: "HQ · Gate A",
        duration: "08h 00m",
        status: "Scheduled",
      },
      {
        day: "Tue",
        date: "2026-12-22",
        session: "Morning Operations Shift",
        hours: "09:00 – 18:00",
        location: "Remote · Dispatch",
        duration: "08h 00m",
        status: "Scheduled",
      },
      {
        day: "Wed",
        date: "2026-12-23",
        session: "Morning Operations Shift",
        hours: "09:00 – 18:00",
        location: "HQ · Gate A",
        duration: "08h 00m",
        status: "Scheduled",
      },
      {
        day: "Thu",
        date: "2026-12-24",
        session: "Year-End Compliance Briefing",
        hours: "09:30 – 12:30",
        location: "HQ · Auditorium",
        duration: "03h 00m",
        status: "Training",
      },
      {
        day: "Fri",
        date: "2026-12-25",
        session: "Public Holiday",
        hours: "—",
        location: "—",
        duration: "00h 00m",
        status: "Rest Day",
      },
      {
        day: "Sat",
        date: "2026-12-26",
        session: "Weekly Rest",
        hours: "—",
        location: "—",
        duration: "00h 00m",
        status: "Rest Day",
      },
      {
        day: "Sun",
        date: "2026-12-27",
        session: "Weekly Rest",
        hours: "—",
        location: "—",
        duration: "00h 00m",
        status: "Rest Day",
      },
    ],
  },
];

export function ShiftScheduleView({ employee }: { employee: EmployeeProfile }) {
  const { showToast } = useToast();
  const [weekIdx, setWeekIdx] = useState(0);
  const currentWeek = WEEKS[weekIdx];

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            Shift Schedule
          </h1>
          <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
            {employee.employeeId}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/70 p-1">
            <button
              type="button"
              disabled={weekIdx === 0}
              onClick={() => setWeekIdx((prev) => Math.max(0, prev - 1))}
              aria-label="Previous week"
              className="rounded-lg px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-white disabled:opacity-40"
            >
              ←
            </button>
            <span className="px-3 font-mono text-xs font-semibold tabular-nums text-slate-800">
              {currentWeek.label}
            </span>
            <button
              type="button"
              disabled={weekIdx === WEEKS.length - 1}
              onClick={() =>
                setWeekIdx((prev) => Math.min(WEEKS.length - 1, prev + 1))
              }
              aria-label="Next week"
              className="rounded-lg px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-white disabled:opacity-40"
            >
              →
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              showToast("Shift swap request form opened for supervisor review.")
            }
            className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700"
          >
            Request Shift Swap
          </button>
        </div>
      </section>

      {/* Asymmetric 3-Card Weekly Summary Row */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Weekly Scheduled Hours
          </p>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-mono text-3xl font-extrabold tabular-nums text-slate-900">
              35.0h
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              Standard Window: {employee.shiftHours}
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Supervisor:{" "}
            <span className="font-semibold text-slate-800">Maya Lin</span> ·{" "}
            {employee.department}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Work Mode Split
            </p>
            <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
              4 / 1
            </p>
          </div>
          <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
            <span className="font-semibold text-slate-900">4</span> Office ·{" "}
            <span className="font-semibold text-slate-900">1</span> Remote day
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Training Sessions
            </p>
            <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
              1
            </p>
          </div>
          <div className="mt-3 border-t border-slate-100 pt-3">
            <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
              Wed · Safety Workshop
            </span>
          </div>
        </div>
      </section>

      {/* Weekly Roster Table */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-300/30">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Weekly Roster</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Scheduled workdays, training events, and rest days
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              downloadAttendanceFile(
                ATTENDANCE_RECORDS,
                `attendx-schedule-${currentWeek.label.replace(/\s+/g, "-")}`,
                "Excel"
              );
              showToast("Downloaded weekly schedule (.xlsx).");
            }}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Download Schedule (.xlsx)
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Day & Date</th>
                <th className="px-5 py-3">Shift / Session</th>
                <th className="px-5 py-3">Hours</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {currentWeek.roster.map((row) => {
                const badgeStyle =
                  row.status === "Scheduled"
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                    : row.status === "Training"
                      ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                      : "bg-slate-100 text-slate-600 ring-1 ring-slate-200";

                return (
                  <tr
                    key={row.date}
                    className={
                      row.isToday
                        ? "bg-brand-50/50"
                        : "transition-colors hover:bg-slate-50/70"
                    }
                  >
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span className="font-mono font-semibold tabular-nums text-slate-900">
                        {row.date}
                      </span>
                      <span className="ml-2 text-xs text-slate-500">
                        {row.day}
                      </span>
                      {row.isToday && (
                        <span className="ml-2 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          Today
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-800">
                      {row.session}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono tabular-nums text-slate-700">
                      {row.hours}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                      {row.location}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono tabular-nums text-slate-800">
                      {row.duration}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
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
    </div>
  );
}
