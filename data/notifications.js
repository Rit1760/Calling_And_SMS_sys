
export const notifications = [
  { id: 'NTF-1', type: 'critical', title: 'Critical ticket opened', message: 'TCK-50001 — CNC spindle overheating at Vertex Steel Industries.', time: '5 min ago', read: false },
  { id: 'NTF-2', type: 'success', title: 'Ticket resolved', message: 'TCK-50012 has been marked completed by Aarti Joshi.', time: '32 min ago', read: false },
  { id: 'NTF-3', type: 'warning', title: 'AMC expiring soon', message: 'AMC-8002 for Induction Furnace expires in 15 days.', time: '1 hr ago', read: false },
  { id: 'NTF-4', type: 'info', title: 'Engineer assigned', message: 'Vivek Sharma assigned to TCK-50002.', time: '2 hr ago', read: true },
  { id: 'NTF-5', type: 'info', title: 'New comment', message: 'Nandini Kapoor commented on TCK-50001.', time: '3 hr ago', read: true },
  { id: 'NTF-6', type: 'warning', title: 'Warranty expiring', message: 'WAR-9003 for Induction Furnace expires in 20 days.', time: '5 hr ago', read: true },
  { id: 'NTF-7', type: 'success', title: 'Invoice paid', message: 'INV-2026-0287 marked paid by Sunita Deshmukh.', time: 'Yesterday', read: true },
  { id: 'NTF-8', type: 'critical', title: 'SLA breach risk', message: 'TCK-50008 is nearing its 2-hour SLA window.', time: 'Yesterday', read: true },
  { id: 'NTF-9', type: 'info', title: 'New customer added', message: 'Gaurav Bansal added under Skyline Pharma Equipments.', time: '2 days ago', read: true },
  { id: 'NTF-10', type: 'info', title: 'Report submitted', message: 'Service report SR-6008 submitted by Vivek Sharma.', time: '2 days ago', read: true },
];

export const unreadNotificationCount = notifications.filter((n) => !n.read).length;
