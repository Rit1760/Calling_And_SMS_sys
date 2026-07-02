/**
 * Dummy data — permission matrix (module x role -> boolean).
 * Frontend-only representation for the Permissions admin page.
 */
export const permissionModules = [
  'Dashboard',
  'Customers',
  'Companies',
  'Calls / Tickets',
  'Engineers',
  'Employees',
  'AMC',
  'Warranty',
  'Invoices',
  'SMS',
  'Email',
  'Analytics',
  'Reports',
  'Audit Logs',
  'Users',
  'Roles & Permissions',
  'Settings',
];

export const roleNames = ['Admin', 'Manager', 'Service Engineer', 'Call Agent', 'Viewer'];

const FULL = () => ({ view: true, create: true, edit: true, delete: true });
const NONE = () => ({ view: false, create: false, edit: false, delete: false });
const VIEW_ONLY = () => ({ view: true, create: false, edit: false, delete: false });

export const permissionMatrix = {
  Admin: Object.fromEntries(permissionModules.map((m) => [m, FULL()])),
  Manager: Object.fromEntries(
    permissionModules.map((m) => [
      m,
      ['Users', 'Roles & Permissions', 'Settings'].includes(m)
        ? VIEW_ONLY()
        : { view: true, create: true, edit: true, delete: false },
    ])
  ),
  'Service Engineer': Object.fromEntries(
    permissionModules.map((m) => [
      m,
      ['Calls / Tickets', 'AMC', 'Warranty'].includes(m)
        ? { view: true, create: false, edit: true, delete: false }
        : ['Dashboard', 'Customers', 'Engineers'].includes(m)
        ? VIEW_ONLY()
        : NONE(),
    ])
  ),
  'Call Agent': Object.fromEntries(
    permissionModules.map((m) => [
      m,
      ['Calls / Tickets', 'Customers', 'SMS', 'Email'].includes(m)
        ? { view: true, create: true, edit: true, delete: false }
        : ['Dashboard'].includes(m)
        ? VIEW_ONLY()
        : NONE(),
    ])
  ),
  Viewer: Object.fromEntries(
    permissionModules.map((m) => [
      m,
      ['Dashboard', 'Analytics', 'Reports'].includes(m) ? VIEW_ONLY() : NONE(),
    ])
  ),
};
