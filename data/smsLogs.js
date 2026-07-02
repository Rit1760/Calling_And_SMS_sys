/**
 * Dummy data — outgoing SMS log (Class SMS API + Twilio) for the SMS module.
 */
export const smsTemplates = [
  { id: 'TPL-S1', name: 'Ticket Created', body: 'Dear {{customer}}, your service ticket {{ticketId}} has been created. Our team will reach out shortly. — ServiceDesk Pro' },
  { id: 'TPL-S2', name: 'Engineer Assigned', body: '{{engineer}} has been assigned to your ticket {{ticketId}} and will arrive shortly.' },
  { id: 'TPL-S3', name: 'Engineer Reached', body: 'Our engineer {{engineer}} has reached your site for ticket {{ticketId}}.' },
  { id: 'TPL-S4', name: 'Work Completed', body: 'Ticket {{ticketId}} has been marked completed. Please share your feedback.' },
  { id: 'TPL-S5', name: 'AMC Reminder', body: 'Your AMC contract {{amcId}} is expiring on {{date}}. Contact us to renew.' },
  { id: 'TPL-S6', name: 'Warranty Expiry', body: 'Warranty for {{machine}} expires on {{date}}. Consider an AMC plan for continued coverage.' },
  { id: 'TPL-S7', name: 'OTP Verification', body: 'Your ServiceDesk Pro OTP is {{otp}}. Valid for 5 minutes. Do not share this code.' },
];

export const smsLogs = [
  { id: 'SMS-1001', to: '+91 98220 11234', customer: 'Rajesh Khanna', template: 'Ticket Created', message: 'Dear Rajesh Khanna, your service ticket TCK-50001 has been created.', status: 'Delivered', provider: 'Class SMS', sentAt: '2026-06-28 09:15' },
  { id: 'SMS-1002', to: '+91 98220 11234', customer: 'Rajesh Khanna', template: 'Engineer Assigned', message: 'Vivek Sharma has been assigned to your ticket TCK-50001.', status: 'Delivered', provider: 'Class SMS', sentAt: '2026-06-28 09:40' },
  { id: 'SMS-1003', to: '+91 89710 22334', customer: 'Suresh Reddy', template: 'Work Completed', message: 'Ticket TCK-50005 has been marked completed.', status: 'Delivered', provider: 'Twilio', sentAt: '2026-06-21 16:00' },
  { id: 'SMS-1004', to: '+91 90420 33445', customer: 'Karthik Iyer', template: 'AMC Reminder', message: 'Your AMC contract AMC-8008 renewal is due soon.', status: 'Failed', provider: 'Class SMS', sentAt: '2026-06-27 07:00' },
  { id: 'SMS-1005', to: '+91 98110 55223', customer: 'Neha Kapoor', template: 'OTP Verification', message: 'Your ServiceDesk Pro OTP is 483920. Valid for 5 minutes.', status: 'Delivered', provider: 'Twilio', sentAt: '2026-06-29 18:22' },
  { id: 'SMS-1006', to: '+91 94140 33556', customer: 'Rohit Agarwal', template: 'Engineer Reached', message: 'Our engineer Arvind Kumar has reached your site for ticket TCK-50009.', status: 'Pending', provider: 'Class SMS', sentAt: '2026-06-29 15:50' },
  { id: 'SMS-1007', to: '+91 90000 22110', customer: 'Arjun Nair', template: 'Warranty Expiry', message: 'Warranty for SMT Pick & Place Line expires on 2024-09-04.', status: 'Delivered', provider: 'Class SMS', sentAt: '2026-06-15 07:00' },
  { id: 'SMS-1008', to: '+91 99250 11223', customer: 'Amit Shah', template: 'Ticket Created', message: 'Dear Amit Shah, your service ticket TCK-50004 has been created.', status: 'Delivered', provider: 'Twilio', sentAt: '2026-06-30 07:30' },
];

export const smsStatusCounts = smsLogs.reduce((acc, s) => {
  acc[s.status] = (acc[s.status] || 0) + 1;
  return acc;
}, {});
