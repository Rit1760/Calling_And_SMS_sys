/**
 * Dummy data — client companies (the manufacturing customers' businesses).
 * Frontend-only fixtures; no backend/API is wired up yet.
 */
export const companies = [
  { id: 'CMP-1001', name: 'Vertex Steel Industries', industry: 'Steel & Metallurgy', gst: '27AAFCV1234K1Z5', customers: 3, machines: 12, city: 'Pune', state: 'Maharashtra', status: 'Active' },
  { id: 'CMP-1002', name: 'Bharat Auto Components', industry: 'Automotive', gst: '24AAACB5678L1Z2', customers: 2, machines: 9, city: 'Ahmedabad', state: 'Gujarat', status: 'Active' },
  { id: 'CMP-1003', name: 'Nova Textiles Ltd.', industry: 'Textiles', gst: '33AAECN4321M1Z8', customers: 2, machines: 6, city: 'Coimbatore', state: 'Tamil Nadu', status: 'Active' },
  { id: 'CMP-1004', name: 'Prime Plastics & Polymers', industry: 'Plastics', gst: '29AABCP9988N1Z1', customers: 1, machines: 5, city: 'Bengaluru', state: 'Karnataka', status: 'Active' },
  { id: 'CMP-1005', name: 'Skyline Pharma Equipments', industry: 'Pharmaceutical', gst: '06AACCS3345P1Z9', customers: 2, machines: 7, city: 'Gurugram', state: 'Haryana', status: 'Active' },
  { id: 'CMP-1006', name: 'Orion Food Processing', industry: 'Food & Beverage', gst: '19AABCO2211Q1Z4', customers: 1, machines: 4, city: 'Kolkata', state: 'West Bengal', status: 'Inactive' },
  { id: 'CMP-1007', name: 'Continental Cement Corp', industry: 'Cement & Construction', gst: '08AAACC7766R1Z6', customers: 2, machines: 8, city: 'Jaipur', state: 'Rajasthan', status: 'Active' },
  { id: 'CMP-1008', name: 'Zenith Electronics Mfg.', industry: 'Electronics', gst: '36AABCZ4432S1Z3', customers: 2, machines: 10, city: 'Hyderabad', state: 'Telangana', status: 'Active' },
];

export function getCompanyById(id) {
  return companies.find((c) => c.id === id);
}
