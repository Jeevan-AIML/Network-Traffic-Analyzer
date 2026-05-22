// ============================================================
//  DUMMY DATA — Alerts
//  Used across Dashboard and Alerts pages.
//  Replace with real API calls when connecting the Node.js backend.
// ============================================================

export const alertsData = [
  {
    id: 1,
    type: 'High Packet Size',
    severity: 'High',
    srcIP: '192.168.1.45',
    dstIP: '10.0.0.1',
    description: 'Packet size exceeded 8500 bytes — possible data exfiltration.',
    timestamp: '2026-05-11 15:32:04',
    protocol: 'TCP',
    status: 'Active',
  },
  {
    id: 2,
    type: 'Too Many Requests',
    severity: 'High',
    srcIP: '203.45.67.89',
    dstIP: '192.168.1.100',
    description: 'Same IP sent 512 requests within 60 seconds — possible DDoS.',
    timestamp: '2026-05-11 15:30:11',
    protocol: 'HTTP',
    status: 'Active',
  },
  {
    id: 3,
    type: 'Suspicious Port Activity',
    severity: 'Medium',
    srcIP: '172.16.0.22',
    dstIP: '192.168.1.5',
    description: 'Port scan detected on ports 21, 22, 23, 25, 80, 443.',
    timestamp: '2026-05-11 15:18:55',
    protocol: 'TCP',
    status: 'Active',
  },
  {
    id: 4,
    type: 'Unknown Protocol',
    severity: 'Medium',
    srcIP: '10.10.10.44',
    dstIP: '10.10.10.1',
    description: 'Packet with unrecognized protocol type 0xFF detected.',
    timestamp: '2026-05-11 14:55:20',
    protocol: 'Unknown',
    status: 'Investigating',
  },
  {
    id: 5,
    type: 'Too Many Requests',
    severity: 'Low',
    srcIP: '192.168.2.88',
    dstIP: '8.8.8.8',
    description: 'Elevated DNS query rate — 120 queries in 30 seconds.',
    timestamp: '2026-05-11 14:40:33',
    protocol: 'DNS',
    status: 'Resolved',
  },
  {
    id: 6,
    type: 'Suspicious Port Activity',
    severity: 'High',
    srcIP: '45.33.32.156',
    dstIP: '192.168.1.200',
    description: 'Connection attempt on port 4444 — known malware port.',
    timestamp: '2026-05-11 14:22:08',
    protocol: 'TCP',
    status: 'Active',
  },
  {
    id: 7,
    type: 'High Packet Size',
    severity: 'Low',
    srcIP: '192.168.0.12',
    dstIP: '192.168.0.1',
    description: 'UDP packet size of 6200 bytes — unusual for internal traffic.',
    timestamp: '2026-05-11 13:58:47',
    protocol: 'UDP',
    status: 'Resolved',
  },
  {
    id: 8,
    type: 'Unknown Protocol',
    severity: 'Medium',
    srcIP: '10.0.5.77',
    dstIP: '10.0.5.1',
    description: 'ICMP flood detected — 1000+ echo requests per minute.',
    timestamp: '2026-05-11 13:30:14',
    protocol: 'ICMP',
    status: 'Investigating',
  },
];

/** Stats for admin panel */
export const adminStats = {
  totalUsers: 12,
  activeUsers: 7,
  totalPackets: 1_284_932,
  alertsToday: 24,
  systemUptime: '14d 6h 22m',
  cpuUsage: 42,
  memUsage: 67,
  diskUsage: 38,
};

/** Dummy user list for admin panel */
export const userList = [
  { id: 1, name: 'Arjun Sharma',   email: 'arjun@rtp.dev',   role: 'Admin',    status: 'Active',   lastLogin: '2026-05-11 15:00' },
  { id: 2, name: 'Priya Verma',    email: 'priya@rtp.dev',    role: 'Analyst',  status: 'Active',   lastLogin: '2026-05-11 14:30' },
  { id: 3, name: 'Rahul Gupta',    email: 'rahul@rtp.dev',    role: 'Viewer',   status: 'Active',   lastLogin: '2026-05-11 12:10' },
  { id: 4, name: 'Sneha Patel',    email: 'sneha@rtp.dev',    role: 'Analyst',  status: 'Inactive', lastLogin: '2026-05-10 09:45' },
  { id: 5, name: 'Dev Kumar',      email: 'dev@rtp.dev',      role: 'Viewer',   status: 'Active',   lastLogin: '2026-05-11 11:20' },
  { id: 6, name: 'Anita Joshi',    email: 'anita@rtp.dev',    role: 'Analyst',  status: 'Active',   lastLogin: '2026-05-11 10:05' },
  { id: 7, name: 'Vikram Singh',   email: 'vikram@rtp.dev',   role: 'Viewer',   status: 'Suspended',lastLogin: '2026-05-08 16:30' },
];
