import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  Users, Shield, Activity, AlertTriangle, Network,
  LogOut, Search, Trash2, ChevronRight, Wifi,
  BarChart2, Bell, Home, RefreshCw, Eye,
} from "lucide-react";

/* ── helpers ───────────────────────────────────────────── */
const token = () => localStorage.getItem("token");
const authHeader = () => ({ headers: { Authorization: `Bearer ${token()}` } });

const fmt = (d) =>
  d ? new Date(d).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }) : "—";

const SEVERITY_CLASS = { High: "badge-red", Medium: "badge-yellow", Low: "badge-green" };
const ROLE_CLASS = { admin: "badge-purple", staff: "badge-blue", user: "badge-gray" };
const STATUS_CLASS = { normal: "badge-green", suspicious: "badge-red", blocked: "badge-yellow" };

const PROTO_COLORS = ["#00d4ff", "#00ff88", "#ffaa00", "#ff4444", "#a78bfa", "#38bdf8"];

/* ── small reusable badge ──────────────────────────────── */
const Badge = ({ label, cls }) => (
  <span className={`badge ${cls || "badge-gray"}`}>{label}</span>
);

/* ── stat card ─────────────────────────────────────────── */
const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="cyber-card p-5 flex items-center gap-4 hover:scale-[1.02] transition-transform">
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: `${accent}18`, border: `1px solid ${accent}40` }}
    >
      <Icon size={22} style={{ color: accent }} />
    </div>
    <div>
      <p className="text-cyber-muted text-xs uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-bold text-white mt-0.5">{value ?? "—"}</p>
    </div>
  </div>
);

/* ── loading spinner ───────────────────────────────────── */
const Spinner = () => (
  <div className="flex items-center justify-center py-20">
    <div className="w-10 h-10 border-4 border-cyber-border border-t-cyber-blue rounded-full animate-spin" />
  </div>
);

/* ── error banner ──────────────────────────────────────── */
const ErrorBanner = ({ msg }) => (
  <div className="cyber-card border-red-500/40 bg-red-900/10 p-4 flex items-center gap-3 text-red-400 text-sm">
    <AlertTriangle size={18} /> {msg}
  </div>
);

/* ══════════════════════════════════════════════════════════
   ADMIN DASHBOARD
   ══════════════════════════════════════════════════════════ */
