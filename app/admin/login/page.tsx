import type { Metadata } from "next";
import { BrandPanel } from "@/components/auth/BrandPanel";
import { LoginCard } from "@/components/auth/LoginCard";
import { ADMIN_REDIRECT_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin Sign in · AttendX Attendance Suite",
  description: "Sign in to the AttendX Admin & Manager Dashboard.",
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen bg-slate-100 font-sans text-slate-800 antialiased lg:grid-cols-2">
      <BrandPanel />
      <LoginCard redirectTo={ADMIN_REDIRECT_URL} />
    </main>
  );
}
