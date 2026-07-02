/**
 * Sidebar navigation structure — grouped sections mirror the module list
 * from the product spec. Shared by Sidebar.jsx and any breadcrumb helpers.
 */
export const navSections = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', href: '/dashboard', icon: 'dashboard' }],
  },
  {
    label: 'CRM',
    items: [
      { label: 'Customers', href: '/customers', icon: 'customers' },
      { label: 'Companies', href: '/companies', icon: 'company' },
      { label: 'Locations', href: '/locations', icon: 'location' },
      { label: 'Machines', href: '/machines', icon: 'machine' },
    ],
  },
  {
    label: 'Workforce',
    items: [
      { label: 'Employees', href: '/employees', icon: 'employee' },
      { label: 'Engineers', href: '/engineers', icon: 'engineer' },
    ],
  },
  {
    label: 'Service Desk',
    items: [
      { label: 'Calls', href: '/calls', icon: 'calls', badge: 5 },
      { label: 'Service Reports', href: '/service-reports', icon: 'serviceReport' },
      { label: 'Installation Reports', href: '/installation-reports', icon: 'installReport' },
      { label: 'AMC', href: '/amc', icon: 'amc' },
      { label: 'Warranty', href: '/warranty', icon: 'warranty' },
      { label: 'Invoices', href: '/invoices', icon: 'invoices' },
    ],
  },
  {
    label: 'Communication',
    items: [
      { label: 'SMS', href: '/sms', icon: 'sms' },
      { label: 'Email', href: '/email', icon: 'email' },
      { label: 'Notifications', href: '/notifications', icon: 'notifications' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Analytics', href: '/analytics', icon: 'analytics' },
      { label: 'Reports', href: '/reports', icon: 'reports' },
    ],
  },
  {
    label: 'Administration',
    items: [
      { label: 'Audit Logs', href: '/audit-logs', icon: 'auditLogs' },
      { label: 'Users', href: '/users', icon: 'users' },
      { label: 'Roles', href: '/roles', icon: 'roles' },
      { label: 'Permissions', href: '/permissions', icon: 'permissions' },
      { label: 'Settings', href: '/settings', icon: 'settings' },
    ],
  },
];

export function findNavLabel(pathname) {
  for (const section of navSections) {
    for (const item of section.items) {
      if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return item.label;
    }
  }
  return 'Dashboard';
}
