import { BrandPanel } from "@/components/auth/BrandPanel";
import { LoginCard } from "@/components/auth/LoginCard";

export default function HomePage() {
  return (
    <main className="grid min-h-screen bg-slate-100 font-sans text-slate-800 antialiased lg:grid-cols-2">
      <BrandPanel />
      <LoginCard />
    </main>
  );
}
