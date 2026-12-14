import type { Metadata } from "next";
import { ShiftGridDashboard } from "@/components/attendance/ShiftGridDashboard";

export const metadata: Metadata = {
  title: "My Attendance · ShiftGrid",
  description:
    "Employee self-service attendance dashboard for shift tracking, monthly punctuality, and report exports.",
};

export default function UserAttendancePage() {
  return <ShiftGridDashboard />;
}
