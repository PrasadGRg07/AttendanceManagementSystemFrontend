import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  id: string;
  label?: string;
  labelRight?: ReactNode;
  icon?: ReactNode;
  error?: string | null;
  rightElement?: ReactNode;
  inputClassName?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      id,
      label,
      labelRight,
      icon,
      error,
      rightElement,
      inputClassName = "",
      ...props
    },
    ref
  ) {
    const errorId = `${id}-error`;
    const hasError = Boolean(error);

    return (
      <div className={hasError ? "field-error" : undefined}>
        {(label || labelRight) && (
          <div className="mb-1.5 flex items-center justify-between">
            {label && (
              <label
                htmlFor={id}
                className="block text-[11px] font-bold uppercase tracking-wide text-slate-500"
              >
                {label}
              </label>
            )}
            {labelRight}
          </div>
        )}
        <div className="relative">
          {icon && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={id}
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? errorId : undefined}
            className={`w-full rounded-xl border bg-slate-50/60 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
              icon ? "pl-10" : "pl-3.5"
            } ${rightElement ? "pr-11" : "pr-3"} ${
              hasError
                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/15"
                : "border-slate-200 focus:border-brand-500 focus:ring-brand-500/15"
            } ${inputClassName}`}
            {...props}
          />
          {rightElement}
        </div>
        {hasError && (
          <p id={errorId} className="mt-1.5 text-xs font-medium text-rose-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);
