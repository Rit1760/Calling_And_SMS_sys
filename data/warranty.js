/**
 * Dummy data — warranty tracking per machine.
 */
export const warranties = [
  { id: 'WAR-9001', customer: 'Rajesh Khanna', machine: 'CNC Vertical Milling Center', serialNo: 'VX850-22011', startDate: '2022-03-14', endDate: '2025-03-13', type: 'Standard (3 Yr)', status: 'Active', claimsMade: 1 },
  { id: 'WAR-9002', customer: 'Rajesh Khanna', machine: 'Hydraulic Press Brake', serialNo: 'HB220-21987', startDate: '2021-11-02', endDate: '2024-11-01', type: 'Standard (3 Yr)', status: 'Expired', claimsMade: 2 },
  { id: 'WAR-9003', customer: 'Manoj Patil', machine: 'Induction Furnace', serialNo: 'IF1500-20456', startDate: '2021-11-02', endDate: '2024-11-01', type: 'Extended (3 Yr)', status: 'Expiring Soon', claimsMade: 0 },
  { id: 'WAR-9004', customer: 'Amit Shah', machine: 'Robotic Welding Arm', serialNo: 'RW6X-23112', startDate: '2020-07-21', endDate: '2023-07-20', type: 'Standard (3 Yr)', status: 'Expired', claimsMade: 3 },
  { id: 'WAR-9005', customer: 'Suresh Reddy', machine: 'Injection Moulding Machine', serialNo: 'IM350-22873', startDate: '2023-08-04', endDate: '2026-08-03', type: 'Standard (3 Yr)', status: 'Active', claimsMade: 0 },
  { id: 'WAR-9006', customer: 'Karthik Iyer', machine: 'Circular Knitting Machine', serialNo: 'CK30-21334', startDate: '2022-09-18', endDate: '2025-09-17', type: 'Standard (3 Yr)', status: 'Active', claimsMade: 1 },
  { id: 'WAR-9007', customer: 'Neha Kapoor', machine: 'Tablet Compression Machine', serialNo: 'TC45-20099', startDate: '2022-12-27', endDate: '2025-12-26', type: 'Extended (3 Yr)', status: 'Active', claimsMade: 0 },
  { id: 'WAR-9008', customer: 'Vikram Chauhan', machine: 'Blister Packing Line', serialNo: 'BP100-19654', startDate: '2021-06-15', endDate: '2024-06-14', type: 'Standard (3 Yr)', status: 'Expired', claimsMade: 2 },
  { id: 'WAR-9009', customer: 'Rohit Agarwal', machine: 'Rotary Kiln Assembly', serialNo: 'RK2200-18234', startDate: '2023-02-19', endDate: '2026-02-18', type: 'Extended (3 Yr)', status: 'Active', claimsMade: 0 },
  { id: 'WAR-9010', customer: 'Arjun Nair', machine: 'SMT Pick & Place Line', serialNo: 'SP200-22456', startDate: '2021-09-05', endDate: '2024-09-04', type: 'Standard (3 Yr)', status: 'Expiring Soon', claimsMade: 1 },
  { id: 'WAR-9011', customer: 'Kavya Rao', machine: 'Reflow Soldering Oven', serialNo: 'RS8Z-23887', startDate: '2023-11-11', endDate: '2026-11-10', type: 'Standard (3 Yr)', status: 'Active', claimsMade: 0 },
  { id: 'WAR-9012', customer: 'Ananya Sen', machine: 'Boiler & Steam Generator', serialNo: 'BS500-20765', startDate: '2020-10-09', endDate: '2023-10-08', type: 'Standard (3 Yr)', status: 'Expired', claimsMade: 1 },
];

export function getWarrantyById(id) {
  return warranties.find((w) => w.id === id);
}
