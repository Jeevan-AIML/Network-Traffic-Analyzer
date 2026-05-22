import React from 'react';
import { AlertTriangle, Clock, Wifi, Shield } from 'lucide-react';

/**
 * AlertCard — displays a single alert with severity styling.
 * Props:
 *   alert - alert object from alertsData
 */

const severityConfig = {
  High:   { bar: 'bg-red-500',    badge: 'badge badge-red',    glow: 'border-red-500/30',    icon: 'text-red-400'    },
  Medium: { bar: 'bg-yellow-500', badge: 'badge badge-yellow', glow: 'border-yellow-500/30', icon: 'text-yellow-400' },
  Low:    { bar: 'bg-cyber-blue', badge: 'badge badge-blue',   glow: 'border-cyber-blue/30', icon: 'text-cyber-blue' },
};

const statusConfig = {
  Active:        'badge badge-red',
  Investigating: 'badge badge-yellow',
  Resolved:      'badge badge-green',
};

export default function AlertCard({ alert }) {
  const s = severityConfig[alert.severity] || severityConfig.Low;

  return (
    <div className={`cyber-card border ${s.glow} p-4 relative overflow-hidden hover:scale-[1.01] transition-transform`}>
      {/* Severity bar accent */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${s.bar} rounded-l-xl`} />

      <div className="pl-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <AlertTriangle size={15} className={s.icon} />
            <span className="font-semibold text-sm text-white">{alert.type}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className={s.badge}>{alert.severity}</span>
            <span className={statusConfig[alert.status] || 'badge badge-gray'}>{alert.status}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-cyber-muted mb-3 leading-relaxed">{alert.description}</p>

        {/* Meta Info */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          <div className="flex items-center gap-1.5 text-xs text-cyber-muted">
            <Wifi size={11} className="text-cyber-blue" />
            <span className="text-cyber-blue font-mono">{alert.srcIP}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-cyber-muted">
            <Shield size={11} />
            <span className="font-mono">{alert.protocol}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-cyber-muted col-span-2">
            <Clock size={11} />
            <span>{alert.timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
