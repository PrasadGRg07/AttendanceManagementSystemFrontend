"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Spinner } from "@/components/ui/Spinner";
import { TextField } from "@/components/ui/TextField";
import { useToast } from "@/hooks/useToast";
import {
  fakeSignIn,
  validateEmail,
  validatePassword,
  type AuthSession,
} from "@/lib/auth";
import { DEMO } from "@/lib/constants";
import { ForgotPasswordModal } from "./ForgotPasswordModal";
import { SocialButtons } from "./SocialButtons";

interface LoginFormProps {
  initialEmail: string | null;
  autoFocusEmail?: boolean;
  onSuccess: (session: AuthSession, remember: boolean) => void;
  onValidationFail: () => void;
}

export function LoginForm({
  initialEmail,
  autoFocusEmail = false,
  onSuccess,
  onValidationFail,
}: LoginFormProps) {
  const { showToast } = useToast();
  const emailInputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState(initialEmail ?? "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(Boolean(initialEmail));
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);

  useEffect(() => {
    if (autoFocusEmail) {
      emailInputRef.current?.focus();
    }
  }, [autoFocusEmail]);

  const handleFillDemo = () => {
    setEmail(DEMO.email);
    setPassword(DEMO.password);
    setEmailError(null);
    setPasswordError(null);
    setFormError(null);
    emailInputRef.current?.focus();
    showToast("Demo credentials filled");
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setFormError(null);

    if (nextEmailError || nextPasswordError) {
      onValidationFail();
      return;
    }

    setSubmitting(true);
    try {
      const session = await fakeSignIn(email, password, remember);
      onSuccess(session, remember);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Incorrect email or password. Please try again.";
      setFormError(message);
      onValidationFail();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Welcome back
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Sign in to your AttendX workspace.
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-brand-50 px-3 py-2.5 text-xs ring-1 ring-brand-200/70">
        <p className="font-medium text-brand-900">
          <span className="font-bold">Demo:</span> {DEMO.email} / {DEMO.password}
        </p>
        <button
          type="button"
          onClick={handleFillDemo}
          className="shrink-0 font-bold text-brand-700 underline underline-offset-2 hover:text-brand-800 focus:outline-none"
        >
          Fill
        </button>
      </div>

      {formError && (
        <div
          id="formError"
          role="alert"
          className="mt-4 flex items-center gap-2.5 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 ring-1 ring-rose-200"
        >
          <svg
            className="h-4 w-4 shrink-0 text-rose-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <TextField
          ref={emailInputRef}
          id="email"
          label="Email address"
          type="email"
          autoComplete="username"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (emailError) setEmailError(null);
            if (formError) setFormError(null);
          }}
          error={emailError}
          icon={
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          }
        />

        <PasswordInput
          id="password"
          label="Password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          visible={showPassword}
          onToggleVisibility={() => setShowPassword((prev) => !prev)}
          onChange={(event) => {
            setPassword(event.target.value);
            if (passwordError) setPasswordError(null);
            if (formError) setFormError(null);
          }}
          error={passwordError}
          labelRight={
            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 hover:underline focus:outline-none"
            >
              Forgot password?
            </button>
          }
        />

        <div className="flex items-center">
          <input
            id="remember"
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 accent-brand-600 focus:ring-brand-500/20"
          />
          <label
            htmlFor="remember"
            className="ml-2 text-xs font-medium text-slate-600 select-none"
          >
            Keep me signed in for 30 days
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-80 focus:outline-none focus:ring-4 focus:ring-brand-500/20"
        >
          {submitting ? (
            <>
              <Spinner className="h-4 w-4" />
              <span>Signing in...</span>
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>

      <SocialButtons />

      <ForgotPasswordModal
        open={forgotOpen}
        initialEmail={email}
        onClose={() => setForgotOpen(false)}
      />
    </>
  );
}
