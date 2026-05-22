// ============================================================
//  DUMMY DATA — Traffic Logs
//  Used across Dashboard, Live Traffic, and Logs pages.
//  Replace with real API calls when connecting the Node.js backend.
// ============================================================

/**
 * generatePacket() — creates one fake packet entry.
 * Called repeatedly to simulate live traffic.
 */
const protocols = ['TCP', 'UDP', 'HTTP', 'DNS', 'ICMP', 'HTTPS', 'FTP'];
const statuses   = ['Normal', 'Normal', 'Normal', 'Suspicious', 'Blocked'];
const directions = ['Incoming', 'Outgoing'];

function randomIP() {
  return `${Math.floor(Math.random()*220)+10}.${Math.floor(Math.random()*254)+1}.${Math.floor(Math.random()*254)+1}.${Math.floor(Math.random()*254)+1}`;
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatTimestamp(date) {
  return date.toISOString().replace('T', ' ').slice(0, 19);
}

export function generatePacket(id) {
  const now = new Date();
  return {
    id,
    srcIP:     randomIP(),
    dstIP:     randomIP(),
    protocol:  randomItem(protocols),
    size:      Math.floor(Math.random() * 9000) + 64,   // bytes
    status:    randomItem(statuses),
    direction: randomItem(directions),
    port:      Math.floor(Math.random() * 65000) + 1,
    timestamp: formatTimestamp(now),
  };
}

/** Pre-generated static log entries for Logs page */
let _id = 1;
export const trafficLogs = Array.from({ length: 80 }, () => {
  const past = new Date(Date.now() - Math.random() * 86_400_000 * 2);
  return {
    id: _id++,
    srcIP:     randomIP(),
    dstIP:     randomIP(),
    protocol:  randomItem(protocols),
    size:      Math.floor(Math.random() * 9000) + 64,
    status:    randomItem(statuses),
    direction: randomItem(directions),
    port:      Math.floor(Math.random() * 65000) + 1,
    timestamp: formatTimestamp(past),
  };
});

/** Protocol distribution for pie chart */
export const protocolData = [
  { name: 'TCP',   value: 38, color: '#00d4ff' },
  { name: 'UDP',   value: 22, color: '#00ff88' },
  { name: 'HTTP',  value: 18, color: '#8b5cf6' },
  { name: 'HTTPS', value: 14, color: '#ffaa00' },
  { name: 'DNS',   value:  6, color: '#ff4444' },
  { name: 'ICMP',  value:  2, color: '#64748b' },
];

/** Traffic over time (last 12 hours) for line chart */
export function generateTrafficHistory() {
  const labels = [];
  const incoming = [];
  const outgoing = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(Date.now() - i * 3_600_000);
    labels.push(d.getHours().toString().padStart(2, '0') + ':00');
    incoming.push(Math.floor(Math.random() * 800) + 200);
    outgoing.push(Math.floor(Math.random() * 600) + 100);
  }
  return { labels, incoming, outgoing };
}
