import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import {
  PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  Activity, AlertTriangle, Bell, BarChart2,
  ChevronRight, Home, LogOut, Network,
  RefreshCw, Shield, User, Wifi,
  ArrowDownCircle, ArrowUpCircle, Calendar,
} from "lucide-react";

/* ─── helpers ────────────────────────────────────────────── */
const getToken = () => localStorage.getItem("token");
const authHdr  = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });
const fmt      = (d) =>
  d ? new Date(d).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }) : "—";

const ROLE_CLS   = { admin: "badge-purple", staff: "badge-blue", user: "badge-gray" };
const PROTO_CLS  = { TCP: "badge-blue", UDP: "badge-purple", HTTP: "badge-green", DNS: "badge-yellow", ICMP: "badge-gray" };
const STATUS_CLS = { normal: "badge-green", suspicious: "badge-red", blocked: "badge-yellow" };
const SEV_CLS    = { High: "badge-red", Medium: "badge-yellow", Low: "badge-green" };
const PROTO_COLORS = ["#00d4ff", "#00ff88", "#ffaa00", "#a78bfa", "#ff4444", "#38bdf8"];
const SEV_COLORS   = ["#ff4444", "#ffaa00", "#00ff88"];

/* ─── reusable components ────────────────────────────────── */
const Badge = ({ label, cls }) => (
  <span className={`badge ${cls || "badge-gray"}`}>{label || "—"}</span>
);

