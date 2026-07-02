/**
 * Dummy data — service/AMC invoices.
 */
export const invoices = [
  { id: 'INV-2026-0301', customer: 'Rajesh Khanna', company: 'Vertex Steel Industries', relatedTo: 'TCK-50001', type: 'Service Call', amount: 18500, tax: 3330, total: 21830, issueDate: '2026-06-29', dueDate: '2026-07-13', status: 'Unpaid' },
  { id: 'INV-2026-0298', customer: 'Suresh Reddy', company: 'Prime Plastics & Polymers', relatedTo: 'TCK-50005', type: 'Service Call', amount: 9200, tax: 1656, total: 10856, issueDate: '2026-06-21', dueDate: '2026-07-05', status: 'Paid' },
  { id: 'INV-2026-0295', customer: 'Neha Kapoor', company: 'Skyline Pharma Equipments', relatedTo: 'TCK-50007', type: 'Service Call', amount: 12400, tax: 2232, total: 14632, issueDate: '2026-06-16', dueDate: '2026-06-30', status: 'Overdue' },
  { id: 'INV-2026-0290', customer: 'Rajesh Khanna', company: 'Vertex Steel Industries', relatedTo: 'AMC-8001', type: 'AMC Renewal', amount: 185000, tax: 33300, total: 218300, issueDate: '2026-03-14', dueDate: '2026-04-13', status: 'Paid' },
  { id: 'INV-2026-0287', customer: 'Sunita Deshmukh', company: 'Vertex Steel Industries', relatedTo: 'TCK-50012', type: 'Service Call', amount: 4800, tax: 864, total: 5664, issueDate: '2026-06-23', dueDate: '2026-07-07', status: 'Paid' },
  { id: 'INV-2026-0281', customer: 'Rohit Agarwal', company: 'Continental Cement Corp', relatedTo: 'TCK-50021', type: 'Service Call', amount: 15600, tax: 2808, total: 18408, issueDate: '2026-06-09', dueDate: '2026-06-23', status: 'Overdue' },
  { id: 'INV-2026-0278', customer: 'Farhan Sheikh', company: 'Prime Plastics & Polymers', relatedTo: 'IR-7001', type: 'Installation', amount: 22000, tax: 3960, total: 25960, issueDate: '2026-06-06', dueDate: '2026-06-20', status: 'Paid' },
  { id: 'INV-2026-0272', customer: 'Deepak Verma', company: 'Vertex Steel Industries', relatedTo: 'TCK-50022', type: 'Service Call', amount: 3200, tax: 576, total: 3776, issueDate: '2026-06-24', dueDate: '2026-07-08', status: 'Unpaid' },
  { id: 'INV-2026-0265', customer: 'Manoj Patil', company: 'Vertex Steel Industries', relatedTo: 'TCK-50017', type: 'Service Call', amount: 8800, tax: 1584, total: 10384, issueDate: '2026-06-11', dueDate: '2026-06-25', status: 'Paid' },
  { id: 'INV-2026-0260', customer: 'Arjun Nair', company: 'Zenith Electronics Mfg.', relatedTo: 'AMC-8007', type: 'AMC Renewal', amount: 176000, tax: 31680, total: 207680, issueDate: '2026-05-30', dueDate: '2026-06-14', status: 'Paid' },
  { id: 'INV-2026-0254', customer: 'Vikram Chauhan', company: 'Skyline Pharma Equipments', relatedTo: 'TCK-50008', type: 'Service Call', amount: 26500, tax: 4770, total: 31270, issueDate: '2026-06-30', dueDate: '2026-07-14', status: 'Unpaid' },
  { id: 'INV-2026-0249', customer: 'Karthik Iyer', company: 'Nova Textiles Ltd.', relatedTo: 'AMC-8008', type: 'AMC Renewal', amount: 74000, tax: 13320, total: 87320, issueDate: '2026-05-18', dueDate: '2026-06-02', status: 'Paid' },
];

export function getInvoiceById(id) {
  return invoices.find((i) => i.id === id);
}
