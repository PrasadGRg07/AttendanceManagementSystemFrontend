export type AdminAttendanceStatus = "On Time" | "Late" | "Absent" | "On Leave";
export type WorkforceGroup = "Office & HR" | "Shift Crews" | "Training Events";

export interface AdminAttendanceRecord {
  id: string;
  employee: string;
  employeeId: string;
  team: string;
  group: WorkforceGroup;
  shift: string;
  checkIn: string;
  checkOut: string;
  duration: string;
  overtime: string;
  status: AdminAttendanceStatus;
}

export const ADMIN_ATTENDANCE_RECORDS: AdminAttendanceRecord[] = [
  {
    id: "adm-01",
    employee: "Aarav Rana",
    employeeId: "EMP-1042",
    team: "Gate A · Morning",
    group: "Shift Crews",
    shift: "09:00–18:00",
    checkIn: "08:56:12",
    checkOut: "18:04:19",
    duration: "09h 08m",
    overtime: "00h 00m",
    status: "On Time",
  },
  {
    id: "adm-02",
    employee: "Priya Sharma",
    employeeId: "EMP-1018",
    team: "People Ops · HQ",
    group: "Office & HR",
    shift: "09:00–18:00",
    checkIn: "08:51:04",
    checkOut: "18:42:11",
    duration: "09h 51m",
    overtime: "+01h 42m",
    status: "On Time",
  },
  {
    id: "adm-03",
    employee: "Karan Thapa",
    employeeId: "EMP-1089",
    team: "Gate B · Morning",
    group: "Shift Crews",
    shift: "09:00–18:00",
    checkIn: "09:22:40",
    checkOut: "18:35:00",
    duration: "09h 12m",
    overtime: "+00h 35m",
    status: "Late",
  },
  {
    id: "adm-04",
    employee: "Sita Gurung",
    employeeId: "EMP-1054",
    team: "Safety Workshop",
    group: "Training Events",
    shift: "10:00–13:00",
    checkIn: "09:55:18",
    checkOut: "13:05:44",
    duration: "03h 10m",
    overtime: "00h 00m",
    status: "On Time",
  },
  {
    id: "adm-05",
    employee: "Rohan Karki",
    employeeId: "EMP-1103",
    team: "Perimeter · Night",
    group: "Shift Crews",
    shift: "09:00–18:00",
    checkIn: "—",
    checkOut: "—",
    duration: "00h 00m",
    overtime: "00h 00m",
    status: "Absent",
  },
  {
    id: "adm-06",
    employee: "Nisha Adhikari",
    employeeId: "EMP-1027",
    team: "Payroll & HR",
    group: "Office & HR",
    shift: "09:00–18:00",
    checkIn: "—",
    checkOut: "—",
    duration: "00h 00m",
    overtime: "00h 00m",
    status: "On Leave",
  },
  {
    id: "adm-07",
    employee: "Bikash Tamang",
    employeeId: "EMP-1071",
    team: "Gate C · Morning",
    group: "Shift Crews",
    shift: "09:00–18:00",
    checkIn: "09:16:09",
    checkOut: "19:10:22",
    duration: "09h 54m",
    overtime: "+01h 10m",
    status: "Late",
  },
  {
    id: "adm-08",
    employee: "Ananya Rai",
    employeeId: "EMP-1033",
    team: "Compliance · HQ",
    group: "Training Events",
    shift: "10:00–13:00",
    checkIn: "09:58:02",
    checkOut: "13:01:15",
    duration: "03h 03m",
    overtime: "00h 00m",
    status: "On Time",
  },
];

export function downloadAdminReport(
  records: AdminAttendanceRecord[],
  filename: string,
  format: "Excel" | "CSV"
): void {
  const headers = [
    "Employee",
    "ID",
    "Team",
    "Shift",
    "Check-In",
    "Check-Out",
    "Duration",
    "Overtime",
    "Status",
  ];
  const escape = (v: string) => `"${v.replaceAll('"', '""')}"`;
  const rows = records.map((r) =>
    [
      r.employee,
      r.employeeId,
      r.team,
      r.shift,
      r.checkIn,
      r.checkOut,
      r.duration,
      r.overtime,
      r.status,
    ]
      .map(escape)
      .join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  const safeName = filename.trim() || "shiftgrid-admin-attendance";
  const finalName = safeName.endsWith(".csv") ? safeName : `${safeName}.csv`;

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = finalName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  void format;
}
