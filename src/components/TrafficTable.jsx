import React from 'react';
import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

/**
 * TrafficTable — shows packet rows in a styled table.
 * Props:
 *   packets - array of packet objects
 *   limit   - optional max rows to show
 */

const statusBadge = (status) => {
  const map = {
    Normal:      'badge badge-green',
    Suspicious:  'badge badge-yellow',
    Blocked:     'badge badge-red',
  };
  return map[status] || 'badge badge-gray';
};

const protocolBadge = (proto) => {
  const map = {
    TCP:   'badge badge-blue',
    UDP:   'badge badge-green',
    HTTP:  'badge badge-purple',
    HTTPS: 'badge badge-purple',
    DNS:   'badge badge-yellow',
    ICMP:  'badge badge-gray',
    FTP:   'badge badge-red',
  };
  return map[proto] || 'badge badge-gray';
};

export default function TrafficTable({ packets = [], limit }) {
  const rows = limit ? packets.slice(0, limit) : packets;

  return (
    <div className="overflow-x-auto">
      <table className="cyber-table">
        <thead>
          <tr>
            <th>Dir</th>
            <th>Source IP</th>
            <th>Dest IP</th>
            <th>Protocol</th>
            <th>Port</th>
            <th>Size (B)</th>
            <th>Status</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={8} className="text-center text-cyber-muted py-8">No packets to display</td>
            </tr>
          )}
          {rows.map((pkt) => (
            <tr key={pkt.id}>
              <td>
                {pkt.direction === 'Incoming' ? (
                  <ArrowDownCircle size={15} className="text-cyber-green" title="Incoming" />
                ) : (
                  <ArrowUpCircle size={15} className="text-cyber-blue" title="Outgoing" />
                )}
              </td>
              <td className="text-cyber-blue">{pkt.srcIP}</td>
              <td>{pkt.dstIP}</td>
              <td><span className={protocolBadge(pkt.protocol)}>{pkt.protocol}</span></td>
              <td>{pkt.port}</td>
              <td>{pkt.size.toLocaleString()}</td>
              <td><span className={statusBadge(pkt.status)}>{pkt.status}</span></td>
              <td className="text-cyber-muted text-xs">{pkt.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
