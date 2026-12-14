"use client";

import { useEffect, useState, type FormEvent } from "react";
import { TextField } from "@/components/ui/TextField";
import { useToast } from "@/hooks/useToast";
import { validateEmail } from "@/lib/auth";

interface ForgotPasswordModalProps {
  open: boolean;
  initialEmail: string;
  onClose: () => void;
}

export function ForgotPasswordModal({
  open,
  initialEmail,
  onClose,
}: ForgotPasswordModalProps) {
  const { showToast } = useToast();
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      // Sync modal email field with login form email when opened
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmail(initialEmail);
      setError(null);
    }
  }, [open, initialEmail]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      showToast(validationError, "error");
      return;
    }

    const trimmed = email.trim();
    onClose();
    showToast(`Reset link sent to ${trimmed}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="forgot-password-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
    >
      <div className="animate-pop w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3
            id="forgot-password-title"
            className="text-base font-bold text-slate-900"
          >
            Reset your password
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Enter the email associated with your AttendX account and we&apos;ll
          send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          <TextField
            id="reset-email"
            label="Email address"
            type="email"
            autoComplete="username"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            error={error}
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

          <button
            type="submit"
            className="w-full rounded-xl bg-brand-600 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 active:scale-[.99] focus:outline-none focus:ring-4 focus:ring-brand-500/20"
          >
            Send reset link
          </button>
        </form>
      </div>
    </div>
  );
}
