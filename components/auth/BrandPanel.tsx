const FEATURES = [
  {
    title: "Real-time check-in & check-out",
    subtitle: "Live shift tracking across gates and departments.",
    chipClass:
      "bg-emerald-500/20 ring-1 ring-emerald-400/40 text-emerald-300",
  },
  {
    title: "Excel, CSV & print-ready reports",
    subtitle: "Export clean timesheets and summaries in one click.",
    chipClass: "bg-sky-500/20 ring-1 ring-sky-400/40 text-sky-300",
  },
  {
    title: "Role-based access",
    subtitle: "Dedicated permissions for admins and gate guards.",
    chipClass: "bg-violet-500/20 ring-1 ring-violet-400/40 text-violet-300",
  },
] as const;

export async function BrandPanel() {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <aside className="relative hidden flex-col justify-between overflow-hidden bg-slate-900 p-10 lg:flex xl:p-14">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1800&auto=format&fit=crop"
        alt="Team collaborating in a modern office"
        fetchPriority="high"
        className="animate-kenburns absolute inset-0 h-full w-full object-cover"
      />

      {/* Layer 1: Horizontal gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-900/45"
      />
      {/* Layer 2: Vertical gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/70"
      />
      {/* Layer 3: Brand colour wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brand-900/25 mix-blend-multiply"
      />
      {/* Layer 4: Faint grid overlay */}
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
      {/* Layer 5: Decorative blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-32 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
      />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-lg font-black text-white shadow-lg shadow-brand-600/30">
            A
          </div>
          <div>
            <p className="text-base font-bold leading-tight text-white">
              AttendX
            </p>
            <p className="text-[11px] font-medium text-slate-300/80">
              Attendance Suite
            </p>
          </div>
        </div>

        <h1 className="mt-12 max-w-md text-3xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm xl:text-4xl">
          Attendance,
          <br />
          without the busywork.
        </h1>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
          Track check-ins, spot trends, and export payroll-ready reports — all
          from one clean dashboard.
        </p>

        <ul className="mt-9 max-w-sm space-y-4">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg backdrop-blur-sm ${feature.chipClass}`}
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  {feature.title}
                </p>
                <p className="text-xs text-slate-300/80">{feature.subtitle}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <footer className="relative z-10 mt-10 flex items-center justify-between">
        <p className="text-[11px] text-slate-400">
          © {year} AttendX · Privacy · Terms
        </p>
        <p className="text-[10px] text-slate-500">Photo: Unsplash</p>
      </footer>
    </aside>
  );
}
