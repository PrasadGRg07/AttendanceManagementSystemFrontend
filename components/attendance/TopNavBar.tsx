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
  initials: string;
  employeeName: string;
}

export function TopNavBar({
  activeTab,
  onSelectTab,
  onOpenReportDrawer,
  initials,
  employeeName,
}: TopNavBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E3E3DF] bg-white">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#164E33] text-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="2" y="2" width="5" height="5" />
                <rect x="9" y="2" width="5" height="5" />
                <rect x="2" y="9" width="5" height="5" />
                <rect x="9" y="9" width="5" height="5" fill="currentColor" />
              </svg>
            </div>
            <span className="text-[15px] font-bold tracking-tight text-neutral-900">
              ShiftGrid
            </span>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = item === activeTab;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelectTab(item)}
                  className={`rounded-[4px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#F3F3F0] text-neutral-900"
                      : "text-neutral-600 hover:bg-[#F7F7F5] hover:text-neutral-900"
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
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#164E33] bg-[#164E33] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#113D28]"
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
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#D4D4CE] bg-[#F7F7F5] font-mono text-xs font-semibold text-neutral-800"
          >
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}
