import React, { useState } from 'react';
import {
  Shield, Users, Activity, AlertTriangle,
  Server, Cpu, HardDrive, MemoryStick, CheckCircle, XCircle,
  Edit, Trash2, UserPlus
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import AdminStatsCard from '../components/AdminStatsCard';
import { adminStats, userList, alertsData } from '../data/alertsData';

/**
 * Admin Panel — user management, system status, traffic stats, and alert management.
 * TODO: Connect to backend API endpoints:
 *   GET /api/admin/users
 *   GET /api/admin/stats
 *   DELETE /api/admin/users/:id
 */
export default function AdminPage() {
  const [collapsed,   setCollapsed]   = useState(false);
  const [users,       setUsers]       = useState(userList);
  const [activeTab,   setActiveTab]   = useState('overview');

  const handleDeleteUser = (id) => {
    if (window.confirm('Remove this user?')) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const statusBadge = (s) => {
    const m = { Active: 'badge badge-green', Inactive: 'badge badge-gray', Suspended: 'badge badge-red' };
    return m[s] || 'badge badge-gray';
  };

  const roleBadge = (r) => {
    const m = { Admin: 'badge badge-red', Analyst: 'badge badge-blue', Viewer: 'badge badge-gray' };
    return m[r] || 'badge badge-gray';
  };

  const tabs = ['overview', 'users', 'alerts'];

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-40 bg-cyber-bg/90 backdrop-blur-md border-b border-cyber-border px-6 py-4">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-cyber-blue" />
            <div>
              <h1 className="text-xl font-bold text-white">Admin Panel</h1>
              <p className="text-xs text-cyber-muted">System management and monitoring</p>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-5 page-enter">
          {/* Tabs */}
          <div className="flex gap-1 bg-cyber-card border border-cyber-border rounded-xl p-1 w-fit">
            {tabs.map(t => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                  activeTab === t
                    ? 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/20'
                    : 'text-cyber-muted hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* ── Overview Tab ── */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              {/* Summary cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <DashboardCard title="Total Users"     value={adminStats.totalUsers}             icon={Users}         color="blue"   />
                <DashboardCard title="Active Users"    value={adminStats.activeUsers}            icon={Users}         color="green"  />
                <DashboardCard title="Total Packets"   value={adminStats.totalPackets.toLocaleString()} icon={Activity} color="yellow" />
                <DashboardCard title="Alerts Today"    value={adminStats.alertsToday}            icon={AlertTriangle} color="red"    />
              </div>

              {/* System Status */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">System Resources</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <AdminStatsCard label="CPU Usage"    value={`${adminStats.cpuUsage}%`}  percent={adminStats.cpuUsage}  color="blue"   />
                  <AdminStatsCard label="Memory Usage" value={`${adminStats.memUsage}%`}  percent={adminStats.memUsage}  color="yellow" />
                  <AdminStatsCard label="Disk Usage"   value={`${adminStats.diskUsage}%`} percent={adminStats.diskUsage} color="green"  />
                </div>
              </div>

              {/* Service status */}
              <div className="cyber-card p-5">
                <h3 className="text-sm font-semibold text-white mb-4">Service Status</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { service: 'Packet Capture Engine', ok: true  },
                    { service: 'Alert Detection Module', ok: true  },
                    { service: 'Database Connection',   ok: false },
                    { service: 'Log Storage Service',   ok: true  },
                    { service: 'Protocol Analyzer',     ok: true  },
                    { service: 'Notification Service',  ok: true  },
                  ].map(({ service, ok }) => (
                    <div key={service} className="flex items-center gap-3 p-3 rounded-lg bg-white/3 border border-cyber-border/50">
                      {ok
                        ? <CheckCircle size={16} className="text-cyber-green shrink-0" />
                        : <XCircle    size={16} className="text-red-400 shrink-0" />
                      }
                      <span className="text-sm text-white">{service}</span>
                      <span className={`ml-auto text-xs font-medium ${ok ? 'text-cyber-green' : 'text-red-400'}`}>
                        {ok ? 'Online' : 'Offline'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cyber-card p-5 flex items-center gap-4">
                <Server size={24} className="text-cyber-blue" />
                <div>
                  <p className="text-xs text-cyber-muted">System Uptime</p>
                  <p className="text-xl font-bold font-mono text-white">{adminStats.systemUptime}</p>
                </div>
              </div>
            </div>
          )}

          {/* ── Users Tab ── */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">{users.length} registered users</h3>
                <button className="btn-primary flex items-center gap-2 text-sm py-2">
                  <UserPlus size={14} /> Add User
                </button>
              </div>

              <div className="cyber-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="cyber-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Last Login</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u, i) => (
                        <tr key={u.id}>
                          <td className="text-cyber-muted">{i + 1}</td>
                          <td className="font-medium text-white">{u.name}</td>
                          <td className="text-cyber-blue">{u.email}</td>
                          <td><span className={roleBadge(u.role)}>{u.role}</span></td>
                          <td><span className={statusBadge(u.status)}>{u.status}</span></td>
                          <td className="text-cyber-muted text-xs">{u.lastLogin}</td>
                          <td>
                            <div className="flex items-center gap-2">
                              <button className="text-cyber-muted hover:text-cyber-blue transition-colors" title="Edit">
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(u.id)}
                                className="text-cyber-muted hover:text-red-400 transition-colors"
                                title="Delete"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── Alerts Management Tab ── */}
          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-white">{alertsData.length} total alerts</h3>
              <div className="cyber-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="cyber-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Type</th>
                        <th>Severity</th>
                        <th>Source IP</th>
                        <th>Protocol</th>
                        <th>Status</th>
                        <th>Timestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alertsData.map(a => {
                        const sevMap = { High:'badge badge-red', Medium:'badge badge-yellow', Low:'badge badge-blue' };
                        const stMap  = { Active:'badge badge-red', Investigating:'badge badge-yellow', Resolved:'badge badge-green' };
                        return (
                          <tr key={a.id}>
                            <td className="text-cyber-muted">#{a.id}</td>
                            <td className="text-white font-medium">{a.type}</td>
                            <td><span className={sevMap[a.severity]}>{a.severity}</span></td>
                            <td className="text-cyber-blue">{a.srcIP}</td>
                            <td><span className="badge badge-blue">{a.protocol}</span></td>
                            <td><span className={stMap[a.status]}>{a.status}</span></td>
                            <td className="text-cyber-muted text-xs">{a.timestamp}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
