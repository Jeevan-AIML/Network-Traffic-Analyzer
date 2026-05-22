import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Activity, AlertTriangle, Database,
  Wifi, Lock, Eye, Zap, ArrowRight, ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';

/**
 * Home Page — landing page with hero, features, and CTA.
 */

const features = [
  {
    icon: Activity,
    title: 'Live Traffic Monitoring',
    desc: 'Capture and visualize real-time network packets with protocol-level insights.',
    color: 'text-cyber-blue',
    bg: 'bg-cyber-blue/10',
  },
  {
    icon: AlertTriangle,
    title: 'Intelligent Alerts',
    desc: 'Detect anomalies like DDoS attempts, port scans, and suspicious IP activity instantly.',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
  },
  {
    icon: Database,
    title: 'Traffic Logs',
    desc: 'Comprehensive log storage with search, filter, and export capabilities.',
    color: 'text-cyber-green',
    bg: 'bg-cyber-green/10',
  },
  {
    icon: Shield,
    title: 'Protocol Analysis',
    desc: 'Breakdown of TCP, UDP, HTTP, DNS, ICMP and more with visual charts.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    icon: Lock,
    title: 'Role-Based Access',
    desc: 'Admin, Analyst, and Viewer roles with granular permission management.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: Eye,
    title: 'Admin Dashboard',
    desc: 'Full system control with user management and traffic statistics.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
  },
];

const stats = [
  { label: 'Packets Analyzed',    value: '1.28M+' },
  { label: 'Protocols Supported', value: '12+'    },
  { label: 'Alerts Detected',     value: '2,400+' },
  { label: 'Uptime',              value: '99.9%'  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cyber-bg">
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        {/* Cyber grid background */}
        <div className="absolute inset-0 bg-cyber-grid bg-grid opacity-30 pointer-events-none" />
        {/* Glow blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-cyber-green/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center page-enter">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-cyber-card border border-cyber-border rounded-full px-4 py-1.5 text-xs text-cyber-blue font-semibold mb-6">
            <Zap size={12} className="fill-current" />
            Real Time Project — Network Security
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Real-Time{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-green text-glow-blue">
              Network Traffic
            </span>
            {' '}Analyzer
          </h1>

          <p className="text-lg text-cyber-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            A professional cybersecurity dashboard for monitoring, analyzing, and alerting on
            live network traffic in real time — built for enterprise and academic deployment.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/dashboard">
              <button className="btn-primary flex items-center gap-2 px-8 py-3 text-base">
                Get Started <ArrowRight size={16} />
              </button>
            </Link>
            <Link to="/login">
              <button className="btn-secondary flex items-center gap-2 px-8 py-3 text-base">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="btn-secondary flex items-center gap-2 px-8 py-3 text-base">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-y border-cyber-border bg-cyber-card/50 py-8 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-extrabold text-cyber-blue font-mono">{s.value}</p>
              <p className="text-xs text-cyber-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Powerful Features</h2>
            <p className="text-cyber-muted">Everything you need for comprehensive network security analysis</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="cyber-card p-6 group hover:scale-[1.02] transition-transform">
                <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                  <Icon size={22} className={color} />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-cyber-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto cyber-card neon-top p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-cyber-blue/3 pointer-events-none" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-3">Ready to monitor your network?</h2>
            <p className="text-cyber-muted mb-6">Set up your analyzer dashboard and start protecting your infrastructure.</p>
            <Link to="/signup">
              <button className="btn-primary flex items-center gap-2 mx-auto px-8 py-3">
                Create Account <ChevronRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyber-border py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Wifi size={16} className="text-cyber-blue" />
          <span className="font-bold text-white">RTP<span className="text-cyber-blue">Analyzer</span></span>
        </div>
        <p className="text-xs text-cyber-muted">
          Real-Time Network Traffic Analyzer — BTech Project © 2026. Frontend only — connect Node.js backend for production.
        </p>
      </footer>
    </div>
  );
}
