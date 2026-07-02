
export const auditLogs = [
  { id: 'LOG-9001', user: 'Aditya Rao', action: 'Disabled user account', target: 'Tarun Malhotra (USR-008)', module: 'Users', at: '2026-06-30 09:05', ip: '103.21.244.10' },
  { id: 'LOG-9002', user: 'Nandini Kapoor', action: 'Assigned engineer', target: 'TCK-50019 → Pooja Singh', module: 'Calls', at: '2026-06-30 06:15', ip: '103.21.244.18' },
  { id: 'LOG-9003', user: 'Ishita Bose', action: 'Created ticket', target: 'TCK-50020', module: 'Calls', at: '2026-06-30 09:30', ip: '103.21.244.22' },
  { id: 'LOG-9004', user: 'System', action: 'Sent AMC expiry reminder', target: 'AMC-8002 (SMS + Email)', module: 'AMC', at: '2026-06-29 07:00', ip: 'system' },
  { id: 'LOG-9005', user: 'Aditya Rao', action: 'Updated role permissions', target: 'Manager role', module: 'Roles', at: '2026-06-28 15:44', ip: '103.21.244.10' },
  { id: 'LOG-9006', user: 'Anjali Nair', action: 'Closed ticket', target: 'TCK-50007', module: 'Calls', at: '2026-06-16 12:00', ip: '182.65.11.42' },
  { id: 'LOG-9007', user: 'Rakesh Pillai', action: 'Sent manual SMS', target: 'Rajesh Khanna — Ticket update', module: 'SMS', at: '2026-06-29 14:22', ip: '103.21.244.30' },
  { id: 'LOG-9008', user: 'Aditya Rao', action: 'Created new user', target: 'Manager Two (USR-012)', module: 'Users', at: '2026-06-25 10:12', ip: '103.21.244.10' },
  { id: 'LOG-9009', user: 'System', action: 'Password reset requested', target: 'sneha.iyer@servicedesk.com', module: 'Auth', at: '2026-06-24 08:03', ip: '49.36.88.201' },
  { id: 'LOG-9010', user: 'Nandini Kapoor', action: 'Exported report', target: 'Engineer Performance — June 2026', module: 'Reports', at: '2026-06-30 08:52', ip: '103.21.244.18' },
  { id: 'LOG-9011', user: 'Vivek Sharma', action: 'Uploaded attachment', target: 'TCK-50001 — spindle_thermal_report.pdf', module: 'Calls', at: '2026-06-28 13:31', ip: '182.65.20.11' },
  { id: 'LOG-9012', user: 'Aditya Rao', action: 'Enabled user account', target: 'Rakesh Pillai (USR-007)', module: 'Users', at: '2026-06-20 11:15', ip: '103.21.244.10' },
];

export function getAuditLogsByModule(moduleName) {
  return auditLogs.filter((l) => l.module === moduleName);
}
