export type AttendanceStatus = "On Time" | "Late" | "On Leave";

export interface AttendanceRecord {
  id: string;
  date: string;
  day: string;
  shift: string;
  checkIn: string;
  checkOut: string;
  workedHours: string;
  overtime: string;
  status: AttendanceStatus;
}

export interface EmployeeProfile {
  name: string;
  initials: string;
  employeeId: string;
  department: string;
  shiftHours: string;
  shiftStartIso: string;
}

export const EMPLOYEE_PROFILE: EmployeeProfile = {
  name: "Aarav Rana",
  initials: "AR",
  employeeId: "EMP-1042",
  department: "Operations & Security",
  shiftHours: "09:00 – 18:00",
  shiftStartIso: "09:02:14",
};

export const MONTHLY_SUMMARY = {
  monthLabel: "December 2026",
  punctualityRate: 94.2,
  onTimeCount: 16,
  lateCount: 2,
  leaveCount: 1,
  totalDays: 19,
  hoursLogged: "168.5h",
  targetHours: "160.0h",
  approvedOvertime: "+6.5h",
  ptoRemaining: "11.5",
  ptoTotal: "18.0",
  annualPto: "8.5d",
  sickPto: "3.0d",
} as const;

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
  {
    id: "att-01",
    date: "2026-12-14",
    day: "Mon",
    shift: "Morning · 09:00–18:00",
    checkIn: "08:56:12",
    checkOut: "—",
    workedHours: "05h 24m",
    overtime: "00h 00m",
    status: "On Time",
  },
  {
    id: "att-02",
    date: "2026-12-11",
    day: "Fri",
    shift: "Morning · 09:00–18:00",
    checkIn: "08:58:40",
    checkOut: "18:45:10",
    workedHours: "09h 46m",
    overtime: "+01h 45m",
    status: "On Time",
  },
  {
    id: "att-03",
    date: "2026-12-10",
    day: "Thu",
    shift: "Morning · 09:00–18:00",
    checkIn: "09:19:05",
    checkOut: "18:32:18",
    workedHours: "09h 13m",
    overtime: "+00h 32m",
    status: "Late",
  },
  {
    id: "att-04",
    date: "2026-12-09",
    day: "Wed",
    shift: "Morning · 09:00–18:00",
    checkIn: "08:54:03",
    checkOut: "18:05:44",
    workedHours: "09h 11m",
    overtime: "00h 00m",
    status: "On Time",
  },
  {
    id: "att-05",
    date: "2026-12-08",
    day: "Tue",
    shift: "Morning · 09:00–18:00",
    checkIn: "—",
    checkOut: "—",
    workedHours: "00h 00m",
    overtime: "00h 00m",
    status: "On Leave",
  },
  {
    id: "att-06",
    date: "2026-12-07",
    day: "Mon",
    shift: "Morning · 09:00–18:00",
    checkIn: "08:59:51",
    checkOut: "19:15:02",
    workedHours: "10h 15m",
    overtime: "+02h 15m",
    status: "On Time",
  },
  {
    id: "att-07",
    date: "2026-12-04",
    day: "Fri",
    shift: "Morning · 09:00–18:00",
    checkIn: "09:14:27",
    checkOut: "18:20:09",
    workedHours: "09h 05m",
    overtime: "+00h 20m",
    status: "Late",
  },
  {
    id: "att-08",
    date: "2026-12-03",
    day: "Thu",
    shift: "Morning · 09:00–18:00",
    checkIn: "08:52:19",
    checkOut: "18:02:11",
    workedHours: "09h 09m",
    overtime: "00h 00m",
    status: "On Time",
  },
];

export function downloadAttendanceFile(
  records: AttendanceRecord[],
  filename: string,
  format: "CSV" | "Excel"
): void {
  const headers = [
    "Date",
    "Day",
    "Session/Shift",
    "Check-In",
    "Check-Out",
    "Worked Hours",
    "Overtime",
    "Status",
  ];

  const escapeCell = (value: string) =>
    `"${value.replaceAll('"', '""')}"`;

  const rows = records.map((row) =>
    [
      row.date,
      row.day,
      row.shift,
      row.checkIn,
      row.checkOut,
      row.workedHours,
      row.overtime,
      row.status,
    ]
      .map(escapeCell)
      .join(",")
  );

  const csvContent = [headers.join(","), ...rows].join("\n");
  const extension = format === "Excel" ? "csv" : "csv";
  const safeName = filename.trim() || "shiftgrid-attendance-report";
  const finalName = safeName.endsWith(`.${extension}`)
    ? safeName
    : `${safeName}.${extension}`;

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = finalName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
