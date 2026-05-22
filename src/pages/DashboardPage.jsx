import React, { useState, useEffect } from 'react';
import {
  Package, ArrowDownCircle, ArrowUpCircle, AlertTriangle,
  Bell, RefreshCw
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import TrafficChart from '../components/TrafficChart';
import ProtocolChart from '../components/ProtocolChart';
import TrafficTable from '../components/TrafficTable';
import AlertCard from '../components/AlertCard';
import { generatePacket, generateTrafficHistory } from '../data/trafficData';
import { alertsData } from '../data/alertsData';

/**
 * Dashboard Page — main analytics hub with live-updating cards,
 * charts, traffic table, and recent alerts.
 * Live data refreshes every 3 seconds using setInterval.
 */
export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [packets, setPackets]     = useState(() => Array.from({ length: 10 }, (_, i) => generatePacket(i + 1)));
  const [counter, setCounter]     = useState({ total: 12849, incoming: 7320, outgoing: 5529, alerts: 4 });
  const [chartData, setChartData] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Build initial chart data
  useEffect(() => {
    const { labels, incoming, outgoing } = generateTrafficHistory();
    setChartData(labels.map((time, i) => ({ time, incoming: incoming[i], outgoing: outgoing[i] })));
  }, []);

  // ── Live Simulation ─────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      const newPacket = generatePacket(Date.now());

      setPackets(prev => [newPacket, ...prev.slice(0, 49)]);

      setCounter(prev => ({
        total:    prev.total + Math.floor(Math.random() * 8) + 1,
        incoming: prev.incoming + (newPacket.direction === 'Incoming' ? 1 : 0),
        outgoing: prev.outgoing + (newPacket.direction === 'Outgoing' ? 1 : 0),
        alerts:   prev.alerts + (newPacket.status === 'Suspicious' ? 1 : 0),
      }));

      setLastUpdate(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const recentAlerts = alertsData.filter(a => a.severity === 'High').slice(0, 3);

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-cyber-bg/90 backdrop-blur-md border-b border-cyber-border px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
            <p className="text-xs text-cyber-muted mt-0.5">Real-time network overview</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-cyber-muted">
              <RefreshCw size={12} className="animate-spin" style={{ animationDuration: '3s' }} />
              <span>Updated {lastUpdate.toLocaleTimeString()}</span>
            </div>
            <div className="relative">
              <Bell size={18} className="text-cyber-muted hover:text-white cursor-pointer transition-colors" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">
                {counter.alerts}
              </span>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6 page-enter">
          {/* ── Summary Cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <DashboardCard
              title="Total Packets"
              value={counter.total.toLocaleString()}
              icon={Package}
              color="blue"
              trend={{ value: '+12 this sec', direction: 'up' }}
            />
            <DashboardCard
              title="Incoming Packets"
              value={counter.incoming.toLocaleString()}
              icon={ArrowDownCircle}
              color="green"
              trend={{ value: `${((counter.incoming / counter.total) * 100).toFixed(1)}%`, direction: 'up' }}
            />
            <DashboardCard
              title="Outgoing Packets"
              value={counter.outgoing.toLocaleString()}
              icon={ArrowUpCircle}
              color="yellow"
              trend={{ value: `${((counter.outgoing / counter.total) * 100).toFixed(1)}%`, direction: 'down' }}
            />
            <DashboardCard
              title="Active Alerts"
              value={counter.alerts}
              icon={AlertTriangle}
              color="red"
              subtitle="Suspicious traffic detected"
              trend={{ value: 'Needs review', direction: 'up' }}
            />
          </div>

          {/* ── Charts Row ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <TrafficChart data={chartData} />
            </div>
            <ProtocolChart />
          </div>

          {/* ── Live Traffic Table ── */}
          <div className="cyber-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-white text-sm">Live Traffic</h3>
                <p className="text-xs text-cyber-muted mt-0.5">Showing latest 10 packets — auto-refreshing</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="status-dot active" />
                <span className="text-xs text-cyber-green">LIVE</span>
              </div>
            </div>
            <TrafficTable packets={packets} limit={10} />
          </div>

          {/* ── Recent High Alerts ── */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Recent Critical Alerts</h3>
              <a href="/alerts" className="text-xs text-cyber-blue hover:underline">View all →</a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentAlerts.map(alert => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
