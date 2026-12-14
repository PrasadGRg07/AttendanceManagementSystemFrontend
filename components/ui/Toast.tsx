"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type ToastVariant = "default" | "error";

export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
  visible: boolean;
}

export interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "default") => {
      const id = nextIdRef.current++;
      setToasts((prev) => [...prev, { id, message, variant, visible: false }]);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setToasts((prev) =>
            prev.map((toast) =>
              toast.id === id ? { ...toast, visible: true } : toast
            )
          );
        });
      });

      const dismissTimer = window.setTimeout(() => {
        setToasts((prev) =>
          prev.map((toast) =>
            toast.id === id ? { ...toast, visible: false } : toast
          )
        );
        const removeTimer = window.setTimeout(() => {
          setToasts((prev) => prev.filter((toast) => toast.id !== id));
        }, 320);
        timersRef.current.push(removeTimer);
      }, 2600);

      timersRef.current.push(dismissTimer);
    },
    []
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col items-end space-y-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto rounded-xl px-4 py-3 text-[12.5px] font-semibold text-white shadow-lg transition-all duration-300 ${
              toast.variant === "error" ? "bg-rose-600" : "bg-slate-900"
            } ${
              toast.visible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
