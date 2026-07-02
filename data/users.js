
export const users = [
  { id: 'USR-001', name: 'Aditya Rao', email: 'aditya.rao@servicedesk.com', role: 'Admin', status: 'Active', lastLogin: '2026-06-30 09:12', avatar: null },
  { id: 'USR-002', name: 'Nandini Kapoor', email: 'nandini.kapoor@servicedesk.com', role: 'Manager', status: 'Active', lastLogin: '2026-06-30 08:40', avatar: null },
  { id: 'USR-003', name: 'Vivek Sharma', email: 'vivek.sharma@servicedesk.com', role: 'Service Engineer', status: 'Active', lastLogin: '2026-06-29 18:02', avatar: null },
  { id: 'USR-004', name: 'Anjali Nair', email: 'anjali.nair@servicedesk.com', role: 'Service Engineer', status: 'Active', lastLogin: '2026-06-30 07:55', avatar: null },
  { id: 'USR-005', name: 'Rahul Verma', email: 'rahul.verma@servicedesk.com', role: 'Service Engineer', status: 'Active', lastLogin: '2026-06-28 16:20', avatar: null },
  { id: 'USR-006', name: 'Ishita Bose', email: 'ishita.bose@servicedesk.com', role: 'Call Agent', status: 'Active', lastLogin: '2026-06-30 09:00', avatar: null },
  { id: 'USR-007', name: 'Rakesh Pillai', email: 'rakesh.pillai@servicedesk.com', role: 'Call Agent', status: 'Active', lastLogin: '2026-06-29 17:45', avatar: null },
  { id: 'USR-008', name: 'Tarun Malhotra', email: 'tarun.malhotra@servicedesk.com', role: 'Viewer', status: 'Disabled', lastLogin: '2026-05-14 11:30', avatar: null },
  { id: 'USR-009', name: 'Sneha Iyer', email: 'sneha.iyer@servicedesk.com', role: 'Service Engineer', status: 'Active', lastLogin: '2026-06-30 08:10', avatar: null },
  { id: 'USR-010', name: 'Kunal Mehta', email: 'kunal.mehta@servicedesk.com', role: 'Service Engineer', status: 'Active', lastLogin: '2026-06-27 14:12', avatar: null },
  { id: 'USR-011', name: 'Pooja Singh', email: 'pooja.singh@servicedesk.com', role: 'Service Engineer', status: 'Active', lastLogin: '2026-06-30 07:30', avatar: null },
  { id: 'USR-012', name: 'Manager Two', email: 'manager.two@servicedesk.com', role: 'Manager', status: 'Active', lastLogin: '2026-06-30 06:50', avatar: null },
];

export function getUserById(id) {
  return users.find((u) => u.id === id);
}
