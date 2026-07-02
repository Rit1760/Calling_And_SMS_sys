/**
 * Dummy data — field service engineers (subset of employees who attend calls).
 */
export const engineers = [
  { id: 'ENG-201', name: 'Vivek Sharma', avatar: null, specialization: 'CNC & Robotics', phone: '+91 90210 11220', email: 'vivek.sharma@servicedesk.com', status: 'On Call', rating: 4.8, activeCalls: 2, completedCalls: 132, region: 'Pune', experience: '8 yrs' },
  { id: 'ENG-202', name: 'Anjali Nair', avatar: null, specialization: 'Pharma Equipment', phone: '+91 90210 33445', email: 'anjali.nair@servicedesk.com', status: 'Available', rating: 4.9, activeCalls: 0, completedCalls: 156, region: 'Gurugram', experience: '10 yrs' },
  { id: 'ENG-203', name: 'Rahul Verma', avatar: null, specialization: 'Furnace & Metallurgy', phone: '+91 90210 55667', email: 'rahul.verma@servicedesk.com', status: 'On Call', rating: 4.6, activeCalls: 1, completedCalls: 98, region: 'Pune', experience: '6 yrs' },
  { id: 'ENG-204', name: 'Sneha Iyer', avatar: null, specialization: 'Textile Machines', phone: '+91 90210 77889', email: 'sneha.iyer@servicedesk.com', status: 'Offline', rating: 4.5, activeCalls: 0, completedCalls: 74, region: 'Coimbatore', experience: '5 yrs' },
  { id: 'ENG-205', name: 'Kunal Mehta', avatar: null, specialization: 'Plastics & Moulding', phone: '+91 90210 99001', email: 'kunal.mehta@servicedesk.com', status: 'Available', rating: 4.7, activeCalls: 0, completedCalls: 112, region: 'Bengaluru', experience: '7 yrs' },
  { id: 'ENG-206', name: 'Pooja Singh', avatar: null, specialization: 'Electronics Assembly', phone: '+91 90210 20213', email: 'pooja.singh@servicedesk.com', status: 'On Call', rating: 4.9, activeCalls: 3, completedCalls: 141, region: 'Hyderabad', experience: '9 yrs' },
  { id: 'ENG-207', name: 'Arvind Kumar', avatar: null, specialization: 'Cement Equipment', phone: '+91 90210 44556', email: 'arvind.kumar@servicedesk.com', status: 'Available', rating: 4.4, activeCalls: 0, completedCalls: 65, region: 'Jaipur', experience: '4 yrs' },
  { id: 'ENG-208', name: 'Ritika Bhatia', avatar: null, specialization: 'Utility Equipment', phone: '+91 90210 66778', email: 'ritika.bhatia@servicedesk.com', status: 'Offline', rating: 4.6, activeCalls: 0, completedCalls: 89, region: 'Kolkata', experience: '6 yrs' },
  { id: 'ENG-209', name: 'Sameer Khan', avatar: null, specialization: 'Automotive Robotics', phone: '+91 90210 88990', email: 'sameer.khan@servicedesk.com', status: 'On Call', rating: 4.7, activeCalls: 1, completedCalls: 103, region: 'Ahmedabad', experience: '7 yrs' },
  { id: 'ENG-210', name: 'Aarti Joshi', avatar: null, specialization: 'CNC & Robotics', phone: '+91 90210 10101', email: 'aarti.joshi@servicedesk.com', status: 'Available', rating: 4.8, activeCalls: 0, completedCalls: 121, region: 'Pune', experience: '8 yrs' },
];

export function getEngineerById(id) {
  return engineers.find((e) => e.id === id);
}

export const engineerStatusCounts = engineers.reduce(
  (acc, e) => {
    acc[e.status] = (acc[e.status] || 0) + 1;
    return acc;
  },
  { Available: 0, 'On Call': 0, Offline: 0 }
);
