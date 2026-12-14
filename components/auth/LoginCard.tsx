"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { useSession } from "@/hooks/useSession";
import { useToast } from "@/hooks/useToast";
import type { AuthSession } from "@/lib/auth";
import { REDIRECT_URL } from "@/lib/constants";
import { LoginForm } from "./LoginForm";

export function LoginCard({
  redirectTo = REDIRECT_URL,
}: {
  redirectTo?: string;
}) {
  const router = useRouter();
  const { session, rememberedEmail, ready, saveSession } = useSession();
  const { showToast } = useToast();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ready && session) {
      router.replace(redirectTo);
    }
  }, [ready, session, router, redirectTo]);

  const handleLoginSuccess = useCallback(
    (nextSession: AuthSession, remember: boolean) => {
      saveSession(nextSession, remember);
      router.push(redirectTo);
    },
    [saveSession, router, redirectTo]
  );

  const triggerShake = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove("animate-shake");
    // Force reflow so consecutive failures restart the CSS animation
    void el.offsetWidth;
    el.classList.add("animate-shake");
  }, []);

  return (
    <section className="flex items-center justify-center p-5 sm:p-8 lg:p-12">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-3 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-base font-black text-white shadow-md shadow-brand-600/30">
            A
          </div>
          <div>
            <p className="text-base font-bold leading-tight text-slate-900">
              AttendX
            </p>
            <p className="text-[11px] font-medium text-slate-500">
              Attendance Suite
            </p>
          </div>
        </div>

        <div
          ref={cardRef}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-300/40 sm:p-8"
        >
          <LoginForm
            key={`${ready}-${rememberedEmail ?? ""}`}
            initialEmail={rememberedEmail}
            onSuccess={handleLoginSuccess}
            onValidationFail={triggerShake}
          />
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Protected by AttendX Security ·{" "}
          <button
            type="button"
            onClick={() =>
              showToast("Contact support@attendx.com for sign-in assistance.")
            }
            className="font-medium text-slate-500 hover:text-slate-700 hover:underline focus:outline-none"
          >
            Need help signing in?
          </button>
        </p>
      </div>
    </section>
  );
}
