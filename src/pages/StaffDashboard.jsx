import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  Activity, AlertTriangle, Bell, BarChart2,
  ChevronRight, Home, LogOut, Network,
  RefreshCw, Search, Shield, Wifi,
  ArrowDownCircle, ArrowUpCircle,
} from "lucide-react";

/* ─── helpers ────────────────────────────────────────── */
const getToken  = () => localStorage.getItem("token");
const authHdr   = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });
const fmt       = (d) =>
  d ? new Date(d).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }) : "—";

const SEVERITY_CLS = { High: "badge-red", Medium: "badge-yellow", Low: "badge-green" };
const PROTO_CLS    = { TCP: "badge-blue", UDP: "badge-purple", HTTP: "badge-green",
                       DNS: "badge-yellow", ICMP: "badge-gray" };
const STATUS_CLS   = { normal: "badge-green", suspicious: "badge-red", blocked: "badge-yellow" };
const DIR_CLS      = { incoming: "badge-blue", outgoing: "badge-purple" };

const PROTO_COLORS = ["#00d4ff", "#00ff88", "#ffaa00", "#a78bfa", "#ff4444", "#38bdf8"];
const SEV_COLORS   = ["#ff4444", "#ffaa00", "#00ff88"];

/* ─── sub-components ─────────────────────────────────── */
const Badge = ({ label, cls }) => (
  <span className={`badge ${cls || "badge-gray"}`}>{label || "—"}</span>
);

const StatCard = ({ icon: Icon, label, value, accent, sub }) => (
  <div
    className="cyber-card p-5 flex items-center gap-4 hover:scale-[1.02] transition-transform cursor-default"
    style={{ borderTop: `2px solid ${accent}` }}
  >
    <div
      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: `${accent}18`, border: `1px solid ${accent}40` }}
    >
      <Icon size={20} style={{ color: accent }} />
    </div>
    <div className="min-w-0">
      <p className="text-cyber-muted text-xs uppercase tracking-widest truncate">{label}</p>
      <p className="text-2xl font-bold text-white mt-0.5">{value ?? "—"}</p>
      {sub && <p className="text-xs text-cyber-muted mt-0.5">{sub}</p>}
    </div>
  </div>
);

const Spinner = () => (
  <div className="flex items-center justify-center py-24">
    <div className="w-10 h-10 border-4 border-cyber-border border-t-cyber-blue rounded-full animate-spin" />
  </div>
);

const ErrorBanner = ({ msg }) => (
  <div className="cyber-card border-red-500/40 bg-red-900/10 p-4 flex items-center gap-3 text-red-400 text-sm">
    <AlertTriangle size={18} className="flex-shrink-0" /> {msg}
  </div>
);

const EmptyRow = ({ cols, msg = "No data found." }) => (
  <tr>
    <td colSpan={cols} className="text-center text-cyber-muted py-10 text-sm">{msg}</td>
  </tr>
);

/* ═══════════════════════════════════════════════════════
   STAFF DASHBOARD
   ═══════════════════════════════════════════════════════ */
