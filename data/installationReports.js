/**
 * Dummy data — installation/commissioning reports for newly delivered machines.
 */
export const installationReports = [
  { id: 'IR-7001', customer: 'Farhan Sheikh', company: 'Prime Plastics & Polymers', machine: 'Injection Moulding Machine', model: 'IMM-350T', engineer: 'Kunal Mehta', installDate: '2026-06-06', siteReadiness: 'Ready', powerVerified: true, trialRun: 'Passed', customerTraining: true, status: 'Completed' },
  { id: 'IR-7002', customer: 'Kavya Rao', company: 'Zenith Electronics Mfg.', machine: 'Reflow Soldering Oven', model: 'RSO-8Z', engineer: 'Pooja Singh', installDate: '2023-11-12', siteReadiness: 'Ready', powerVerified: true, trialRun: 'Passed', customerTraining: true, status: 'Completed' },
  { id: 'IR-7003', customer: 'Priya Mehta', company: 'Bharat Auto Components', machine: 'Laser Cutting Machine', model: 'LCM-4KW', engineer: 'Sameer Khan', installDate: '2023-06-02', siteReadiness: 'Ready', powerVerified: true, trialRun: 'Passed', customerTraining: true, status: 'Completed' },
  { id: 'IR-7004', customer: 'Rohit Agarwal', company: 'Continental Cement Corp', machine: 'Rotary Kiln Assembly', model: 'RK-2200', engineer: 'Arvind Kumar', installDate: '2023-02-25', siteReadiness: 'Ready', powerVerified: true, trialRun: 'Passed', customerTraining: false, status: 'Pending Training' },
  { id: 'IR-7005', customer: 'Suresh Reddy', company: 'Prime Plastics & Polymers', machine: 'Injection Moulding Machine', model: 'IMM-350T', engineer: 'Kunal Mehta', installDate: '2023-08-10', siteReadiness: 'Ready', powerVerified: true, trialRun: 'Passed', customerTraining: true, status: 'Completed' },
  { id: 'IR-7006', customer: 'Neha Kapoor', company: 'Skyline Pharma Equipments', machine: 'Tablet Compression Machine', model: 'TCM-45D', engineer: 'Anjali Nair', installDate: '2023-01-03', siteReadiness: 'Ready', powerVerified: true, trialRun: 'Passed', customerTraining: true, status: 'Completed' },
  { id: 'IR-7007', customer: 'Arjun Nair', company: 'Zenith Electronics Mfg.', machine: 'SMT Pick & Place Line', model: 'SMT-P200', engineer: 'Pooja Singh', installDate: '2021-09-12', siteReadiness: 'Ready', powerVerified: false, trialRun: 'Scheduled', customerTraining: false, status: 'In Progress' },
];

export function getInstallationReportById(id) {
  return installationReports.find((r) => r.id === id);
}
