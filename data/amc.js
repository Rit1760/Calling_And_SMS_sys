/**
 * Dummy data — Annual Maintenance Contracts.
 */
export const amcContracts = [
  { id: 'AMC-8001', customer: 'Rajesh Khanna', company: 'Vertex Steel Industries', machine: 'CNC Vertical Milling Center', contractType: 'Comprehensive', startDate: '2025-03-14', endDate: '2027-03-13', visitsTotal: 4, visitsCompleted: 2, value: 185000, status: 'Active' },
  { id: 'AMC-8002', customer: 'Manoj Patil', company: 'Vertex Steel Industries', machine: 'Induction Furnace', contractType: 'Non-Comprehensive', startDate: '2024-11-02', endDate: '2025-11-01', visitsTotal: 4, visitsCompleted: 3, value: 96000, status: 'Expiring Soon' },
  { id: 'AMC-8003', customer: 'Suresh Reddy', company: 'Prime Plastics & Polymers', machine: 'Injection Moulding Machine', contractType: 'Comprehensive', startDate: '2025-08-04', endDate: '2027-08-03', visitsTotal: 4, visitsCompleted: 1, value: 142000, status: 'Active' },
  { id: 'AMC-8004', customer: 'Neha Kapoor', company: 'Skyline Pharma Equipments', machine: 'Tablet Compression Machine', contractType: 'Comprehensive', startDate: '2025-12-27', endDate: '2027-12-26', visitsTotal: 4, visitsCompleted: 0, value: 210000, status: 'Active' },
  { id: 'AMC-8005', customer: 'Vikram Chauhan', company: 'Skyline Pharma Equipments', machine: 'Blister Packing Line', contractType: 'Non-Comprehensive', startDate: '2024-06-15', endDate: '2025-06-14', visitsTotal: 4, visitsCompleted: 4, value: 88000, status: 'Expired' },
  { id: 'AMC-8006', customer: 'Rohit Agarwal', company: 'Continental Cement Corp', machine: 'Rotary Kiln Assembly', contractType: 'Comprehensive', startDate: '2026-02-19', endDate: '2028-02-18', visitsTotal: 4, visitsCompleted: 0, value: 320000, status: 'Active' },
  { id: 'AMC-8007', customer: 'Arjun Nair', company: 'Zenith Electronics Mfg.', machine: 'SMT Pick & Place Line', contractType: 'Comprehensive', startDate: '2024-09-05', endDate: '2025-09-04', visitsTotal: 4, visitsCompleted: 3, value: 176000, status: 'Expiring Soon' },
  { id: 'AMC-8008', customer: 'Karthik Iyer', company: 'Nova Textiles Ltd.', machine: 'Circular Knitting Machine', contractType: 'Non-Comprehensive', startDate: '2025-09-18', endDate: '2027-09-17', visitsTotal: 4, visitsCompleted: 1, value: 74000, status: 'Active' },
  { id: 'AMC-8009', customer: 'Ananya Sen', company: 'Orion Food Processing', machine: 'Boiler & Steam Generator', contractType: 'Comprehensive', startDate: '2023-10-09', endDate: '2024-10-08', visitsTotal: 4, visitsCompleted: 4, value: 128000, status: 'Expired' },
  { id: 'AMC-8010', customer: 'Meera Joshi', company: 'Continental Cement Corp', machine: 'Automatic Weighing Scale', contractType: 'Non-Comprehensive', startDate: '2025-04-23', endDate: '2027-04-22', visitsTotal: 4, visitsCompleted: 1, value: 52000, status: 'Active' },
];

export function getAmcById(id) {
  return amcContracts.find((a) => a.id === id);
}
