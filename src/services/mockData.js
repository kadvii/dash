// Mock data for the Ticket Management System

export const employees = [
  { id: 1, name: 'Alex Johnson', email: 'admin@company.com', role: 'admin', department: 'IT', status: 'active', avatar: 'AJ', joined: '2023-01-15' },
  { id: 2, name: 'Sarah Miller', email: 'sarah@company.com', role: 'employee', department: 'HR', status: 'active', avatar: 'SM', joined: '2023-03-22' },
  { id: 3, name: 'James Carter', email: 'james@company.com', role: 'employee', department: 'Finance', status: 'active', avatar: 'JC', joined: '2023-05-10' },
  { id: 4, name: 'Emily Davis', email: 'emily@company.com', role: 'employee', department: 'Marketing', status: 'active', avatar: 'ED', joined: '2023-07-01' },
  { id: 5, name: 'Michael Brown', email: 'michael@company.com', role: 'employee', department: 'IT', status: 'inactive', avatar: 'MB', joined: '2022-11-05' },
  { id: 6, name: 'Olivia Wilson', email: 'olivia@company.com', role: 'employee', department: 'Sales', status: 'active', avatar: 'OW', joined: '2024-01-20' },
  { id: 7, name: 'Daniel Martinez', email: 'daniel@company.com', role: 'employee', department: 'Operations', status: 'active', avatar: 'DM', joined: '2023-09-14' },
  { id: 8, name: 'Sophia Anderson', email: 'sophia@company.com', role: 'employee', department: 'Legal', status: 'active', avatar: 'SA', joined: '2024-02-28' },
];

export const tickets = [
  { id: 'TKT-001', title: 'Cannot access company email', description: 'Getting authentication error when trying to log into Outlook. This started happening after the recent password policy change. I have tried resetting my password multiple times but the issue persists.', status: 'open', priority: 'high', department: 'IT', createdBy: 'Sarah Miller', assignedTo: 'Alex Johnson', createdAt: '2026-03-13', tags: ['Email', 'Authentication'], sla: '2026-03-15' },
  { id: 'TKT-002', title: 'Laptop overheating frequently', description: 'My laptop has been overheating and shutting down unexpectedly. It happens mainly when running Excel reports with large datasets.', status: 'in-progress', priority: 'medium', department: 'IT', createdBy: 'James Carter', assignedTo: 'Alex Johnson', createdAt: '2026-03-12', tags: ['Hardware', 'Laptop'], sla: '2026-03-16' },
  { id: 'TKT-003', title: 'VPN connection dropping', description: 'VPN disconnects every 30 minutes while working remotely. Very disruptive to productivity.', status: 'open', priority: 'high', department: 'IT', createdBy: 'Emily Davis', assignedTo: 'Michael Brown', createdAt: '2026-03-11', tags: ['Network', 'VPN'], sla: '2026-03-14' },
  { id: 'TKT-004', title: 'Request for new monitor', description: 'I need a second monitor for my workstation to improve productivity when working with multiple applications.', status: 'closed', priority: 'low', department: 'IT', createdBy: 'Olivia Wilson', assignedTo: 'Alex Johnson', createdAt: '2026-03-08', tags: ['Hardware'], sla: '2026-03-20' },
  { id: 'TKT-005', title: 'Printer not working on 3rd floor', description: 'The HP LaserJet on the 3rd floor is showing an offline status. IT has been notified twice but issue remains.', status: 'in-progress', priority: 'medium', department: 'IT', createdBy: 'Daniel Martinez', assignedTo: 'Michael Brown', createdAt: '2026-03-10', tags: ['Hardware', 'Printer'], sla: '2026-03-17' },
  { id: 'TKT-006', title: 'Software license expired - Photoshop', description: 'The Adobe Photoshop license has expired for the design team. Need renewal ASAP.', status: 'open', priority: 'high', department: 'IT', createdBy: 'Emily Davis', assignedTo: 'Alex Johnson', createdAt: '2026-03-14', tags: ['Software', 'License'], sla: '2026-03-15' },
  { id: 'TKT-007', title: 'Slow network in Building B', description: 'Network speed is very slow in the east wing of Building B. Downloads are taking 10x longer than normal.', status: 'in-progress', priority: 'medium', department: 'IT', createdBy: 'Sophia Anderson', assignedTo: 'Alex Johnson', createdAt: '2026-03-09', tags: ['Network'], sla: '2026-03-18' },
  { id: 'TKT-008', title: 'New employee onboarding - PC setup', description: 'New hire starting Monday needs a PC setup with standard software stack.', status: 'closed', priority: 'high', department: 'HR', createdBy: 'Sarah Miller', assignedTo: 'Alex Johnson', createdAt: '2026-03-06', tags: ['Onboarding', 'Hardware'], sla: '2026-03-09' },
  { id: 'TKT-009', title: 'CRM software crashing', description: 'Salesforce keeps crashing when accessing the Reports module. Multiple users affected.', status: 'open', priority: 'high', department: 'Sales', createdBy: 'Olivia Wilson', assignedTo: 'Michael Brown', createdAt: '2026-03-13', tags: ['Software', 'CRM'], sla: '2026-03-15' },
  { id: 'TKT-010', title: 'Reset 2FA device for remote user', description: 'Remote employee lost their phone and cannot log in due to 2FA. Needs account recovery.', status: 'closed', priority: 'medium', department: 'IT', createdBy: 'James Carter', assignedTo: 'Alex Johnson', createdAt: '2026-03-07', tags: ['Security', 'Authentication'], sla: '2026-03-10' },
  { id: 'TKT-011', title: 'Keyboard not working properly', description: 'Several keys on my keyboard are not registering correctly. Mostly affects number row.', status: 'open', priority: 'low', department: 'IT', createdBy: 'Daniel Martinez', assignedTo: 'Michael Brown', createdAt: '2026-03-14', tags: ['Hardware'], sla: '2026-03-21' },
  { id: 'TKT-012', title: 'Cloud storage quota exceeded', description: 'Our team OneDrive has exceeded its storage limit. Need quota increase or cleanup assistance.', status: 'in-progress', priority: 'medium', department: 'Finance', createdBy: 'James Carter', assignedTo: 'Alex Johnson', createdAt: '2026-03-11', tags: ['Software', 'Storage'], sla: '2026-03-19' },
];

