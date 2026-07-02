
export const emailTemplates = [
  { id: 'TPL-E1', name: 'Welcome Email', subject: 'Welcome to ServiceDesk Pro' },
  { id: 'TPL-E2', name: 'Password Reset', subject: 'Reset your ServiceDesk Pro password' },
  { id: 'TPL-E3', name: 'Service Completion', subject: 'Your service ticket has been completed' },
  { id: 'TPL-E4', name: 'AMC Renewal Reminder', subject: 'Your AMC contract is expiring soon' },
  { id: 'TPL-E5', name: 'Invoice Generated', subject: 'New invoice from ServiceDesk Pro' },
];

export const emailLogs = [
  { id: 'EML-1001', to: 'rajesh.khanna@vertexsteel.com', customer: 'Rajesh Khanna', subject: 'Your service ticket has been completed', template: 'Service Completion', status: 'Delivered', sentAt: '2026-06-21 16:05' },
  { id: 'EML-1002', to: 'karthik.iyer@novatextiles.com', customer: 'Karthik Iyer', subject: 'Your AMC contract is expiring soon', template: 'AMC Renewal Reminder', status: 'Delivered', sentAt: '2026-06-27 07:02' },
  { id: 'EML-1003', to: 'sneha.iyer@servicedesk.com', customer: 'Sneha Iyer', subject: 'Reset your ServiceDesk Pro password', template: 'Password Reset', status: 'Delivered', sentAt: '2026-06-24 08:03' },
  { id: 'EML-1004', to: 'manager.two@servicedesk.com', customer: 'Manager Two', subject: 'Welcome to ServiceDesk Pro', template: 'Welcome Email', status: 'Delivered', sentAt: '2026-06-25 10:15' },
  { id: 'EML-1005', to: 'rohit.agarwal@ccc.com', customer: 'Rohit Agarwal', subject: 'New invoice from ServiceDesk Pro', template: 'Invoice Generated', status: 'Bounced', sentAt: '2026-06-09 14:05' },
  { id: 'EML-1006', to: 'suresh.reddy@primeplastics.com', customer: 'Suresh Reddy', subject: 'New invoice from ServiceDesk Pro', template: 'Invoice Generated', status: 'Delivered', sentAt: '2026-06-21 16:10' },
  { id: 'EML-1007', to: 'arjun.nair@zenithelec.com', customer: 'Arjun Nair', subject: 'Your AMC contract is expiring soon', template: 'AMC Renewal Reminder', status: 'Pending', sentAt: '2026-06-30 07:00' },
];

export const emailStatusCounts = emailLogs.reduce((acc, e) => {
  acc[e.status] = (acc[e.status] || 0) + 1;
  return acc;
}, {});
