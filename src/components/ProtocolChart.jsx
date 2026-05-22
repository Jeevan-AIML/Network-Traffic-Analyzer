import React from 'react';
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend
} from 'recharts';
import { protocolData } from '../data/trafficData';

/**
 * ProtocolChart — donut chart showing protocol distribution.
 * Used on Dashboard page.
 */

const RADIAN = Math.PI / 180;

const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0];
    return (
      <div className="bg-cyber-card border border-cyber-border rounded-lg px-3 py-2 text-xs shadow-lg">
        <span style={{ color: d.payload.color }} className="font-bold">{d.name}</span>
        <span className="text-cyber-muted ml-2">{d.value}%</span>
      </div>
    );
  }
  return null;
};

export default function ProtocolChart() {
  return (
    <div className="cyber-card p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-white text-sm">Protocol Distribution</h3>
        <p className="text-xs text-cyber-muted mt-0.5">Breakdown of traffic by protocol</p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={protocolData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            dataKey="value"
            labelLine={false}
            label={CustomLabel}
          >
            {protocolData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-1.5 mt-2">
        {protocolData.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: d.color }} />
            <span className="text-xs text-cyber-muted">{d.name}</span>
            <span className="text-xs text-white font-mono ml-auto">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