export default function AdminDashboard() {
  const navigate = useNavigate();

  /* ── auth guard ── */
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!token() || role !== "admin") navigate("/login", { replace: true });
  }, [navigate]);

  /* ── state ── */
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats]         = useState(null);
  const [users, setUsers]         = useState([]);
  const [traffic, setTraffic]     = useState([]);
  const [alerts, setAlerts]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");
  const [search, setSearch]       = useState("");
  const [roleFilter, setRoleFilter]     = useState("all");
  const [protoFilter, setProtoFilter]   = useState("all");
  const [sevFilter, setSevFilter]       = useState("all");
  const [sidebarOpen, setSidebarOpen]   = useState(true);
  const adminName = localStorage.getItem("name") || "Administrator";

  /* ── fetch all data ── */
  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [sRes, uRes, tRes, aRes] = await Promise.all([
        API.get("/api/admin/stats", authHeader()),
        API.get("/api/admin/users", authHeader()),
        API.get("/api/traffic", authHeader()),
        API.get("/api/alerts", authHeader()),
      ]);
      setStats(sRes.data);
      setUsers(uRes.data.users || []);
      setTraffic(tRes.data.logs || []);
      setAlerts(aRes.data.alerts || []);
    } catch (e) {
      const msg = e.response?.data?.message || "Failed to load dashboard data.";
      setError(msg);
      if (e.response?.status === 401 || e.response?.status === 403) navigate("/login");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  /* ── delete user ── */
  const handleDeleteUser = async (id, email) => {
    if (!window.confirm(`Delete user "${email}"? This cannot be undone.`)) return;
    try {
      await API.delete(`/api/admin/users/${id}`, authHeader());
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (e) {
      alert(e.response?.data?.message || "Failed to delete user.");
    }
  };

  /* ── logout ── */
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  /* ── filtered data ── */
  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase();
    const matchQ = !q || u.email?.toLowerCase().includes(q) || u.name?.toLowerCase().includes(q);
    const matchR = roleFilter === "all" || u.role === roleFilter;
    return matchQ && matchR;
  });

  const filteredTraffic = traffic.filter((t) => {
    const q = search.toLowerCase();
    const matchQ = !q || t.sourceIP?.includes(q) || t.destinationIP?.includes(q);
    const matchP = protoFilter === "all" || t.protocol === protoFilter;
    return matchQ && matchP;
  });

  const filteredAlerts = alerts.filter((a) => {
    const q = search.toLowerCase();
    const matchQ = !q || a.sourceIP?.includes(q) || a.message?.toLowerCase().includes(q);
    const matchS = sevFilter === "all" || a.severity === sevFilter;
    return matchQ && matchS;
  });

  /* ── chart data ── */
  const protoCounts = traffic.reduce((acc, t) => {
    acc[t.protocol] = (acc[t.protocol] || 0) + 1;
    return acc;
  }, {});
  const protoChartData = Object.entries(protoCounts).map(([name, value]) => ({ name, value }));

  const sevCounts = { High: 0, Medium: 0, Low: 0 };
  alerts.forEach((a) => { if (sevCounts[a.severity] !== undefined) sevCounts[a.severity]++; });
  const sevChartData = Object.entries(sevCounts).map(([name, value]) => ({ name, value }));
  const SEV_COLORS = ["#ff4444", "#ffaa00", "#00ff88"];

  const hourCounts = {};
  traffic.forEach((t) => {
    const h = new Date(t.timestamp).getHours();
    const label = `${h}:00`;
    hourCounts[label] = (hourCounts[label] || 0) + 1;
  });
  const trafficChartData = Object.entries(hourCounts)
    .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
    .map(([hour, count]) => ({ hour, count }));

  /* ── sidebar nav items ── */
  const navItems = [
    { id: "overview", icon: Home,     label: "Overview" },
    { id: "users",    icon: Users,    label: "User Mgmt" },
    { id: "traffic",  icon: Activity, label: "Traffic" },
    { id: "alerts",   icon: Bell,     label: "Alerts" },
    { id: "charts",   icon: BarChart2,label: "Charts" },
  ];

  const protocols = [...new Set(traffic.map((t) => t.protocol).filter(Boolean))];

  /* ════════════════════════════════ RENDER ════════════════════════════════ */
  return (
    <div className="min-h-screen bg-cyber-bg flex font-sans text-cyber-text">

      {/* ── SIDEBAR ── */}
      <aside
        className={`sidebar bg-cyber-card border-r border-cyber-border flex flex-col transition-all duration-300 ${sidebarOpen ? "w-56" : "w-16"} flex-shrink-0`}
      >
        {/* logo */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-cyber-border">
          <div className="w-8 h-8 rounded-lg bg-cyber-blue/20 border border-cyber-blue/40 flex items-center justify-center flex-shrink-0">
            <Wifi size={16} className="text-cyber-blue" />
          </div>
          {sidebarOpen && <span className="font-bold text-sm text-cyber-blue tracking-wide">RTP Admin</span>}
        </div>

        {/* nav */}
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
            onClick={handleLogout}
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
              <h1 className="text-sm font-semibold text-white">Admin Dashboard</h1>
              <p className="text-xs text-cyber-muted">Real-Time Network Traffic Analyzer</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={fetchAll} className="p-2 rounded-lg hover:bg-cyber-blue/10 text-cyber-muted hover:text-cyber-blue transition-colors" title="Refresh">
              <RefreshCw size={16} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cyber-blue/20 border border-cyber-blue/30 flex items-center justify-center">
                <Shield size={14} className="text-cyber-blue" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-white">{adminName}</p>
                <p className="text-xs text-cyber-muted">Administrator</p>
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
              {/* ── OVERVIEW TAB ── */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-white mb-1">System Overview</h2>
                    <p className="text-cyber-muted text-sm">Live stats pulled from backend APIs</p>
                  </div>

                  {/* stat cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                    <StatCard icon={Users}         label="Total Users"     value={stats?.totalUsers}       accent="#00d4ff" />
                    <StatCard icon={Shield}        label="Admins"          value={stats?.adminUsers}       accent="#a78bfa" />
                    <StatCard icon={Eye}           label="Staff"           value={users.filter(u=>u.role==="staff").length} accent="#00ff88" />
                    <StatCard icon={Activity}      label="Traffic Logs"    value={stats?.totalTrafficLogs} accent="#ffaa00" />
                    <StatCard icon={Bell}          label="Active Alerts"   value={stats?.unresolvedAlerts} accent="#ff4444" />
                    <StatCard icon={AlertTriangle} label="Suspicious"      value={traffic.filter(t=>t.status==="suspicious").length} accent="#ff6b35" />
                  </div>

                  {/* recent users */}
                  {stats?.recentUsers?.length > 0 && (
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-blue mb-4 uppercase tracking-widest">Recent Registrations</h3>
                      <div className="overflow-x-auto">
                        <table className="cyber-table">
                          <thead>
                            <tr>
                              <th>Name</th><th>Email</th><th>Role</th><th>Joined</th>
                            </tr>
                          </thead>
                          <tbody>
                            {stats.recentUsers.map((u) => (
                              <tr key={u._id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td><Badge label={u.role} cls={ROLE_CLASS[u.role]} /></td>
                                <td>{fmt(u.createdAt)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── USERS TAB ── */}
              {activeTab === "users" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative flex-1 min-w-48">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                      <input className="cyber-input pl-9 text-sm" placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <select className="cyber-input w-36 text-sm" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
                      <option value="all">All Roles</option>
                      <option value="admin">Admin</option>
                      <option value="staff">Staff</option>
                      <option value="user">User</option>
                    </select>
                    <span className="text-cyber-muted text-xs">{filteredUsers.length} records</span>
                  </div>

                  <div className="cyber-card overflow-x-auto">
                    <table className="cyber-table">
                      <thead>
                        <tr>
                          <th>Name</th><th>Email</th><th>Role</th><th>Created</th><th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.length === 0 ? (
                          <tr><td colSpan={5} className="text-center text-cyber-muted py-10">No users found.</td></tr>
                        ) : filteredUsers.map((u) => (
                          <tr key={u._id}>
                            <td className="font-medium text-white">{u.name}</td>
                            <td>{u.email}</td>
                            <td><Badge label={u.role} cls={ROLE_CLASS[u.role]} /></td>
                            <td>{fmt(u.createdAt)}</td>
                            <td>
                              <button
                                onClick={() => handleDeleteUser(u._id, u.email)}
                                className="btn-danger flex items-center gap-1.5 text-xs py-1.5 px-3"
                              >
                                <Trash2 size={12} /> Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── TRAFFIC TAB ── */}
              {activeTab === "traffic" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative flex-1 min-w-48">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                      <input className="cyber-input pl-9 text-sm" placeholder="Search by IP address…" value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <select className="cyber-input w-36 text-sm" value={protoFilter} onChange={e => setProtoFilter(e.target.value)}>
                      <option value="all">All Protocols</option>
                      {protocols.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <span className="text-cyber-muted text-xs">{filteredTraffic.length} logs</span>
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
                        {filteredTraffic.length === 0 ? (
                          <tr><td colSpan={7} className="text-center text-cyber-muted py-10">No traffic logs found.</td></tr>
                        ) : filteredTraffic.map((t, i) => (
                          <tr key={t._id || i}>
                            <td>{t.sourceIP}</td>
                            <td>{t.destinationIP}</td>
                            <td><Badge label={t.protocol} cls="badge-blue" /></td>
                            <td>{t.packetSize} B</td>
                            <td><Badge label={t.direction} cls="badge-gray" /></td>
                            <td><Badge label={t.status} cls={STATUS_CLASS[t.status] || "badge-gray"} /></td>
                            <td>{fmt(t.timestamp)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── ALERTS TAB ── */}
              {activeTab === "alerts" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative flex-1 min-w-48">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                      <input className="cyber-input pl-9 text-sm" placeholder="Search by IP or message…" value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <select className="cyber-input w-36 text-sm" value={sevFilter} onChange={e => setSevFilter(e.target.value)}>
                      <option value="all">All Severity</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <span className="text-cyber-muted text-xs">{filteredAlerts.length} alerts</span>
                  </div>

                  <div className="cyber-card overflow-x-auto">
                    <table className="cyber-table">
                      <thead>
                        <tr>
                          <th>Type</th><th>Severity</th><th>Source IP</th>
                          <th>Message</th><th>Resolved</th><th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAlerts.length === 0 ? (
                          <tr><td colSpan={6} className="text-center text-cyber-muted py-10">No alerts found.</td></tr>
                        ) : filteredAlerts.map((a, i) => (
                          <tr key={a._id || i}>
                            <td className="font-medium text-white">{a.alertType}</td>
                            <td><Badge label={a.severity} cls={SEVERITY_CLASS[a.severity]} /></td>
                            <td>{a.sourceIP}</td>
                            <td className="max-w-xs truncate" title={a.message}>{a.message}</td>
                            <td>
                              <Badge label={a.resolved ? "Yes" : "No"} cls={a.resolved ? "badge-green" : "badge-red"} />
                            </td>
                            <td>{fmt(a.timestamp)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── CHARTS TAB ── */}
              {activeTab === "charts" && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-white">Analytics Charts</h2>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Protocol Distribution */}
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest mb-4">Protocol Distribution</h3>
                      {protoChartData.length === 0 ? (
                        <p className="text-cyber-muted text-sm text-center py-10">No traffic data.</p>
                      ) : (
                        <ResponsiveContainer width="100%" height={240}>
                          <PieChart>
                            <Pie data={protoChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                              {protoChartData.map((_, idx) => (
                                <Cell key={idx} fill={PROTO_COLORS[idx % PROTO_COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip contentStyle={{ background: "#0f1629", border: "1px solid #1e3a5f", borderRadius: 8, color: "#e2e8f0" }} />
                          </PieChart>
                        </ResponsiveContainer>
                      )}
                    </div>

                    {/* Alert Severity */}
                    <div className="cyber-card p-5">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest mb-4">Alert Severity Breakdown</h3>
                      {sevChartData.every(d => d.value === 0) ? (
                        <p className="text-cyber-muted text-sm text-center py-10">No alerts data.</p>
                      ) : (
                        <ResponsiveContainer width="100%" height={240}>
                          <BarChart data={sevChartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                            <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
                            <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                            <Tooltip contentStyle={{ background: "#0f1629", border: "1px solid #1e3a5f", borderRadius: 8, color: "#e2e8f0" }} />
                            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                              {sevChartData.map((_, idx) => (
                                <Cell key={idx} fill={SEV_COLORS[idx]} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      )}
                    </div>

                    {/* Traffic by Hour */}
                    <div className="cyber-card p-5 lg:col-span-2">
                      <h3 className="text-sm font-semibold text-cyber-blue uppercase tracking-widest mb-4">Traffic Volume by Hour</h3>
                      {trafficChartData.length === 0 ? (
                        <p className="text-cyber-muted text-sm text-center py-10">No traffic data.</p>
                      ) : (
                        <ResponsiveContainer width="100%" height={220}>
                          <BarChart data={trafficChartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                            <XAxis dataKey="hour" tick={{ fill: "#64748b", fontSize: 11 }} />
                            <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                            <Tooltip contentStyle={{ background: "#0f1629", border: "1px solid #1e3a5f", borderRadius: 8, color: "#e2e8f0" }} />
                            <Legend wrapperStyle={{ color: "#64748b", fontSize: 12 }} />
                            <Bar dataKey="count" name="Packets" fill="#00d4ff" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      )}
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