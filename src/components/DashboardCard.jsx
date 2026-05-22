import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * DashboardCard — summary stat card used on Dashboard and Admin Panel.
 * Props:
 *   title      - card heading
 *   value      - main numeric/text value
 *   icon       - Lucide icon component
 *   color      - 'blue' | 'green' | 'red' | 'yellow' | 'purple'
 *   trend      - optional { value: number, direction: 'up'|'down'|'flat' }
 *   subtitle   - optional small description below value
 */
export default function DashboardCard({ title, value, icon: Icon, color = 'blue', trend, subtitle }) {
  const colorMap = {
    blue:   { text: 'text-cyber-blue',   bg: 'bg-cyber-blue/10',   border: 'neon-top'        },
    green:  { text: 'text-cyber-green',  bg: 'bg-cyber-green/10',  border: 'neon-top-green'  },
    red:    { text: 'text-red-400',      bg: 'bg-red-400/10',      border: 'neon-top-red'    },
    yellow: { text: 'text-yellow-400',   bg: 'bg-yellow-400/10',   border: 'neon-top-yellow' },
    purple: { text: 'text-purple-400',   bg: 'bg-purple-400/10',   border: 'neon-top'        },
  };

  const c = colorMap[color] || colorMap.blue;

  const TrendIcon = trend?.direction === 'up'
    ? TrendingUp
    : trend?.direction === 'down'
    ? TrendingDown
    : Minus;

  const trendColor = trend?.direction === 'up'
    ? 'text-cyber-green'
    : trend?.direction === 'down'
    ? 'text-red-400'
    : 'text-cyber-muted';

  return (
    <div className={`cyber-card ${c.border} p-5 relative overflow-hidden`}>
      {/* Background glow orb */}
      <div className={`absolute -top-4 -right-4 w-20 h-20 rounded-full ${c.bg} blur-xl`} />

      <div className="relative flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-cyber-muted font-semibold uppercase tracking-wider mb-2">{title}</p>
          <p className={`text-3xl font-bold ${c.text} font-mono count-animate`}>{value}</p>
          {subtitle && (
            <p className="text-xs text-cyber-muted mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className={`flex items-center gap-1 mt-2 ${trendColor}`}>
              <TrendIcon size={13} />
              <span className="text-xs font-medium">{trend.value}</span>
            </div>
          )}
        </div>

        <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center shrink-0 ml-3`}>
          {Icon && <Icon size={22} className={c.text} />}
        </div>
      </div>
    </div>
  );
}
