
export const machines = [
  { id: 'MCH-4001', name: 'CNC Vertical Milling Center', model: 'VMC-850X', serialNo: 'VX850-22011', customerId: 'CUST-3001', customer: 'Rajesh Khanna', category: 'CNC Machine', purchaseDate: '2022-03-14', warrantyEnd: '2025-03-13', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4002', name: 'Hydraulic Press Brake', model: 'HPB-220T', serialNo: 'HB220-21987', customerId: 'CUST-3001', customer: 'Rajesh Khanna', category: 'Press Machine', purchaseDate: '2021-11-02', warrantyEnd: '2024-11-01', amcStatus: 'Expired', status: 'Operational' },
  { id: 'MCH-4003', name: 'Induction Furnace', model: 'IF-1500KW', serialNo: 'IF1500-20456', customerId: 'CUST-3003', customer: 'Manoj Patil', category: 'Furnace', purchaseDate: '2021-11-02', warrantyEnd: '2024-11-01', amcStatus: 'Expiring Soon', status: 'Under Maintenance' },
  { id: 'MCH-4004', name: 'Robotic Welding Arm', model: 'RWA-6X', serialNo: 'RW6X-23112', customerId: 'CUST-3004', customer: 'Amit Shah', category: 'Robotics', purchaseDate: '2020-07-21', warrantyEnd: '2023-07-20', amcStatus: 'Expired', status: 'Operational' },
  { id: 'MCH-4005', name: 'Injection Moulding Machine', model: 'IMM-350T', serialNo: 'IM350-22873', customerId: 'CUST-3008', customer: 'Suresh Reddy', category: 'Moulding Machine', purchaseDate: '2023-08-04', warrantyEnd: '2026-08-03', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4006', name: 'Circular Knitting Machine', model: 'CKM-30G', serialNo: 'CK30-21334', customerId: 'CUST-3006', customer: 'Karthik Iyer', category: 'Textile Machine', purchaseDate: '2022-09-18', warrantyEnd: '2025-09-17', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4007', name: 'Tablet Compression Machine', model: 'TCM-45D', serialNo: 'TC45-20099', customerId: 'CUST-3009', customer: 'Neha Kapoor', category: 'Pharma Equipment', purchaseDate: '2022-12-27', warrantyEnd: '2025-12-26', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4008', name: 'Blister Packing Line', model: 'BPL-100', serialNo: 'BP100-19654', customerId: 'CUST-3010', customer: 'Vikram Chauhan', category: 'Pharma Equipment', purchaseDate: '2021-06-15', warrantyEnd: '2024-06-14', amcStatus: 'Expired', status: 'Down' },
  { id: 'MCH-4009', name: 'Rotary Kiln Assembly', model: 'RK-2200', serialNo: 'RK2200-18234', customerId: 'CUST-3012', customer: 'Rohit Agarwal', category: 'Cement Equipment', purchaseDate: '2023-02-19', warrantyEnd: '2026-02-18', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4010', name: 'SMT Pick & Place Line', model: 'SMT-P200', serialNo: 'SP200-22456', customerId: 'CUST-3014', customer: 'Arjun Nair', category: 'Electronics Assembly', purchaseDate: '2021-09-05', warrantyEnd: '2024-09-04', amcStatus: 'Expiring Soon', status: 'Operational' },
  { id: 'MCH-4011', name: 'Reflow Soldering Oven', model: 'RSO-8Z', serialNo: 'RS8Z-23887', customerId: 'CUST-3015', customer: 'Kavya Rao', category: 'Electronics Assembly', purchaseDate: '2023-11-11', warrantyEnd: '2026-11-10', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4012', name: 'Air Compressor Unit', model: 'ACU-75HP', serialNo: 'AC75-19003', customerId: 'CUST-3002', customer: 'Sunita Deshmukh', category: 'Utility Equipment', purchaseDate: '2023-01-09', warrantyEnd: '2026-01-08', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4013', name: 'Boiler & Steam Generator', model: 'BSG-500L', serialNo: 'BS500-20765', customerId: 'CUST-3011', customer: 'Ananya Sen', category: 'Utility Equipment', purchaseDate: '2020-10-09', warrantyEnd: '2023-10-08', amcStatus: 'Expired', status: 'Under Maintenance' },
  { id: 'MCH-4014', name: 'Automatic Weighing Scale', model: 'AWS-2K', serialNo: 'AW2K-22990', customerId: 'CUST-3013', customer: 'Meera Joshi', category: 'Utility Equipment', purchaseDate: '2022-04-23', warrantyEnd: '2025-04-22', amcStatus: 'Active', status: 'Operational' },
  { id: 'MCH-4015', name: 'Laser Cutting Machine', model: 'LCM-4KW', serialNo: 'LC4KW-23321', customerId: 'CUST-3005', customer: 'Priya Mehta', category: 'CNC Machine', purchaseDate: '2023-05-30', warrantyEnd: '2026-05-29', amcStatus: 'Active', status: 'Operational' },
];

export function getMachinesByCustomer(customerId) {
  return machines.filter((m) => m.customerId === customerId);
}