export const comments = {
  'TKT-001': [
    { id: 1, author: 'Alex Johnson', avatar: 'AJ', text: 'I have reset your account in Active Directory. Please try logging in again and let me know if the issue persists.', timestamp: '2026-03-13 09:15' },
    { id: 2, author: 'Sarah Miller', avatar: 'SM', text: 'Still getting the same error. The error code is 0x80070005.', timestamp: '2026-03-13 10:30' },
    { id: 3, author: 'Alex Johnson', avatar: 'AJ', text: 'That error indicates a permissions issue. I will escalate this to the domain admin team. Should be resolved within the hour.', timestamp: '2026-03-13 11:00' },
  ],
  'TKT-002': [
    { id: 1, author: 'Alex Johnson', avatar: 'AJ', text: 'I have scheduled a hardware inspection for tomorrow morning. Please keep the laptop on so I can run diagnostics.', timestamp: '2026-03-12 14:00' },
    { id: 2, author: 'James Carter', avatar: 'JC', text: 'Sounds good. The laptop will be on my desk.', timestamp: '2026-03-12 14:45' },
  ],
};

export const activityLog = [
  { id: 1, user: 'Alex Johnson', action: 'closed ticket', target: 'TKT-008', time: '10 min ago', icon: '✅' },
  { id: 2, user: 'Sarah Miller', action: 'created ticket', target: 'TKT-001', time: '25 min ago', icon: '🎫' },
  { id: 3, user: 'Alex Johnson', action: 'commented on', target: 'TKT-002', time: '1 hour ago', icon: '💬' },
  { id: 4, user: 'Emily Davis', action: 'created ticket', target: 'TKT-006', time: '2 hours ago', icon: '🎫' },
  { id: 5, user: 'Michael Brown', action: 'updated status of', target: 'TKT-005', time: '3 hours ago', icon: '🔄' },
  { id: 6, user: 'James Carter', action: 'created ticket', target: 'TKT-012', time: '4 hours ago', icon: '🎫' },
  { id: 7, user: 'Alex Johnson', action: 'closed ticket', target: 'TKT-010', time: '6 hours ago', icon: '✅' },
];

export const getStats = () => ({
  total: tickets.length,
  open: tickets.filter(t => t.status === 'open').length,
  inProgress: tickets.filter(t => t.status === 'in-progress').length,
  closed: tickets.filter(t => t.status === 'closed').length,
});

export const departments = ['IT', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations', 'Legal'];
