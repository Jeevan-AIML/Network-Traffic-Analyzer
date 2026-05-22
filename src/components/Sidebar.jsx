import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Activity, FileText, AlertTriangle,
  Shield, Info, ChevronLeft, ChevronRight, Wifi,
  LogOut, User
} from 'lucide-react';

/**
 * Sidebar — collapsible navigation for authenticated pages.
 * Collapses to icon-only mode on click.
 */
export default function Sidebar({ collapsed, setCollapsed }) {
  const location = useLocation();
  const navigate  = useNavigate();

  const navItems = [
    { to: '/dashboard',     icon: LayoutDashboard, label: 'Dashboard'    },
    { to: '/live-traffic',  icon: Activity,         label: 'Live Traffic' },
    { to: '/logs',          icon: FileText,         label: 'Logs'         },
    { to: '/alerts',        icon: AlertTriangle,    label: 'Alerts'       },
    { to: '/admin',         icon: Shield,           label: 'Admin Panel'  },
    { to: '/about',         icon: Info,             label: 'About'        },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    // TODO: clear auth token when backend is connected
    navigate('/login');
  };

  return (
    <aside
      className={`sidebar flex flex-col bg-cyber-card border-r border-cyber-border h-screen sticky top-0
        ${collapsed ? 'w-16' : 'w-60'}`}
    >
      {/* Logo Area */}
      <div className={`flex items-center h-16 border-b border-cyber-border px-3 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <Wifi size={20} className="text-cyber-blue" />
            <span className="text-sm font-bold text-white">RTP<span className="text-cyber-blue">Analyzer</span></span>
          </Link>
        )}
        {collapsed && <Wifi size={20} className="text-cyber-blue" />}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-cyber-muted hover:text-cyber-blue transition-colors ml-auto"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-1 px-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <Link key={to} to={to}>
            <div
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group cursor-pointer
                ${isActive(to)
                  ? 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/20'
                  : 'text-cyber-muted hover:bg-white/5 hover:text-white border border-transparent'}`}
              title={collapsed ? label : ''}
            >
              <Icon size={18} className={`shrink-0 ${isActive(to) ? 'text-cyber-blue' : 'group-hover:text-cyber-blue'}`} />
              {!collapsed && (
                <span className="text-sm font-medium truncate">{label}</span>
              )}
              {/* Active indicator dot */}
              {isActive(to) && collapsed && (
                <span className="absolute left-0 w-0.5 h-8 bg-cyber-blue rounded-r" />
              )}
            </div>
          </Link>
        ))}
      </nav>

      {/* User / Logout */}
      <div className="border-t border-cyber-border p-2">
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-cyber-blue/20 flex items-center justify-center">
              <User size={16} className="text-cyber-blue" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">Admin User</p>
              <p className="text-xs text-cyber-muted truncate">admin@rtp.dev</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-cyber-muted hover:text-red-400 hover:bg-red-400/10 transition-all ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Logout' : ''}
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
