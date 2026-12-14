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
      <div className="rounded-[4px] border border-[#E3E3DF] bg-white p-5 lg:col-span-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              Punctuality Rate · {MONTHLY_SUMMARY.monthLabel}
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-mono text-3xl font-bold tabular-nums tracking-tight text-neutral-900">
                {MONTHLY_SUMMARY.punctualityRate}%
              </span>
              <span className="rounded-[4px] border border-[#B7DEC7] bg-[#EEF7F1] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#164E33]">
                +1.8% vs Nov
              </span>
            </div>
          </div>

          <span className="font-mono text-xs tabular-nums text-neutral-500">
            {MONTHLY_SUMMARY.totalDays} scheduled days
          </span>
        </div>

        {/* Segmented Breakdown Bar */}
        <div
          aria-label="Attendance breakdown bar"
          className="mt-5 flex h-2.5 w-full overflow-hidden rounded-[2px] bg-[#EFEFEA]"
        >
          <div
            style={{ width: `${onTimePct}%` }}
            className="bg-[#164E33]"
            title={`On Time: ${MONTHLY_SUMMARY.onTimeCount} days`}
          />
          <div
            style={{ width: `${latePct}%` }}
            className="border-l border-white bg-[#D97706]"
            title={`Late: ${MONTHLY_SUMMARY.lateCount} days`}
          />
          <div
            style={{ width: `${leavePct}%` }}
            className="border-l border-white bg-[#A3A39E]"
            title={`Leave: ${MONTHLY_SUMMARY.leaveCount} day`}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#164E33]" />
            <span className="text-neutral-600">On Time</span>
            <span className="font-mono font-semibold tabular-nums text-neutral-900">
              {MONTHLY_SUMMARY.onTimeCount}d
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#D97706]" />
            <span className="text-neutral-600">Late</span>
            <span className="font-mono font-semibold tabular-nums text-neutral-900">
              {MONTHLY_SUMMARY.lateCount}d
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#A3A39E]" />
            <span className="text-neutral-600">Leave</span>
            <span className="font-mono font-semibold tabular-nums text-neutral-900">
              {MONTHLY_SUMMARY.leaveCount}d
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: Hours Logged & Approved Overtime */}
      <div className="flex flex-col justify-between rounded-[4px] border border-[#E3E3DF] bg-white p-5 lg:col-span-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Hours Logged
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums tracking-tight text-neutral-900">
            {MONTHLY_SUMMARY.hoursLogged}
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Target:{" "}
            <span className="font-mono tabular-nums text-neutral-700">
              {MONTHLY_SUMMARY.targetHours}
            </span>
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#ECECE8] pt-3">
          <span className="text-xs font-medium text-neutral-600">
            Approved Overtime
          </span>
          <span className="rounded-[4px] border border-[#F3D59B] bg-[#FEF7E6] px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#9A5B06]">
            {MONTHLY_SUMMARY.approvedOvertime}
          </span>
        </div>
      </div>

      {/* Card 3: Remaining PTO Balance */}
      <div className="flex flex-col justify-between rounded-[4px] border border-[#E3E3DF] bg-white p-5 lg:col-span-3">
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
