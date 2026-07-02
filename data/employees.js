/**
 * Dummy data — full internal employee directory (engineers + office staff).
 */
export const employees = [
  { id: 'EMP-101', name: 'Vivek Sharma', designation: 'Senior Service Engineer', department: 'Field Service', email: 'vivek.sharma@servicedesk.com', phone: '+91 90210 11220', joinDate: '2017-06-12', status: 'Active' },
  { id: 'EMP-102', name: 'Anjali Nair', designation: 'Senior Service Engineer', department: 'Field Service', email: 'anjali.nair@servicedesk.com', phone: '+91 90210 33445', joinDate: '2015-02-20', status: 'Active' },
  { id: 'EMP-103', name: 'Rahul Verma', designation: 'Service Engineer', department: 'Field Service', email: 'rahul.verma@servicedesk.com', phone: '+91 90210 55667', joinDate: '2019-09-01', status: 'Active' },
  { id: 'EMP-104', name: 'Sneha Iyer', designation: 'Service Engineer', department: 'Field Service', email: 'sneha.iyer@servicedesk.com', phone: '+91 90210 77889', joinDate: '2020-11-15', status: 'Active' },
  { id: 'EMP-105', name: 'Kunal Mehta', designation: 'Service Engineer', department: 'Field Service', email: 'kunal.mehta@servicedesk.com', phone: '+91 90210 99001', joinDate: '2018-03-27', status: 'Active' },
  { id: 'EMP-106', name: 'Pooja Singh', designation: 'Senior Service Engineer', department: 'Field Service', email: 'pooja.singh@servicedesk.com', phone: '+91 90210 20213', joinDate: '2016-07-08', status: 'Active' },
  { id: 'EMP-107', name: 'Arvind Kumar', designation: 'Junior Service Engineer', department: 'Field Service', email: 'arvind.kumar@servicedesk.com', phone: '+91 90210 44556', joinDate: '2021-05-19', status: 'Active' },
  { id: 'EMP-108', name: 'Ritika Bhatia', designation: 'Service Engineer', department: 'Field Service', email: 'ritika.bhatia@servicedesk.com', phone: '+91 90210 66778', joinDate: '2019-01-10', status: 'Active' },
  { id: 'EMP-109', name: 'Sameer Khan', designation: 'Service Engineer', department: 'Field Service', email: 'sameer.khan@servicedesk.com', phone: '+91 90210 88990', joinDate: '2018-08-22', status: 'Active' },
  { id: 'EMP-110', name: 'Aarti Joshi', designation: 'Senior Service Engineer', department: 'Field Service', email: 'aarti.joshi@servicedesk.com', phone: '+91 90210 10101', joinDate: '2017-04-04', status: 'Active' },
  { id: 'EMP-111', name: 'Aditya Rao', designation: 'Operations Head', department: 'Management', email: 'aditya.rao@servicedesk.com', phone: '+91 90210 12345', joinDate: '2014-01-15', status: 'Active' },
  { id: 'EMP-112', name: 'Ishita Bose', designation: 'Call Centre Agent', department: 'Customer Support', email: 'ishita.bose@servicedesk.com', phone: '+91 90210 54321', joinDate: '2022-02-01', status: 'Active' },
  { id: 'EMP-113', name: 'Rakesh Pillai', designation: 'Call Centre Agent', department: 'Customer Support', email: 'rakesh.pillai@servicedesk.com', phone: '+91 90210 65432', joinDate: '2021-10-11', status: 'Active' },
  { id: 'EMP-114', name: 'Nandini Kapoor', designation: 'Service Manager', department: 'Field Service', email: 'nandini.kapoor@servicedesk.com', phone: '+91 90210 76543', joinDate: '2016-12-05', status: 'Active' },
  { id: 'EMP-115', name: 'Tarun Malhotra', designation: 'Accounts Executive', department: 'Finance', email: 'tarun.malhotra@servicedesk.com', phone: '+91 90210 87654', joinDate: '2020-06-30', status: 'Inactive' },
];

export function getEmployeeById(id) {
  return employees.find((e) => e.id === id);
}
