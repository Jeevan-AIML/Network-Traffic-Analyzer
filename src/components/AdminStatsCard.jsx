import React from 'react';

/**
 * AdminStatsCard — used in Admin Panel for system metrics.
 * Props:
 *   label     - metric name
 *   value     - displayed value
 *   percent   - optional 0-100 progress bar value
 *   color     - 'blue' | 'green' | 'red' | 'yellow'
 */
export default function AdminStatsCard({ label, value, percent, color = 'blue' }) {
  const colorMap = {
    blue:   'bg-cyber-blue',
    green:  'bg-cyber-green',
    red:    'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  const textMap = {
    blue:   'text-cyber-blue',
    green:  'text-cyber-green',
    red:    'text-red-400',
    yellow: 'text-yellow-400',
  };

  return (
    <div className="cyber-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-cyber-muted font-semibold uppercase tracking-wider">{label}</span>
        <span className={`text-sm font-bold font-mono ${textMap[color]}`}>{value}</span>
      </div>
      {percent !== undefined && (
        <div>
          <div className="h-1.5 bg-cyber-border rounded-full overflow-hidden">
            <div
              className={`h-full ${colorMap[color]} rounded-full transition-all duration-700`}
              style={{ width: `${Math.min(100, percent)}%` }}
            />
          </div>
          <p className="text-xs text-cyber-muted mt-1">{percent}% utilization</p>
        </div>
      )}
    </div>
  );
}
