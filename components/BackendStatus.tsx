"use client";

import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL, getBackendHealth, type HealthResponse } from "@/lib/api";

type ConnectionState =
  | { status: "loading" }
  | { status: "connected"; data: HealthResponse }
  | { status: "error"; message: string };

/**
 * Displays live connectivity status between the Next.js frontend and Django backend.
 */
export function BackendStatus() {
  const [state, setState] = useState<ConnectionState>({ status: "loading" });

  const handleRetry = useCallback(() => {
    setState({ status: "loading" });
    getBackendHealth()
      .then((data) => setState({ status: "connected", data }))
      .catch((error: unknown) => {
        const message =
          error instanceof Error ? error.message : "Unable to reach backend";
        setState({ status: "error", message });
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    getBackendHealth(controller.signal)
      .then((data) => setState({ status: "connected", data }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          error instanceof Error ? error.message : "Unable to reach backend";
        setState({ status: "error", message });
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="w-full rounded-xl border border-black/[.08] bg-zinc-50 p-4 text-sm dark:border-white/[.145] dark:bg-zinc-900">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full ${
              state.status === "connected"
                ? "bg-emerald-500"
                : state.status === "error"
                  ? "bg-rose-500"
                  : "bg-amber-400"
            }`}
          />
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            Backend API ({API_BASE_URL})
          </span>
        </div>
        <button
          type="button"
          onClick={handleRetry}
          className="rounded-md border border-black/[.1] px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-black/[.04] dark:border-white/[.15] dark:text-zinc-300 dark:hover:bg-white/[.06]"
        >
          Retry
        </button>
      </div>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        {state.status === "loading" && "Checking connection to Django backend..."}
        {state.status === "connected" &&
          `Connected (${state.data.service}: ${state.data.status})`}
        {state.status === "error" &&
          `Disconnected: ${state.message}. Make sure Django is running on ${API_BASE_URL}.`}
      </p>
    </div>
  );
}
