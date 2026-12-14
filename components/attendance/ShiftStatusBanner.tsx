"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/hooks/useToast";
import type { EmployeeProfile } from "@/lib/attendance";

type ShiftState = "Checked-In" | "On Break" | "Checked Out";

function formatElapsed(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs]
    .map((unit) => String(unit).padStart(2, "0"))
    .join(":");
}

interface ShiftStatusBannerProps {
  employee: EmployeeProfile;
}

export function ShiftStatusBanner({ employee }: ShiftStatusBannerProps) {
  const { showToast } = useToast();
  const [shiftState, setShiftState] = useState<ShiftState>("Checked-In");
  // Start at 05h 24m 18s into the current shift
  const [elapsedSeconds, setElapsedSeconds] = useState(5 * 3600 + 24 * 60 + 18);

  useEffect(() => {
    if (shiftState !== "Checked-In") {
      return;
    }
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [shiftState]);

  const handleBreakToggle = () => {
    if (shiftState === "Checked-In") {
      setShiftState("On Break");
      showToast("Break started — elapsed timer paused.");
    } else if (shiftState === "On Break") {
      setShiftState("Checked-In");
      showToast("Shift resumed.");
    }
  };

  const handleCheckToggle = () => {
    if (shiftState === "Checked Out") {
      setShiftState("Checked-In");
      showToast("Checked in for shift.");
    } else {
      setShiftState("Checked Out");
      showToast("Checked out. Today's log has been saved.");
    }
  };

  const pillStyles =
    shiftState === "Checked-In"
      ? "border-[#B7DEC7] bg-[#EEF7F1] text-[#164E33]"
      : shiftState === "On Break"
        ? "border-[#F3D59B] bg-[#FEF7E6] text-[#9A5B06]"
        : "border-[#D9D9D4] bg-[#F3F3F0] text-neutral-700";

  const dotStyles =
    shiftState === "Checked-In"
      ? "bg-[#164E33]"
      : shiftState === "On Break"
        ? "bg-[#D97706]"
        : "bg-neutral-500";

  return (
    <section
      aria-label="Live Shift Status"
      className="rounded-[4px] border border-[#E3E3DF] bg-white p-5"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-lg font-bold tracking-tight text-neutral-900">
              {employee.name}
            </h1>
            <span className="rounded-[4px] border border-[#E3E3DF] bg-[#F7F7F5] px-2 py-0.5 font-mono text-xs font-medium text-neutral-700">
              {employee.employeeId}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-0.5 text-xs font-semibold ${pillStyles}`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${dotStyles}`}
              />
              {shiftState}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600">
            <span>{employee.department}</span>
            <span aria-hidden="true" className="text-neutral-300">
              |
            </span>
            <span>
              Shift Hours:{" "}
              <span className="font-mono tabular-nums font-medium text-neutral-800">
                {employee.shiftHours}
              </span>
            </span>
            <span aria-hidden="true" className="text-neutral-300">
              |
            </span>
            <span>
              Clocked in:{" "}
              <span className="font-mono tabular-nums font-medium text-neutral-800">
                {employee.shiftStartIso}
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 border-t border-[#ECECE8] pt-4 lg:border-t-0 lg:pt-0">
          <div className="lg:border-r lg:border-[#ECECE8] lg:pr-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              Elapsed Shift Time
            </p>
            <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums tracking-tight text-neutral-900">
              {formatElapsed(elapsedSeconds)}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={shiftState === "Checked Out"}
              onClick={handleBreakToggle}
              className="rounded-[4px] border border-[#D4D4CE] bg-white px-4 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:bg-[#F7F7F5] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {shiftState === "On Break" ? "Resume Shift" : "Start Break"}
            </button>

            <button
              type="button"
              onClick={handleCheckToggle}
              className={`rounded-[4px] border px-4 py-2 text-xs font-semibold transition-colors ${
                shiftState === "Checked Out"
                  ? "border-[#164E33] bg-[#164E33] text-white hover:bg-[#113D28]"
                  : "border-[#9A5B06] bg-[#FEF7E6] text-[#9A5B06] hover:bg-[#FDECC8]"
              }`}
            >
              {shiftState === "Checked Out" ? "Check In" : "Check Out"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