export default function StaffDashboard() {
  const navigate = useNavigate();

  /* ── auth guard ── */
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!getToken() || !["staff", "admin"].includes(role)) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  /* ── ui state ── */
  const [activeTab,    setActiveTab]    = useState("overview");
  const [sidebarOpen,  setSidebarOpen]  = useState(true);

  /* ── data state ── */
  const [summary,  setSummary]  = useState(null);
  const [traffic,  setTraffic]  = useState([]);
  const [alerts,   setAlerts]   = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");

  /* ── filter state ── */
  const [search,    setSearch]    = useState("");
  const [protocol,  setProtocol]  = useState("all");
  const [direction, setDirection] = useState("all");
  const [status,    setStatus]    = useState("all");
  const [severity,  setSeverity]  = useState("all");

  const staffName = localStorage.getItem("name") || "Staff Member";

  /* ── fetch all ── */
  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [sumRes, tRes, aRes] = await Promise.all([
        API.get("/api/dashboard/summary", authHdr()),
        API.get("/api/traffic",           authHdr()),
        API.get("/api/alerts",            authHdr()),
      ]);
      setSummary(sumRes.data);
      setTraffic(tRes.data.logs   || []);
      setAlerts(aRes.data.alerts  || []);
    } catch (e) {
      const msg = e.response?.data?.message || "Failed to load dashboard data.";
      setError(msg);
      if ([401, 403].includes(e.response?.status)) navigate("/login");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  /* ── filtered traffic ── */
  const filteredTraffic = traffic.filter((t) => {
    const q = search.toLowerCase();
    const matchQ = !q || t.sourceIP?.includes(q) || t.destinationIP?.includes(q);
    const matchP = protocol  === "all" || t.protocol  === protocol;
    const matchD = direction === "all" || t.direction === direction;
    const matchS = status    === "all" || t.status    === status;
    return matchQ && matchP && matchD && matchS;
  });

  /* ── filtered alerts ── */
  const filteredAlerts = alerts.filter((a) => {
    const q = search.toLowerCase();
    const matchQ = !q || a.sourceIP?.includes(q) || a.message?.toLowerCase().includes(q);
    const matchS = severity === "all" || a.severity === severity;
    return matchQ && matchS;
  });

  /* ── chart data ── */
  // Protocol pie from summary counts
  const protoChartData = summary ? [
    { name: "TCP",  value: summary.tcpCount  || 0 },
    { name: "UDP",  value: summary.udpCount  || 0 },
    { name: "HTTP", value: summary.httpCount || 0 },
    { name: "DNS",  value: summary.dnsCount  || 0 },
    { name: "ICMP", value: summary.icmpCount || 0 },
  ].filter(d => d.value > 0) : [];

  // Alert severity from summary
  const sevChartData = summary?.alertSeverityBreakdown?.length
    ? summary.alertSeverityBreakdown.map(d => ({ name: d.severity, value: d.count }))
    : [
        { name: "High",   value: alerts.filter(a => a.severity === "High").length },
        { name: "Medium", value: alerts.filter(a => a.severity === "Medium").length },
        { name: "Low",    value: alerts.filter(a => a.severity === "Low").length },
      ];

  // Traffic trend by hour
  const hourBuckets = {};
  traffic.forEach((t) => {
    const h = `${new Date(t.timestamp).getHours()}:00`;
    hourBuckets[h] = (hourBuckets[h] || 0) + 1;
  });
  const trendData = Object.entries(hourBuckets)
    .sort((a, b) => parseInt(a) - parseInt(b))
    .map(([hour, packets]) => ({ hour, packets }));

  /* ── sidebar items ── */
  const navItems = [
    { id: "overview", icon: Home,     label: "Overview" },
    { id: "traffic",  icon: Activity, label: "Live Traffic" },
    { id: "alerts",   icon: Bell,     label: "Alerts" },
    { id: "charts",   icon: BarChart2,label: "Charts" },
  ];

  const customTooltipStyle = {
    background: "#0f1629", border: "1px solid #1e3a5f",
    borderRadius: 8, color: "#e2e8f0", fontSize: 12,
  };

  /* ═══════════════════ RENDER ═══════════════════ */
  return (
    <div className="min-h-screen bg-cyber-bg flex font-sans text-cyber-text">

      {/* ── SIDEBAR ── */}
      <aside className={`sidebar bg-cyber-card border-r border-cyber-border flex flex-col flex-shrink-0 ${sidebarOpen ? "w-56" : "w-16"}`}>
        {/* brand */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-cyber-border">
          <div className="w-8 h-8 rounded-lg bg-cyber-green/20 border border-cyber-green/40 flex items-center justify-center flex-shrink-0">
            <Wifi size={16} className="text-cyber-green" />
          </div>
          {sidebarOpen && <span className="font-bold text-sm text-cyber-green tracking-wide">RTP Staff</span>}
        </div>

        {/* nav */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-cyber-green/15 text-cyber-green border border-cyber-green/30"
                  : "text-cyber-muted hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={17} className="flex-shrink-0" />
              {sidebarOpen && <span>{label}</span>}
              {sidebarOpen && activeTab === id && <ChevronRight size={14} className="ml-auto" />}
            </button>
          ))}
        </nav>

        {/* logout */}
        <div className="p-3 border-t border-cyber-border">
          <button
            onClick={() => { localStorage.clear(); navigate("/login"); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={17} className="flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* ── TOP NAVBAR ── */}
        <header className="h-16 bg-cyber-card border-b border-cyber-border flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/5 text-cyber-muted hover:text-white transition-colors"
            >
              <Network size={18} />
            </button>
            <div>
              <h1 className="text-sm font-semibold text-white">Staff Dashboard</h1>
              <p className="text-xs text-cyber-muted">Real-Time Network Traffic Analyzer</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* live indicator */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="status-dot active" />
              <span className="text-xs text-cyber-green">Live</span>
            </div>
            <button
              onClick={fetchAll}
              className="p-2 rounded-lg hover:bg-cyber-green/10 text-cyber-muted hover:text-cyber-green transition-colors"
              title="Refresh data"
            >
              <RefreshCw size={16} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cyber-green/20 border border-cyber-green/30 flex items-center justify-center">
                <Shield size={14} className="text-cyber-green" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-white">{staffName}</p>
                <p className="text-xs text-cyber-muted">Staff</p>
              </div>
            </div>
          </div>
        </header>

        {/* ── PAGE CONTENT ── */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6 page-enter">

          {loading && <Spinner />}
          {!loading && error && <ErrorBanner msg={error} />}

          {!loading && !error && (
            <>
              {/* ══ OVERVIEW TAB ══ */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-white">Network Overview</h2>
                    <p className="text-cyber-muted text-sm mt-0.5">Live stats from all monitored traffic</p>
                  </div>

                  {/* summary cards */}
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
                    <StatCard icon={Activity}        label="Total Packets"    value={summary?.totalPackets}     accent="#00d4ff" />
                    <StatCard icon={ArrowDownCircle} label="Incoming"         value={summary?.incomingPackets}  accent="#00ff88" />
                    <StatCard icon={ArrowUpCircle}   label="Outgoing"         value={summary?.outgoingPackets}  accent="#a78bfa" />
                    <StatCard icon={Bell}            label="Active Alerts"    value={summary?.activeAlerts}     accent="#ff4444" />
                    <StatCard icon={AlertTriangle}   label="Suspicious"       value={summary?.suspiciousPackets} accent="#ffaa00" />
                  </div>

                  {/* top source IPs */}
                  {summary?.topSourceIPs?.length > 0 && (
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-green uppercase tracking-widest mb-4">
                        Top Source IPs
                      </h3>
                      <div className="space-y-2">
                        {summary.topSourceIPs.map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <span className="text-cyber-muted text-xs w-5 text-right">{i + 1}</span>
                            <span className="font-mono text-xs text-white flex-1">{item.sourceIP}</span>
                            <div className="flex-1 bg-cyber-border rounded-full h-1.5 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${Math.min(100, (item.count / (summary.topSourceIPs[0]?.count || 1)) * 100)}%`,
                                  background: PROTO_COLORS[i % PROTO_COLORS.length],
                                }}
                              />
                            </div>
                            <span className="text-cyber-muted text-xs w-10 text-right">{item.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* recent traffic preview */}
                  <div className="cyber-card p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-cyber-green uppercase tracking-widest">Recent Traffic</h3>
                      <button onClick={() => setActiveTab("traffic")} className="text-xs text-cyber-blue hover:underline">View all →</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="cyber-table">
                        <thead>
                          <tr><th>Source IP</th><th>Dest IP</th><th>Protocol</th><th>Status</th><th>Time</th></tr>
                        </thead>
                        <tbody>
                          {traffic.slice(0, 8).map((t, i) => (
                            <tr key={t._id || i}>
                              <td>{t.sourceIP}</td>
                              <td>{t.destinationIP}</td>
                              <td><Badge label={t.protocol} cls={PROTO_CLS[t.protocol] || "badge-gray"} /></td>
                              <td><Badge label={t.status}   cls={STATUS_CLS[t.status]  || "badge-gray"} /></td>
                              <td>{fmt(t.timestamp)}</td>
                            </tr>
                          ))}
                          {traffic.length === 0 && <EmptyRow cols={5} msg="No traffic logs yet." />}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ══ TRAFFIC TAB ══ */}
              {activeTab === "traffic" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-white">Live Traffic Monitor</h2>
                    <p className="text-cyber-muted text-xs mt-0.5">{filteredTraffic.length} of {traffic.length} logs shown</p>
                  </div>

                  {/* filters */}
                  <div className="flex flex-wrap gap-3">
                    <div className="relative flex-1 min-w-48">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                      <input
                        className="cyber-input pl-9 text-sm"
                        placeholder="Search by source or destination IP…"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>
                    <select className="cyber-input w-32 text-sm" value={protocol}  onChange={(e) => setProtocol(e.target.value)}>
                      <option value="all">All Protocols</option>
                      {["TCP","UDP","HTTP","DNS","ICMP"].map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <select className="cyber-input w-32 text-sm" value={direction} onChange={(e) => setDirection(e.target.value)}>
                      <option value="all">Direction</option>
                      <option value="incoming">Incoming</option>
                      <option value="outgoing">Outgoing</option>
                    </select>
                    <select className="cyber-input w-32 text-sm" value={status}    onChange={(e) => setStatus(e.target.value)}>
                      <option value="all">All Status</option>
                      <option value="normal">Normal</option>
                      <option value="suspicious">Suspicious</option>
                      <option value="blocked">Blocked</option>
                    </select>
                  </div>

                  <div className="cyber-card overflow-x-auto">
                    <table className="cyber-table">
                      <thead>
                        <tr>
                          <th>Source IP</th><th>Dest IP</th><th>Protocol</th>
                          <th>Packet Size</th><th>Direction</th><th>Status</th><th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTraffic.length === 0
                          ? <EmptyRow cols={7} msg="No traffic logs match your filters." />
                          : filteredTraffic.map((t, i) => (
                            <tr key={t._id || i}>
                              <td>{t.sourceIP}</td>
                              <td>{t.destinationIP}</td>
                              <td><Badge label={t.protocol}  cls={PROTO_CLS[t.protocol]  || "badge-gray"} /></td>
                              <td className="font-mono">{t.packetSize} B</td>
                              <td><Badge label={t.direction} cls={DIR_CLS[t.direction]   || "badge-gray"} /></td>
                              <td><Badge label={t.status}    cls={STATUS_CLS[t.status]   || "badge-gray"} /></td>
                              <td>{fmt(t.timestamp)}</td>
                            </tr>
                          ))
                        }
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ══ ALERTS TAB ══ */}
              {activeTab === "alerts" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-white">Network Alerts</h2>
                    <p className="text-cyber-muted text-xs mt-0.5">{filteredAlerts.length} of {alerts.length} alerts shown</p>
                  </div>

                  {/* filters */}
                  <div className="flex flex-wrap gap-3">
                    <div className="relative flex-1 min-w-48">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                      <input
                        className="cyber-input pl-9 text-sm"
                        placeholder="Search by IP or message…"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>
                    <select className="cyber-input w-36 text-sm" value={severity} onChange={(e) => setSeverity(e.target.value)}>
                      <option value="all">All Severity</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>

                  <div className="cyber-card overflow-x-auto">
                    <table className="cyber-table">
                      <thead>
                        <tr>
                          <th>Alert Type</th><th>Severity</th><th>Source IP</th>
                          <th>Message</th><th>Resolved</th><th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAlerts.length === 0
                          ? <EmptyRow cols={6} msg="No alerts match your filters." />
                          : filteredAlerts.map((a, i) => (
                            <tr key={a._id || i}>
                              <td className="font-medium text-white">{a.alertType}</td>
                              <td><Badge label={a.severity} cls={SEVERITY_CLS[a.severity]} /></td>
                              <td className="font-mono">{a.sourceIP}</td>
                              <td className="max-w-xs truncate" title={a.message}>{a.message}</td>
                              <td><Badge label={a.resolved ? "Yes" : "No"} cls={a.resolved ? "badge-green" : "badge-red"} /></td>
                              <td>{fmt(a.timestamp)}</td>
                            </tr>
                          ))
                        }
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ══ CHARTS TAB ══ */}
              {activeTab === "charts" && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-white">Traffic Analytics</h2>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Protocol Distribution Pie */}
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-green uppercase tracking-widest mb-4">Protocol Distribution</h3>
                      {protoChartData.length === 0
                        ? <p className="text-cyber-muted text-sm text-center py-10">No traffic data available.</p>
                        : (
                          <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                              <Pie
                                data={protoChartData}
                                dataKey="value" nameKey="name"
                                cx="50%" cy="50%" outerRadius={95}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                labelLine={{ stroke: "#1e3a5f" }}
                              >
                                {protoChartData.map((_, idx) => (
                                  <Cell key={idx} fill={PROTO_COLORS[idx % PROTO_COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip contentStyle={customTooltipStyle} />
                              <Legend wrapperStyle={{ color: "#64748b", fontSize: 12 }} />
                            </PieChart>
                          </ResponsiveContainer>
                        )
                      }
                    </div>

                    {/* Alert Severity Bar */}
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-green uppercase tracking-widest mb-4">Alert Severity</h3>
                      {sevChartData.every(d => d.value === 0)
                        ? <p className="text-cyber-muted text-sm text-center py-10">No alert data available.</p>
                        : (
                          <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={sevChartData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                              <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
                              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                              <Tooltip contentStyle={customTooltipStyle} />
                              <Bar dataKey="value" name="Alerts" radius={[6, 6, 0, 0]}>
                                {sevChartData.map((_, idx) => (
                                  <Cell key={idx} fill={SEV_COLORS[idx % SEV_COLORS.length]} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        )
                      }
                    </div>

                    {/* Traffic Trend Line — full width */}
                    <div className="cyber-card p-5 lg:col-span-2">
                      <h3 className="text-sm font-semibold text-cyber-green uppercase tracking-widest mb-4">Traffic Trend by Hour</h3>
                      {trendData.length === 0
                        ? <p className="text-cyber-muted text-sm text-center py-10">No traffic data available.</p>
                        : (
                          <ResponsiveContainer width="100%" height={220}>
                            <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                              <XAxis dataKey="hour" tick={{ fill: "#64748b", fontSize: 11 }} />
                              <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                              <Tooltip contentStyle={customTooltipStyle} />
                              <Legend wrapperStyle={{ color: "#64748b", fontSize: 12 }} />
                              <Line
                                type="monotone"
                                dataKey="packets"
                                stroke="#00ff88"
                                strokeWidth={2}
                                dot={{ fill: "#00ff88", r: 3 }}
                                activeDot={{ r: 5, fill: "#00d4ff" }}
                                name="Packets"
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        )
                      }
                    </div>

                  </div>
                </div>
              )}

            </>
          )}
        </main>
      </div>
    </div>
  );
}