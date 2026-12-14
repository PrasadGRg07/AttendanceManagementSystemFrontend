import Link from "next/link";
import type { AuthSession } from "@/lib/auth";
import { REDIRECT_URL } from "@/lib/constants";

interface SuccessStateProps {
  session: AuthSession;
  onSwitchAccount: () => void;
}

export function SuccessState({ session, onSwitchAccount }: SuccessStateProps) {
  return (
    <div className="py-4 text-center">
      <div className="animate-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
        <svg
          className="h-8 w-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 className="mt-5 text-xl font-extrabold text-slate-900">
        You&apos;re signed in
      </h2>
      <p className="mt-1.5 text-sm text-slate-500">
        Welcome back,{" "}
        <span className="font-semibold text-slate-700">{session.email}</span>
      </p>

      <div className="mt-6 space-y-2.5">
        <Link
          href={REDIRECT_URL}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 active:scale-[.99]"
        >
          Open Dashboard
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>

        <button
          type="button"
          onClick={onSwitchAccount}
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Sign in with a different account
        </button>
      </div>

      <p className="mt-4 text-[11px] text-slate-400">
        Session saved on this device. Redirect target: {REDIRECT_URL}
      </p>
    </div>
  );
}
