"use client";

export type NavTab =
  | "My Attendance"
  | "Shift Schedule"
  | "Leave & Requests"
  | "My Reports";

const NAV_ITEMS: NavTab[] = [
  "My Attendance",
  "Shift Schedule",
  "Leave & Requests",
  "My Reports",
];

interface TopNavBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenReportDrawer: () => void;
  onSignOut: () => void;
  initials: string;
  employeeName: string;
}

export function TopNavBar({
  activeTab,
  onSelectTab,
  onOpenReportDrawer,
  onSignOut,
  initials,
  employeeName,
}: TopNavBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-sm font-black text-white shadow-md shadow-brand-600/30"
            >
              A
            </div>
            <div>
              <p className="text-sm font-extrabold leading-tight tracking-tight text-slate-900">
                AttendX
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                Attendance Suite
              </p>
            </div>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = item === activeTab;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelectTab(item)}
                  className={`rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenReportDrawer}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700 active:scale-[.99]"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export My Report
          </button>

          <div
            title={employeeName}
            aria-label={`Signed in as ${employeeName}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 font-mono text-xs font-bold text-brand-700 ring-1 ring-brand-200"
          >
            {initials}
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
