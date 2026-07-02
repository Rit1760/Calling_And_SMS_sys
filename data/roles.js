/**
 * Dummy data — system roles (fixed role set per spec).
 */
export const roles = [
  { id: 'ROLE-1', name: 'Admin', description: 'Full system access — manage users, roles, settings and all modules.', usersCount: 2, color: 'accent' },
  { id: 'ROLE-2', name: 'Manager', description: 'Oversees operations — calls, engineers, reports and analytics.', usersCount: 3, color: 'info' },
  { id: 'ROLE-3', name: 'Service Engineer', description: 'Field engineer — views assigned calls, submits service reports.', usersCount: 10, color: 'success' },
  { id: 'ROLE-4', name: 'Call Agent', description: 'Call centre agent — creates and tracks customer tickets.', usersCount: 2, color: 'warning' },
  { id: 'ROLE-5', name: 'Viewer', description: 'Read-only access — dashboards and reports only.', usersCount: 1, color: 'tertiary' },
];

export function getRoleByName(name) {
  return roles.find((r) => r.name === name);
}
