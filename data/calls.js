
export const CALL_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
export const CALL_STATUSES = ['Open', 'Assigned', 'Pending', 'In Progress', 'Completed', 'Closed', 'Cancelled'];

export const calls = [
  {
    id: 'TCK-50001', subject: 'CNC spindle overheating during operation', customerId: 'CUST-3001', customer: 'Rajesh Khanna', company: 'Vertex Steel Industries', machineId: 'MCH-4001', machine: 'CNC Vertical Milling Center', priority: 'Critical', status: 'In Progress', engineerId: 'ENG-201', engineer: 'Vivek Sharma', createdAt: '2026-06-28T09:15:00', updatedAt: '2026-06-29T14:20:00', slaHours: 4,
    description: 'Spindle temperature crosses 85°C within 20 minutes of continuous operation, triggering auto-shutdown.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-28T09:15:00', by: 'Ishita Bose' },
      { label: 'Engineer Assigned', at: '2026-06-28T09:40:00', by: 'System' },
      { label: 'Engineer Reached Site', at: '2026-06-28T13:05:00', by: 'Vivek Sharma' },
      { label: 'Work Started', at: '2026-06-28T13:20:00', by: 'Vivek Sharma' },
    ],
    comments: [
      { author: 'Vivek Sharma', at: '2026-06-28T13:30:00', text: 'Coolant pump flow rate is below spec — replacing pump assembly.' },
      { author: 'Nandini Kapoor', at: '2026-06-29T10:00:00', text: 'Please expedite — production line is halted.' },
    ],
    attachments: [{ name: 'spindle_thermal_report.pdf', size: '842 KB' }],
  },
  {
    id: 'TCK-50002', subject: 'Hydraulic press brake pressure drop', customerId: 'CUST-3001', customer: 'Rajesh Khanna', company: 'Vertex Steel Industries', machineId: 'MCH-4002', machine: 'Hydraulic Press Brake', priority: 'High', status: 'Assigned', engineerId: 'ENG-201', engineer: 'Vivek Sharma', createdAt: '2026-06-29T11:00:00', updatedAt: '2026-06-29T11:45:00', slaHours: 8,
    description: 'Pressure gauge shows intermittent drop from 220 bar to 160 bar under load.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-29T11:00:00', by: 'Rakesh Pillai' },
      { label: 'Engineer Assigned', at: '2026-06-29T11:45:00', by: 'System' },
    ],
    comments: [],
    attachments: [],
  },
  {
    id: 'TCK-50003', subject: 'Induction furnace routine AMC check', customerId: 'CUST-3003', customer: 'Manoj Patil', company: 'Vertex Steel Industries', machineId: 'MCH-4003', machine: 'Induction Furnace', priority: 'Medium', status: 'Pending', engineerId: 'ENG-203', engineer: 'Rahul Verma', createdAt: '2026-06-27T08:00:00', updatedAt: '2026-06-28T09:00:00', slaHours: 24,
    description: 'Scheduled AMC preventive maintenance visit — quarterly check.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-27T08:00:00', by: 'System (AMC Scheduler)' },
      { label: 'Engineer Assigned', at: '2026-06-27T08:10:00', by: 'System' },
    ],
    comments: [{ author: 'Rahul Verma', at: '2026-06-28T09:00:00', text: 'Awaiting customer confirmation for site access on Monday.' }],
    attachments: [],
  },
  {
    id: 'TCK-50004', subject: 'Robotic weld arm calibration drift', customerId: 'CUST-3004', customer: 'Amit Shah', company: 'Bharat Auto Components', machineId: 'MCH-4004', machine: 'Robotic Welding Arm', priority: 'High', status: 'Open', engineerId: null, engineer: null, createdAt: '2026-06-30T07:30:00', updatedAt: '2026-06-30T07:30:00', slaHours: 8,
    description: 'Weld seam offset by 2-3mm on new batch; suspect calibration drift after last firmware update.',
    timeline: [{ label: 'Ticket Created', at: '2026-06-30T07:30:00', by: 'Isha Malhotra' }],
    comments: [],
    attachments: [],
  },
  {
    id: 'TCK-50005', subject: 'Injection moulding machine mould change support', customerId: 'CUST-3008', customer: 'Suresh Reddy', company: 'Prime Plastics & Polymers', machineId: 'MCH-4005', machine: 'Injection Moulding Machine', priority: 'Low', status: 'Completed', engineerId: 'ENG-205', engineer: 'Kunal Mehta', createdAt: '2026-06-20T10:00:00', updatedAt: '2026-06-21T16:00:00', slaHours: 24,
    description: 'Assistance required for new mould tool installation and trial run.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-20T10:00:00', by: 'Farhan Sheikh' },
      { label: 'Engineer Assigned', at: '2026-06-20T10:20:00', by: 'System' },
      { label: 'Engineer Reached Site', at: '2026-06-21T09:00:00', by: 'Kunal Mehta' },
      { label: 'Work Started', at: '2026-06-21T09:15:00', by: 'Kunal Mehta' },
      { label: 'Work Completed', at: '2026-06-21T16:00:00', by: 'Kunal Mehta' },
    ],
    comments: [{ author: 'Kunal Mehta', at: '2026-06-21T16:00:00', text: 'Trial run successful — 3 sample parts within tolerance.' }],
    attachments: [{ name: 'trial_run_report.pdf', size: '1.2 MB' }],
  },
  {
    id: 'TCK-50006', subject: 'Circular knitting machine yarn tension fault', customerId: 'CUST-3006', customer: 'Karthik Iyer', company: 'Nova Textiles Ltd.', machineId: 'MCH-4006', machine: 'Circular Knitting Machine', priority: 'Medium', status: 'In Progress', engineerId: 'ENG-204', engineer: 'Sneha Iyer', createdAt: '2026-06-29T13:00:00', updatedAt: '2026-06-30T08:00:00', slaHours: 24,
    description: 'Uneven fabric tension causing frequent yarn breaks on feeders 4-6.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-29T13:00:00', by: 'Divya Ramanathan' },
      { label: 'Engineer Assigned', at: '2026-06-29T13:30:00', by: 'System' },
      { label: 'Engineer Reached Site', at: '2026-06-30T08:00:00', by: 'Sneha Iyer' },
    ],
    comments: [],
    attachments: [],
  },
  {
    id: 'TCK-50007', subject: 'Tablet compression machine punch wear', customerId: 'CUST-3009', customer: 'Neha Kapoor', company: 'Skyline Pharma Equipments', machineId: 'MCH-4007', machine: 'Tablet Compression Machine', priority: 'Medium', status: 'Closed', engineerId: 'ENG-202', engineer: 'Anjali Nair', createdAt: '2026-06-15T09:00:00', updatedAt: '2026-06-16T12:00:00', slaHours: 24,
    description: 'Visible wear on upper punch set causing tablet thickness variance.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-15T09:00:00', by: 'Neha Kapoor' },
      { label: 'Engineer Assigned', at: '2026-06-15T09:30:00', by: 'System' },
      { label: 'Work Completed', at: '2026-06-16T11:00:00', by: 'Anjali Nair' },
      { label: 'Ticket Closed', at: '2026-06-16T12:00:00', by: 'Neha Kapoor' },
    ],
    comments: [{ author: 'Neha Kapoor', at: '2026-06-16T12:00:00', text: 'Punch set replaced, tablets within spec now. Closing ticket.' }],
    attachments: [],
  },
  {
    id: 'TCK-50008', subject: 'Blister packing line — line down', customerId: 'CUST-3010', customer: 'Vikram Chauhan', company: 'Skyline Pharma Equipments', machineId: 'MCH-4008', machine: 'Blister Packing Line', priority: 'Critical', status: 'In Progress', engineerId: 'ENG-202', engineer: 'Anjali Nair', createdAt: '2026-06-30T06:45:00', updatedAt: '2026-06-30T09:10:00', slaHours: 2,
    description: 'Complete line stoppage — sealing station motor fault.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-30T06:45:00', by: 'Vikram Chauhan' },
      { label: 'Engineer Assigned', at: '2026-06-30T06:50:00', by: 'System' },
      { label: 'Engineer Reached Site', at: '2026-06-30T08:30:00', by: 'Anjali Nair' },
      { label: 'Work Started', at: '2026-06-30T08:45:00', by: 'Anjali Nair' },
    ],
    comments: [{ author: 'Anjali Nair', at: '2026-06-30T09:10:00', text: 'Motor confirmed burnt out — arranging replacement from Gurugram warehouse.' }],
    attachments: [{ name: 'motor_fault_photo.jpg', size: '2.1 MB' }],
  },
  {
    id: 'TCK-50009', subject: 'Rotary kiln vibration analysis request', customerId: 'CUST-3012', customer: 'Rohit Agarwal', company: 'Continental Cement Corp', machineId: 'MCH-4009', machine: 'Rotary Kiln Assembly', priority: 'High', status: 'Assigned', engineerId: 'ENG-207', engineer: 'Arvind Kumar', createdAt: '2026-06-29T15:00:00', updatedAt: '2026-06-29T15:40:00', slaHours: 12,
    description: 'Abnormal vibration detected near drive gearbox, requesting diagnostic visit.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-29T15:00:00', by: 'Meera Joshi' },
      { label: 'Engineer Assigned', at: '2026-06-29T15:40:00', by: 'System' },
    ],
    comments: [],
    attachments: [],
  },
  {
    id: 'TCK-50010', subject: 'SMT line placement accuracy issue', customerId: 'CUST-3014', customer: 'Arjun Nair', company: 'Zenith Electronics Mfg.', machineId: 'MCH-4010', machine: 'SMT Pick & Place Line', priority: 'High', status: 'Open', engineerId: null, engineer: null, createdAt: '2026-06-30T08:00:00', updatedAt: '2026-06-30T08:00:00', slaHours: 8,
    description: 'Component placement offset noticed on 0402 packages — nozzle calibration suspected.',
    timeline: [{ label: 'Ticket Created', at: '2026-06-30T08:00:00', by: 'Arjun Nair' }],
    comments: [],
    attachments: [],
  },
  {
    id: 'TCK-50011', subject: 'Reflow oven temperature profile deviation', customerId: 'CUST-3015', customer: 'Kavya Rao', company: 'Zenith Electronics Mfg.', machineId: 'MCH-4011', machine: 'Reflow Soldering Oven', priority: 'Medium', status: 'Pending', engineerId: 'ENG-206', engineer: 'Pooja Singh', createdAt: '2026-06-28T12:00:00', updatedAt: '2026-06-29T09:00:00', slaHours: 24,
    description: 'Zone 5 thermocouple reading 12°C below setpoint.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-28T12:00:00', by: 'Kavya Rao' },
      { label: 'Engineer Assigned', at: '2026-06-28T12:30:00', by: 'System' },
    ],
    comments: [{ author: 'Pooja Singh', at: '2026-06-29T09:00:00', text: 'Thermocouple replacement part ordered, ETA 2 days.' }],
    attachments: [],
  },
  {
    id: 'TCK-50012', subject: 'Air compressor unusual noise', customerId: 'CUST-3002', customer: 'Sunita Deshmukh', company: 'Vertex Steel Industries', machineId: 'MCH-4012', machine: 'Air Compressor Unit', priority: 'Low', status: 'Completed', engineerId: 'ENG-210', engineer: 'Aarti Joshi', createdAt: '2026-06-22T10:00:00', updatedAt: '2026-06-23T11:00:00', slaHours: 48,
    description: 'Grinding noise heard from compressor bearing housing during startup.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-22T10:00:00', by: 'Sunita Deshmukh' },
      { label: 'Engineer Assigned', at: '2026-06-22T10:30:00', by: 'System' },
      { label: 'Work Completed', at: '2026-06-23T11:00:00', by: 'Aarti Joshi' },
    ],
    comments: [],
    attachments: [],
  },
  {
    id: 'TCK-50013', subject: 'Boiler pressure relief valve check', customerId: 'CUST-3011', customer: 'Ananya Sen', company: 'Orion Food Processing', machineId: 'MCH-4013', machine: 'Boiler & Steam Generator', priority: 'Critical', status: 'Cancelled', engineerId: null, engineer: null, createdAt: '2026-06-18T09:00:00', updatedAt: '2026-06-18T17:00:00', slaHours: 4,
    description: 'Customer requested cancellation — internal maintenance team handled it.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-18T09:00:00', by: 'Ananya Sen' },
      { label: 'Ticket Cancelled', at: '2026-06-18T17:00:00', by: 'Ananya Sen' },
    ],
    comments: [{ author: 'Ananya Sen', at: '2026-06-18T17:00:00', text: 'Resolved internally, please cancel the visit.' }],
    attachments: [],
  },
  {
    id: 'TCK-50014', subject: 'Weighing scale calibration certificate renewal', customerId: 'CUST-3013', customer: 'Meera Joshi', company: 'Continental Cement Corp', machineId: 'MCH-4014', machine: 'Automatic Weighing Scale', priority: 'Low', status: 'Assigned', engineerId: 'ENG-207', engineer: 'Arvind Kumar', createdAt: '2026-06-29T10:00:00', updatedAt: '2026-06-29T10:30:00', slaHours: 48,
    description: 'Annual calibration certificate expiring — renewal visit needed.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-29T10:00:00', by: 'Meera Joshi' },
      { label: 'Engineer Assigned', at: '2026-06-29T10:30:00', by: 'System' },
    ],
    comments: [],
    attachments: [],
  },
  {
    id: 'TCK-50015', subject: 'Laser cutter beam alignment issue', customerId: 'CUST-3005', customer: 'Priya Mehta', company: 'Bharat Auto Components', machineId: 'MCH-4015', machine: 'Laser Cutting Machine', priority: 'High', status: 'In Progress', engineerId: 'ENG-209', engineer: 'Sameer Khan', createdAt: '2026-06-30T07:00:00', updatedAt: '2026-06-30T10:30:00', slaHours: 8,
    description: 'Cut edge quality degraded — beam appears misaligned after lens replacement.',
    timeline: [
      { label: 'Ticket Created', at: '2026-06-30T07:00:00', by: 'Priya Mehta' },
      { label: 'Engineer Assigned', at: '2026-06-30T07:20:00', by: 'System' },
      { label: 'Engineer Reached Site', at: '2026-06-30T10:00:00', by: 'Sameer Khan' },
      { label: 'Work Started', at: '2026-06-30T10:30:00', by: 'Sameer Khan' },
    ],
    comments: [],
    attachments: [],
  },
  { id: 'TCK-50016', subject: 'Preventive maintenance — Q3 schedule', customerId: 'CUST-3007', customer: 'Divya Ramanathan', company: 'Nova Textiles Ltd.', machineId: 'MCH-4006', machine: 'Circular Knitting Machine', priority: 'Low', status: 'Open', engineerId: null, engineer: null, createdAt: '2026-06-30T09:00:00', updatedAt: '2026-06-30T09:00:00', slaHours: 72, description: 'Quarterly PM visit as per AMC schedule.', timeline: [{ label: 'Ticket Created', at: '2026-06-30T09:00:00', by: 'System (AMC Scheduler)' }], comments: [], attachments: [] },
  { id: 'TCK-50017', subject: 'Furnace refractory lining inspection', customerId: 'CUST-3003', customer: 'Manoj Patil', company: 'Vertex Steel Industries', machineId: 'MCH-4003', machine: 'Induction Furnace', priority: 'Medium', status: 'Closed', engineerId: 'ENG-203', engineer: 'Rahul Verma', createdAt: '2026-06-10T09:00:00', updatedAt: '2026-06-11T15:00:00', slaHours: 24, description: 'Routine refractory wear inspection.', timeline: [{ label: 'Ticket Created', at: '2026-06-10T09:00:00', by: 'Manoj Patil' }, { label: 'Work Completed', at: '2026-06-11T15:00:00', by: 'Rahul Verma' }], comments: [], attachments: [] },
  { id: 'TCK-50018', subject: 'New machine installation support', customerId: 'CUST-3018', customer: 'Farhan Sheikh', company: 'Prime Plastics & Polymers', machineId: 'MCH-4005', machine: 'Injection Moulding Machine', priority: 'Medium', status: 'Completed', engineerId: 'ENG-205', engineer: 'Kunal Mehta', createdAt: '2026-06-05T09:00:00', updatedAt: '2026-06-06T17:00:00', slaHours: 48, description: 'On-site installation and commissioning of new unit.', timeline: [{ label: 'Ticket Created', at: '2026-06-05T09:00:00', by: 'Farhan Sheikh' }, { label: 'Work Completed', at: '2026-06-06T17:00:00', by: 'Kunal Mehta' }], comments: [], attachments: [] },
  { id: 'TCK-50019', subject: 'Electrical panel overheating alarm', customerId: 'CUST-3014', customer: 'Arjun Nair', company: 'Zenith Electronics Mfg.', machineId: 'MCH-4010', machine: 'SMT Pick & Place Line', priority: 'Critical', status: 'Pending', engineerId: 'ENG-206', engineer: 'Pooja Singh', createdAt: '2026-06-30T05:30:00', updatedAt: '2026-06-30T06:15:00', slaHours: 2, description: 'Control panel thermal alarm triggered twice this morning.', timeline: [{ label: 'Ticket Created', at: '2026-06-30T05:30:00', by: 'Arjun Nair' }, { label: 'Engineer Assigned', at: '2026-06-30T06:15:00', by: 'System' }], comments: [], attachments: [] },
  { id: 'TCK-50020', subject: 'AMC renewal walkthrough', customerId: 'CUST-3020', customer: 'Gaurav Bansal', company: 'Skyline Pharma Equipments', machineId: 'MCH-4007', machine: 'Tablet Compression Machine', priority: 'Low', status: 'Open', engineerId: null, engineer: null, createdAt: '2026-06-30T09:30:00', updatedAt: '2026-06-30T09:30:00', slaHours: 72, description: 'Walkthrough ahead of AMC renewal discussion.', timeline: [{ label: 'Ticket Created', at: '2026-06-30T09:30:00', by: 'Gaurav Bansal' }], comments: [], attachments: [] },
  { id: 'TCK-50021', subject: 'Gearbox oil leakage', customerId: 'CUST-3012', customer: 'Rohit Agarwal', company: 'Continental Cement Corp', machineId: 'MCH-4009', machine: 'Rotary Kiln Assembly', priority: 'High', status: 'Closed', engineerId: 'ENG-207', engineer: 'Arvind Kumar', createdAt: '2026-06-08T09:00:00', updatedAt: '2026-06-09T14:00:00', slaHours: 12, description: 'Minor oil seepage near gearbox flange.', timeline: [{ label: 'Ticket Created', at: '2026-06-08T09:00:00', by: 'Rohit Agarwal' }, { label: 'Work Completed', at: '2026-06-09T14:00:00', by: 'Arvind Kumar' }], comments: [], attachments: [] },
  { id: 'TCK-50022', subject: 'Compressor filter replacement', customerId: 'CUST-3016', customer: 'Deepak Verma', company: 'Vertex Steel Industries', machineId: 'MCH-4012', machine: 'Air Compressor Unit', priority: 'Low', status: 'Completed', engineerId: 'ENG-210', engineer: 'Aarti Joshi', createdAt: '2026-06-24T09:00:00', updatedAt: '2026-06-24T13:00:00', slaHours: 24, description: 'Routine filter and oil replacement.', timeline: [{ label: 'Ticket Created', at: '2026-06-24T09:00:00', by: 'Deepak Verma' }, { label: 'Work Completed', at: '2026-06-24T13:00:00', by: 'Aarti Joshi' }], comments: [], attachments: [] },
  { id: 'TCK-50023', subject: 'Welding arm safety sensor fault', customerId: 'CUST-3017', customer: 'Isha Malhotra', company: 'Bharat Auto Components', machineId: 'MCH-4004', machine: 'Robotic Welding Arm', priority: 'Critical', status: 'In Progress', engineerId: 'ENG-209', engineer: 'Sameer Khan', createdAt: '2026-06-30T06:00:00', updatedAt: '2026-06-30T09:45:00', slaHours: 4, description: 'Safety curtain sensor intermittently faulting, arm auto-stops mid-cycle.', timeline: [{ label: 'Ticket Created', at: '2026-06-30T06:00:00', by: 'Isha Malhotra' }, { label: 'Engineer Assigned', at: '2026-06-30T06:10:00', by: 'System' }, { label: 'Engineer Reached Site', at: '2026-06-30T09:00:00', by: 'Sameer Khan' }], comments: [], attachments: [] },
  { id: 'TCK-50024', subject: 'Knitting machine annual service', customerId: 'CUST-3019', customer: 'Sneha Kulkarni', company: 'Nova Textiles Ltd.', machineId: 'MCH-4006', machine: 'Circular Knitting Machine', priority: 'Medium', status: 'Assigned', engineerId: 'ENG-204', engineer: 'Sneha Iyer', createdAt: '2026-06-29T09:00:00', updatedAt: '2026-06-29T09:20:00', slaHours: 48, description: 'Annual full-service maintenance as per contract.', timeline: [{ label: 'Ticket Created', at: '2026-06-29T09:00:00', by: 'Sneha Kulkarni' }, { label: 'Engineer Assigned', at: '2026-06-29T09:20:00', by: 'System' }], comments: [], attachments: [] },
];

export function getCallById(id) {
  return calls.find((c) => c.id === id);
}

export const callStatusCounts = calls.reduce((acc, c) => {
  acc[c.status] = (acc[c.status] || 0) + 1;
  return acc;
}, {});