const StatCard = ({ icon: Icon, label, value, accent }) => (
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
    <div>
      <p className="text-cyber-muted text-xs uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-bold text-white mt-0.5">{value ?? "—"}</p>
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

const EmptyRow = ({ cols, msg = "No data available." }) => (
  <tr>
    <td colSpan={cols} className="text-center text-cyber-muted py-10 text-sm">{msg}</td>
  </tr>
);

const tooltipStyle = {
  background: "#0f1629", border: "1px solid #1e3a5f",
  borderRadius: 8, color: "#e2e8f0", fontSize: 12,
};

/* ═══════════════════════════════════════════════════════════
   USER DASHBOARD
   ═══════════════════════════════════════════════════════════ */
export default function Dashboard() {
  const navigate = useNavigate();

  /* ── auth guard ── */
  useEffect(() => {
    if (!getToken()) navigate("/login", { replace: true });
  }, [navigate]);

  /* ── state ── */
  const [activeTab,   setActiveTab]   = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profile,     setProfile]     = useState(null);
  const [summary,     setSummary]     = useState(null);
  const [traffic,     setTraffic]     = useState([]);
  const [alerts,      setAlerts]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState("");

  /* ── fetch all ── */
  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [pRes, sRes, tRes, aRes] = await Promise.all([
        API.get("/api/auth/profile",       authHdr()),
        API.get("/api/dashboard/summary",  authHdr()),
        API.get("/api/traffic",            authHdr()),
        API.get("/api/alerts",             authHdr()),
      ]);
      setProfile(pRes.data);
      setSummary(sRes.data);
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

  /* ── chart data ── */
  const protoChartData = summary ? [
    { name: "TCP",  value: summary.tcpCount  || 0 },
    { name: "UDP",  value: summary.udpCount  || 0 },
    { name: "HTTP", value: summary.httpCount || 0 },
    { name: "DNS",  value: summary.dnsCount  || 0 },
    { name: "ICMP", value: summary.icmpCount || 0 },
  ].filter(d => d.value > 0) : [];

  const hourBuckets = {};
  traffic.forEach((t) => {
    const h = `${new Date(t.timestamp).getHours()}:00`;
    hourBuckets[h] = (hourBuckets[h] || 0) + 1;
  });
  const activityData = Object.entries(hourBuckets)
    .sort((a, b) => parseInt(a) - parseInt(b))
    .map(([hour, count]) => ({ hour, count }));

  const sevData = [
    { name: "High",   value: alerts.filter(a => a.severity === "High").length },
    { name: "Medium", value: alerts.filter(a => a.severity === "Medium").length },
    { name: "Low",    value: alerts.filter(a => a.severity === "Low").length },
  ];

  /* ── sidebar nav ── */
  const navItems = [
    { id: "home",     icon: Home,     label: "Home" },
    { id: "traffic",  icon: Activity, label: "Traffic Logs" },
    { id: "alerts",   icon: Bell,     label: "Alerts" },
    { id: "charts",   icon: BarChart2,label: "Charts" },
    { id: "profile",  icon: User,     label: "My Profile" },
  ];

  const displayName = profile?.name || localStorage.getItem("name") || "User";

  /* ═══════════════════ RENDER ═══════════════════ */
  return (
    <div className="min-h-screen bg-cyber-bg flex font-sans text-cyber-text">

      {/* ── SIDEBAR ── */}
      <aside className={`sidebar bg-cyber-card border-r border-cyber-border flex flex-col flex-shrink-0 ${sidebarOpen ? "w-56" : "w-16"}`}>
        {/* brand */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-cyber-border">
          <div className="w-8 h-8 rounded-lg bg-cyber-blue/20 border border-cyber-blue/40 flex items-center justify-center flex-shrink-0">
            <Wifi size={16} className="text-cyber-blue" />
          </div>
          {sidebarOpen && <span className="font-bold text-sm text-cyber-blue tracking-wide">RTP Analyzer</span>}
        </div>

        {/* nav links */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-cyber-blue/15 text-cyber-blue border border-cyber-blue/30"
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

      {/* ── MAIN ── */}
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
              <h1 className="text-sm font-semibold text-white">User Dashboard</h1>
              <p className="text-xs text-cyber-muted">Real-Time Network Traffic Analyzer</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={fetchAll}
              className="p-2 rounded-lg hover:bg-cyber-blue/10 text-cyber-muted hover:text-cyber-blue transition-colors"
              title="Refresh"
            >
              <RefreshCw size={16} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cyber-blue/20 border border-cyber-blue/30 flex items-center justify-center">
                <User size={14} className="text-cyber-blue" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-white">{displayName}</p>
                <p className="text-xs text-cyber-muted capitalize">{profile?.role || "user"}</p>
              </div>
            </div>
          </div>
        </header>

        {/* ── PAGE BODY ── */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6 page-enter">

          {loading && <Spinner />}
          {!loading && error && <ErrorBanner msg={error} />}

          {!loading && !error && (
            <>

              {/* ══ HOME TAB ══ */}
              {activeTab === "home" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-white">Welcome back, {displayName} 👋</h2>
                    <p className="text-cyber-muted text-sm mt-0.5">Here's a snapshot of your network activity</p>
                  </div>

                  {/* stat cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard icon={Activity}        label="Total Packets"  value={summary?.totalPackets}     accent="#00d4ff" />
                    <StatCard icon={ArrowDownCircle} label="Incoming"       value={summary?.incomingPackets}  accent="#00ff88" />
                    <StatCard icon={ArrowUpCircle}   label="Outgoing"       value={summary?.outgoingPackets}  accent="#a78bfa" />
                    <StatCard icon={Bell}            label="Active Alerts"  value={summary?.activeAlerts}     accent="#ff4444" />
                  </div>

                  {/* recent traffic */}
                  <div className="cyber-card p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest">Recent Traffic</h3>
                      <button onClick={() => setActiveTab("traffic")} className="text-xs text-cyber-blue hover:underline">View all →</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="cyber-table">
                        <thead>
                          <tr><th>Source IP</th><th>Dest IP</th><th>Protocol</th><th>Status</th><th>Time</th></tr>
                        </thead>
                        <tbody>
                          {traffic.length === 0
                            ? <EmptyRow cols={5} msg="No traffic logs yet." />
                            : traffic.slice(0, 6).map((t, i) => (
                              <tr key={t._id || i}>
                                <td>{t.sourceIP}</td>
                                <td>{t.destinationIP}</td>
                                <td><Badge label={t.protocol} cls={PROTO_CLS[t.protocol]  || "badge-gray"} /></td>
                                <td><Badge label={t.status}   cls={STATUS_CLS[t.status]   || "badge-gray"} /></td>
                                <td>{fmt(t.timestamp)}</td>
                              </tr>
                            ))
                          }
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* recent alerts */}
                  <div className="cyber-card p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest">Recent Alerts</h3>
                      <button onClick={() => setActiveTab("alerts")} className="text-xs text-cyber-blue hover:underline">View all →</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="cyber-table">
                        <thead>
                          <tr><th>Type</th><th>Severity</th><th>Message</th><th>Time</th></tr>
                        </thead>
                        <tbody>
                          {alerts.length === 0
                            ? <EmptyRow cols={4} msg="No alerts yet." />
                            : alerts.slice(0, 5).map((a, i) => (
                              <tr key={a._id || i}>
                                <td className="font-medium text-white">{a.alertType}</td>
                                <td><Badge label={a.severity} cls={SEV_CLS[a.severity]} /></td>
                                <td className="max-w-xs truncate" title={a.message}>{a.message}</td>
                                <td>{fmt(a.timestamp)}</td>
                              </tr>
                            ))
                          }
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
                    <h2 className="text-lg font-bold text-white">Traffic Logs</h2>
                    <p className="text-cyber-muted text-xs mt-0.5">{traffic.length} total records</p>
                  </div>

                  <div className="cyber-card overflow-x-auto">
                    <table className="cyber-table">
                      <thead>
                        <tr>
                          <th>Source IP</th><th>Dest IP</th><th>Protocol</th>
                          <th>Packet Size</th><th>Status</th><th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {traffic.length === 0
                          ? <EmptyRow cols={6} />
                          : traffic.map((t, i) => (
                            <tr key={t._id || i}>
                              <td>{t.sourceIP}</td>
                              <td>{t.destinationIP}</td>
                              <td><Badge label={t.protocol} cls={PROTO_CLS[t.protocol]  || "badge-gray"} /></td>
                              <td className="font-mono">{t.packetSize} B</td>
                              <td><Badge label={t.status}   cls={STATUS_CLS[t.status]   || "badge-gray"} /></td>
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
                    <h2 className="text-lg font-bold text-white">Alerts</h2>
                    <p className="text-cyber-muted text-xs mt-0.5">{alerts.length} total alerts</p>
                  </div>

                  <div className="cyber-card overflow-x-auto">
                    <table className="cyber-table">
                      <thead>
                        <tr>
                          <th>Alert Type</th><th>Severity</th><th>Source IP</th>
                          <th>Message</th><th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {alerts.length === 0
                          ? <EmptyRow cols={5} />
                          : alerts.map((a, i) => (
                            <tr key={a._id || i}>
                              <td className="font-medium text-white">{a.alertType}</td>
                              <td><Badge label={a.severity} cls={SEV_CLS[a.severity]} /></td>
                              <td className="font-mono">{a.sourceIP}</td>
                              <td className="max-w-xs truncate" title={a.message}>{a.message}</td>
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
                  <h2 className="text-lg font-bold text-white">Network Analytics</h2>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Protocol Distribution */}
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest mb-4">Protocol Distribution</h3>
                      {protoChartData.length === 0
                        ? <p className="text-cyber-muted text-sm text-center py-10">No traffic data.</p>
                        : (
                          <ResponsiveContainer width="100%" height={240}>
                            <PieChart>
                              <Pie
                                data={protoChartData} dataKey="value" nameKey="name"
                                cx="50%" cy="50%" outerRadius={90}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                              >
                                {protoChartData.map((_, i) => (
                                  <Cell key={i} fill={PROTO_COLORS[i % PROTO_COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip contentStyle={tooltipStyle} />
                              <Legend wrapperStyle={{ color: "#64748b", fontSize: 12 }} />
                            </PieChart>
                          </ResponsiveContainer>
                        )
                      }
                    </div>

                    {/* Alert Severity */}
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest mb-4">Alert Severity</h3>
                      {sevData.every(d => d.value === 0)
                        ? <p className="text-cyber-muted text-sm text-center py-10">No alert data.</p>
                        : (
                          <ResponsiveContainer width="100%" height={240}>
                            <BarChart data={sevData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                              <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
                              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                              <Tooltip contentStyle={tooltipStyle} />
                              <Bar dataKey="value" name="Alerts" radius={[6, 6, 0, 0]}>
                                {sevData.map((_, i) => (
                                  <Cell key={i} fill={SEV_COLORS[i % SEV_COLORS.length]} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        )
                      }
                    </div>

                    {/* Traffic Activity */}
                    <div className="cyber-card p-5 lg:col-span-2">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest mb-4">Traffic Activity by Hour</h3>
                      {activityData.length === 0
                        ? <p className="text-cyber-muted text-sm text-center py-10">No traffic data.</p>
                        : (
                          <ResponsiveContainer width="100%" height={210}>
                            <BarChart data={activityData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                              <XAxis dataKey="hour" tick={{ fill: "#64748b", fontSize: 11 }} />
                              <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                              <Tooltip contentStyle={tooltipStyle} />
                              <Legend wrapperStyle={{ color: "#64748b", fontSize: 12 }} />
                              <Bar dataKey="count" name="Packets" fill="#00d4ff" radius={[4, 4, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        )
                      }
                    </div>

                  </div>
                </div>
              )}

              {/* ══ PROFILE TAB ══ */}
              {activeTab === "profile" && (
                <div className="space-y-6 max-w-xl">
                  <h2 className="text-lg font-bold text-white">My Profile</h2>

                  <div className="cyber-card neon-top p-6 space-y-5">
                    {/* avatar */}
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-cyber-blue/20 border border-cyber-blue/30 flex items-center justify-center">
                        <User size={28} className="text-cyber-blue" />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-white">{profile?.name}</p>
                        <Badge label={profile?.role} cls={ROLE_CLS[profile?.role] || "badge-gray"} />
                      </div>
                    </div>

                    <hr className="border-cyber-border" />

                    {/* fields */}
                    {[
                      { icon: User,     label: "Full Name", value: profile?.name },
                      { icon: Shield,   label: "Email",     value: profile?.email },
                      { icon: Activity, label: "Role",      value: profile?.role },
                      { icon: Calendar, label: "Member Since", value: profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString("en-IN", { dateStyle: "long" }) : "—" },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-center gap-4 py-2">
                        <div className="w-8 h-8 rounded-lg bg-cyber-blue/10 border border-cyber-border flex items-center justify-center flex-shrink-0">
                          <Icon size={15} className="text-cyber-blue" />
                        </div>
                        <div>
                          <p className="text-xs text-cyber-muted uppercase tracking-widest">{label}</p>
                          <p className="text-sm font-medium text-white mt-0.5 capitalize">{value || "—"}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-cyber-muted">
                    ℹ️ Profile details are read-only. Contact your administrator to update account information.
                  </p>
                </div>
              )}

            </>
          )}
        </main>
      </div>
    </div>
  );
}