
export const dashboardStats = {
  todaysCalls: 8,
  openCalls: 5,
  pendingCalls: 4,
  inProgressCalls: 6,
  completedCalls: 6,
  closedCalls: 3,
  totalCustomers: 20,
  totalEngineers: 10,
  revenueMonth: 462300,
  avgResolutionHours: 6.4,
  customerSatisfaction: 4.7,
};

export const monthlyCallsTrend = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  created: [62, 74, 68, 81, 90, 96],
  resolved: [58, 70, 64, 76, 84, 88],
};

export const weeklyCallsTrend = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  created: [14, 18, 12, 20, 17, 9, 6],
  resolved: [12, 16, 13, 18, 15, 8, 5],
};

export const callStatusDistribution = {
  labels: ['Open', 'Assigned', 'Pending', 'In Progress', 'Completed', 'Closed', 'Cancelled'],
  values: [5, 4, 4, 6, 6, 3, 1],
};

export const callPriorityDistribution = {
  labels: ['Low', 'Medium', 'High', 'Critical'],
  values: [6, 8, 7, 3],
};

export const revenueTrend = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  revenue: [312000, 348000, 298000, 401000, 428000, 462300],
};

export const engineerPerformance = [
  { name: 'Anjali Nair', callsHandled: 21, avgResolutionHrs: 4.2, rating: 4.9, slaCompliance: 98 },
  { name: 'Pooja Singh', callsHandled: 24, avgResolutionHrs: 5.1, rating: 4.9, slaCompliance: 96 },
  { name: 'Vivek Sharma', callsHandled: 19, avgResolutionHrs: 5.6, rating: 4.8, slaCompliance: 94 },
  { name: 'Aarti Joshi', callsHandled: 17, avgResolutionHrs: 4.8, rating: 4.8, slaCompliance: 97 },
  { name: 'Kunal Mehta', callsHandled: 16, avgResolutionHrs: 6.0, rating: 4.7, slaCompliance: 92 },
  { name: 'Sameer Khan', callsHandled: 15, avgResolutionHrs: 5.3, rating: 4.7, slaCompliance: 93 },
  { name: 'Rahul Verma', callsHandled: 14, avgResolutionHrs: 6.7, rating: 4.6, slaCompliance: 90 },
  { name: 'Ritika Bhatia', callsHandled: 12, avgResolutionHrs: 7.1, rating: 4.6, slaCompliance: 89 },
  { name: 'Sneha Iyer', callsHandled: 11, avgResolutionHrs: 6.4, rating: 4.5, slaCompliance: 88 },
  { name: 'Arvind Kumar', callsHandled: 9, avgResolutionHrs: 7.8, rating: 4.4, slaCompliance: 85 },
];

export const customersByIndustry = {
  labels: ['Steel', 'Automotive', 'Textiles', 'Plastics', 'Pharma', 'Food', 'Cement', 'Electronics'],
  values: [4, 3, 3, 2, 3, 1, 2, 2],
};

export const recentActivity = [
  { id: 1, type: 'call', text: 'Vivek Sharma started work on TCK-50001', time: '10 min ago' },
  { id: 2, type: 'ticket', text: 'New ticket TCK-50020 created by Gaurav Bansal', time: '25 min ago' },
  { id: 3, type: 'report', text: 'Service report SR-6008 submitted', time: '1 hr ago' },
  { id: 4, type: 'invoice', text: 'Invoice INV-2026-0254 generated for Skyline Pharma', time: '2 hr ago' },
  { id: 5, type: 'sms', text: 'AMC reminder SMS sent to Karthik Iyer', time: '3 hr ago' },
  { id: 6, type: 'call', text: 'Sameer Khan reached site for TCK-50015', time: '4 hr ago' },
  { id: 7, type: 'user', text: 'New user Manager Two added by Aditya Rao', time: '5 hr ago' },
];
