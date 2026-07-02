
export const locations = [
  { id: 'LOC-2001', name: 'Vertex Steel — Chakan Plant', companyId: 'CMP-1001', address: 'Plot 14, MIDC Chakan Phase II', city: 'Pune', state: 'Maharashtra', pinCode: '410501', type: 'Manufacturing Plant', engineersAssigned: 3 },
  { id: 'LOC-2002', name: 'Vertex Steel — Head Office', companyId: 'CMP-1001', address: 'Tower B, Business Bay, Kharadi', city: 'Pune', state: 'Maharashtra', pinCode: '411014', type: 'Corporate Office', engineersAssigned: 1 },
  { id: 'LOC-2003', name: 'Bharat Auto — Sanand Unit', companyId: 'CMP-1002', address: 'GIDC Estate, Sanand', city: 'Ahmedabad', state: 'Gujarat', pinCode: '382110', type: 'Manufacturing Plant', engineersAssigned: 2 },
  { id: 'LOC-2004', name: 'Bharat Auto — Vatva Unit', companyId: 'CMP-1002', address: 'Phase III, Vatva GIDC', city: 'Ahmedabad', state: 'Gujarat', pinCode: '382445', type: 'Manufacturing Plant', engineersAssigned: 2 },
  { id: 'LOC-2005', name: 'Nova Textiles — Podanur Mill', companyId: 'CMP-1003', address: 'NH-47, Podanur', city: 'Coimbatore', state: 'Tamil Nadu', pinCode: '641023', type: 'Manufacturing Plant', engineersAssigned: 2 },
  { id: 'LOC-2006', name: 'Prime Plastics — Peenya Unit', companyId: 'CMP-1004', address: 'Peenya Industrial Area, Phase I', city: 'Bengaluru', state: 'Karnataka', pinCode: '560058', type: 'Manufacturing Plant', engineersAssigned: 1 },
  { id: 'LOC-2007', name: 'Skyline Pharma — IMT Manesar', companyId: 'CMP-1005', address: 'Sector 3, IMT Manesar', city: 'Gurugram', state: 'Haryana', pinCode: '122051', type: 'Manufacturing Plant', engineersAssigned: 3 },
  { id: 'LOC-2008', name: 'Orion Food — Salt Lake Facility', companyId: 'CMP-1006', address: 'Sector V, Salt Lake City', city: 'Kolkata', state: 'West Bengal', pinCode: '700091', type: 'Manufacturing Plant', engineersAssigned: 1 },
  { id: 'LOC-2009', name: 'Continental Cement — Sanganer Unit', companyId: 'CMP-1007', address: 'RIICO Industrial Area, Sanganer', city: 'Jaipur', state: 'Rajasthan', pinCode: '302029', type: 'Manufacturing Plant', engineersAssigned: 2 },
  { id: 'LOC-2010', name: 'Zenith Electronics — HITEC City', companyId: 'CMP-1008', address: 'HITEC City, Madhapur', city: 'Hyderabad', state: 'Telangana', pinCode: '500081', type: 'Manufacturing Plant', engineersAssigned: 2 },
];

export function getLocationsByCompany(companyId) {
  return locations.filter((l) => l.companyId === companyId);
}
