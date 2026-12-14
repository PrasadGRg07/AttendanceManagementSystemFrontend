"use client";

import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { useSession } from "@/hooks/useSession";
import { useToast } from "@/hooks/useToast";
import type { AuthSession } from "@/lib/auth";
import { REDIRECT_URL } from "@/lib/constants";
import { LoginForm } from "./LoginForm";
import { SuccessState } from "./SuccessState";

export function LoginCard() {
  const router = useRouter();
  const { session, rememberedEmail, ready, saveSession, clearSession } =
    useSession();
  const { showToast } = useToast();
  const cardRef = useRef<HTMLDivElement>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const handleLoginSuccess = useCallback(
    (nextSession: AuthSession, remember: boolean) => {
      saveSession(nextSession, remember);
      router.push(REDIRECT_URL);
    },
    [saveSession, router]
  );

  const triggerShake = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove("animate-shake");
    // Force reflow so consecutive failures restart the CSS animation
    void el.offsetWidth;
    el.classList.add("animate-shake");
  }, []);

  const handleSwitchAccount = useCallback(() => {
    clearSession();
    setResetSignal((prev) => prev + 1);
  }, [clearSession]);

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
          {ready && session ? (
            <SuccessState
              session={session}
              onSwitchAccount={handleSwitchAccount}
            />
          ) : (
            <LoginForm
              key={`${ready}-${resetSignal}-${rememberedEmail ?? ""}`}
              initialEmail={rememberedEmail}
              autoFocusEmail={resetSignal > 0}
              onSuccess={handleLoginSuccess}
              onValidationFail={triggerShake}
            />
          )}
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
