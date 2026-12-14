import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Attendance Overview · ShiftGrid Admin",
  description:
    "Manager attendance overview, live roster monitoring, and report export.",
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
