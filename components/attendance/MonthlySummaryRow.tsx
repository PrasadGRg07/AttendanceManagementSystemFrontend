import { MONTHLY_SUMMARY } from "@/lib/attendance";

export function MonthlySummaryRow() {
  const onTimePct = (MONTHLY_SUMMARY.onTimeCount / MONTHLY_SUMMARY.totalDays) * 100;
  const latePct = (MONTHLY_SUMMARY.lateCount / MONTHLY_SUMMARY.totalDays) * 100;
  const leavePct = (MONTHLY_SUMMARY.leaveCount / MONTHLY_SUMMARY.totalDays) * 100;

  return (
    <section
      aria-label="Monthly Attendance Summary"
      className="grid grid-cols-1 gap-4 lg:grid-cols-12"
    >
      {/* Card 1: Wide Punctuality Rate Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Punctuality Rate · {MONTHLY_SUMMARY.monthLabel}
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-mono text-3xl font-extrabold tabular-nums tracking-tight text-slate-900">
                {MONTHLY_SUMMARY.punctualityRate}%
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                +1.8% vs Nov
              </span>
            </div>
          </div>

          <span className="font-mono text-xs tabular-nums text-slate-500">
            {MONTHLY_SUMMARY.totalDays} scheduled days
          </span>
        </div>

        {/* Segmented Breakdown Bar */}
        <div
          aria-label="Attendance breakdown bar"
          className="mt-5 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            style={{ width: `${onTimePct}%` }}
            className="bg-emerald-500"
            title={`On Time: ${MONTHLY_SUMMARY.onTimeCount} days`}
          />
          <div
            style={{ width: `${latePct}%` }}
            className="border-l border-white bg-amber-500"
            title={`Late: ${MONTHLY_SUMMARY.lateCount} days`}
          />
          <div
            style={{ width: `${leavePct}%` }}
            className="border-l border-white bg-slate-300"
            title={`Leave: ${MONTHLY_SUMMARY.leaveCount} day`}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-slate-600">On Time</span>
            <span className="font-mono font-bold tabular-nums text-slate-900">
              {MONTHLY_SUMMARY.onTimeCount}d
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span className="text-slate-600">Late</span>
            <span className="font-mono font-bold tabular-nums text-slate-900">
              {MONTHLY_SUMMARY.lateCount}d
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="text-slate-600">Leave</span>
            <span className="font-mono font-bold tabular-nums text-slate-900">
              {MONTHLY_SUMMARY.leaveCount}d
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: Hours Logged & Approved Overtime */}
      <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Hours Logged
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums tracking-tight text-slate-900">
            {MONTHLY_SUMMARY.hoursLogged}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Target:{" "}
            <span className="font-mono tabular-nums text-slate-700">
              {MONTHLY_SUMMARY.targetHours}
            </span>
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs font-medium text-slate-600">
            Approved Overtime
          </span>
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-amber-700 ring-1 ring-amber-200">
            {MONTHLY_SUMMARY.approvedOvertime}
          </span>
        </div>
      </div>

      {/* Card 3: Remaining PTO Balance */}
      <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/30 lg:col-span-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Remaining PTO Balance
          </p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-bold tabular-nums tracking-tight text-neutral-900">
              {MONTHLY_SUMMARY.ptoRemaining}
            </span>
            <span className="text-sm font-medium text-neutral-500">days</span>
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            Annual allocation:{" "}
            <span className="font-mono tabular-nums text-neutral-700">
              {MONTHLY_SUMMARY.ptoTotal}d
            </span>
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#ECECE8] pt-3 text-xs">
          <span className="text-neutral-600">
            Annual:{" "}
            <span className="font-mono font-semibold tabular-nums text-neutral-900">
              {MONTHLY_SUMMARY.annualPto}
            </span>
          </span>
          <span className="text-neutral-600">
            Sick:{" "}
            <span className="font-mono font-semibold tabular-nums text-neutral-900">
              {MONTHLY_SUMMARY.sickPto}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
