import React, { useState, useEffect, useRef } from 'react';
import { Activity, Pause, Play, Trash2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import TrafficTable from '../components/TrafficTable';
import { generatePacket } from '../data/trafficData';

/**
 * Live Traffic Page — real-time packet stream using setInterval.
 * User can pause/resume the stream, and clear the table.
 */
export default function LiveTrafficPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [packets,   setPackets]   = useState(() =>
    Array.from({ length: 15 }, (_, i) => generatePacket(i + 1))
  );
  const [paused,    setPaused]    = useState(false);
  const [pktCount,  setPktCount]  = useState(15);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setPktCount(c => {
          const newPkt = generatePacket(c + 1);
          setPackets(prev => [newPkt, ...prev.slice(0, 199)]);
          return c + 1;
        });
      }, 1200);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused]);

  const handleClear = () => setPackets([]);

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-cyber-bg/90 backdrop-blur-md border-b border-cyber-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Activity size={20} className="text-cyber-blue" />
              {!paused && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyber-green rounded-full animate-pulse" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Live Traffic</h1>
              <p className="text-xs text-cyber-muted">
                {packets.length} packets captured — {paused ? 'PAUSED' : 'STREAMING'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Packet count badge */}
            <div className="hidden sm:flex items-center gap-2 bg-cyber-card border border-cyber-border rounded-lg px-3 py-1.5">
              <span className="text-xs text-cyber-muted">Total</span>
              <span className="text-sm font-bold font-mono text-cyber-blue">{pktCount}</span>
            </div>

            {/* Pause / Resume */}
            <button
              onClick={() => setPaused(p => !p)}
              className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border transition-all ${
                paused
                  ? 'bg-cyber-green/10 border-cyber-green/40 text-cyber-green hover:bg-cyber-green/20'
                  : 'bg-yellow-500/10 border-yellow-500/40 text-yellow-400 hover:bg-yellow-500/20'
              }`}
            >
              {paused ? <><Play size={14} /> Resume</> : <><Pause size={14} /> Pause</>}
            </button>

            {/* Clear */}
            <button
              onClick={handleClear}
              className="flex items-center gap-2 text-sm text-red-400 border border-red-400/30 px-3 py-2 rounded-lg hover:bg-red-400/10 transition-all"
            >
              <Trash2 size={14} /> Clear
            </button>
          </div>
        </header>

        <div className="p-6 page-enter">
          {/* Stats strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'TCP',  value: packets.filter(p=>p.protocol==='TCP').length,  color:'text-cyber-blue'  },
              { label: 'UDP',  value: packets.filter(p=>p.protocol==='UDP').length,  color:'text-cyber-green' },
              { label: 'HTTP', value: packets.filter(p=>p.protocol==='HTTP'||p.protocol==='HTTPS').length, color:'text-purple-400' },
              { label: 'Suspicious', value: packets.filter(p=>p.status==='Suspicious').length, color:'text-red-400' },
            ].map(s => (
              <div key={s.label} className="cyber-card p-4 text-center">
                <p className={`text-2xl font-bold font-mono ${s.color}`}>{s.value}</p>
                <p className="text-xs text-cyber-muted mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Live traffic table */}
          <div className="cyber-card p-5">
            <div className="flex items-center gap-2 mb-4">
              {!paused && <span className="status-dot active" />}
              {paused  && <span className="status-dot warning" />}
              <span className="text-sm font-semibold text-white">
                {paused ? 'Stream Paused' : 'Live Packet Stream'}
              </span>
            </div>
            <TrafficTable packets={packets} />
          </div>
        </div>
      </main>
    </div>
  );
}
