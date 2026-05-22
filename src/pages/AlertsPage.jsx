import React, { useState, useMemo } from 'react';
import { AlertTriangle, Filter } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import AlertCard from '../components/AlertCard';
import { alertsData } from '../data/alertsData';

/**
 * Alerts Page — shows all suspicious traffic alerts with severity filters.
 * TODO: Replace dummy data with GET /api/alerts when backend is ready.
 */
export default function AlertsPage() {
  const [collapsed,  setCollapsed]  = useState(false);
  const [severity,   setSeverity]   = useState('all');
  const [status,     setStatus]     = useState('all');
  const [alertType,  setAlertType]  = useState('all');

  const filtered = useMemo(() => {
    return alertsData.filter(a => {
      if (severity  !== 'all' && a.severity !== severity)   return false;
      if (status    !== 'all' && a.status   !== status)     return false;
      if (alertType !== 'all' && a.type     !== alertType)  return false;
      return true;
    });
  }, [severity, status, alertType]);

  const counts = {
    High:   alertsData.filter(a => a.severity === 'High').length,
    Medium: alertsData.filter(a => a.severity === 'Medium').length,
    Low:    alertsData.filter(a => a.severity === 'Low').length,
  };

  const alertTypes = [...new Set(alertsData.map(a => a.type))];

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-40 bg-cyber-bg/90 backdrop-blur-md border-b border-cyber-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle size={20} className="text-red-400" />
              <div>
                <h1 className="text-xl font-bold text-white">Security Alerts</h1>
                <p className="text-xs text-cyber-muted">{filtered.length} of {alertsData.length} alerts shown</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-5 page-enter">
          {/* Severity summary cards */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'High',   count: counts.High,   color: 'neon-top-red',    text: 'text-red-400',    bg: 'bg-red-400/10'   },
              { label: 'Medium', count: counts.Medium, color: 'neon-top-yellow', text: 'text-yellow-400', bg: 'bg-yellow-400/10'},
              { label: 'Low',    count: counts.Low,    color: 'neon-top',        text: 'text-cyber-blue', bg: 'bg-cyber-blue/10'},
            ].map(s => (
              <button
                key={s.label}
                onClick={() => setSeverity(severity === s.label ? 'all' : s.label)}
                className={`cyber-card ${s.color} p-4 text-center hover:scale-[1.02] transition-transform cursor-pointer ${severity === s.label ? 'ring-1 ring-current' : ''}`}
              >
                <p className={`text-3xl font-extrabold font-mono ${s.text}`}>{s.count}</p>
                <p className="text-xs text-cyber-muted mt-1">{s.label} Severity</p>
              </button>
            ))}
          </div>

          {/* Filter row */}
          <div className="cyber-card p-4 flex flex-wrap gap-3 items-center">
            <Filter size={14} className="text-cyber-muted shrink-0" />
            {/* Severity filter */}
            <select value={severity} onChange={e => setSeverity(e.target.value)}
              className="cyber-input !w-auto min-w-[130px] text-sm">
              <option value="all">All Severities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            {/* Status filter */}
            <select value={status} onChange={e => setStatus(e.target.value)}
              className="cyber-input !w-auto min-w-[130px] text-sm">
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Investigating">Investigating</option>
              <option value="Resolved">Resolved</option>
            </select>
            {/* Type filter */}
            <select value={alertType} onChange={e => setAlertType(e.target.value)}
              className="cyber-input !w-auto min-w-[180px] text-sm">
              <option value="all">All Types</option>
              {alertTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {/* Clear */}
            {(severity !== 'all' || status !== 'all' || alertType !== 'all') && (
              <button
                onClick={() => { setSeverity('all'); setStatus('all'); setAlertType('all'); }}
                className="text-sm text-red-400 hover:text-red-300 px-3 py-2 border border-red-400/30 rounded-lg transition-all hover:bg-red-400/10"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Alert cards grid */}
          {filtered.length === 0 ? (
            <div className="cyber-card p-16 text-center">
              <AlertTriangle size={36} className="text-cyber-muted mx-auto mb-3" />
              <p className="text-cyber-muted">No alerts match your current filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map(alert => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
