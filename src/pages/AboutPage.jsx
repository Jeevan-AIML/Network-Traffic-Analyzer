import React from 'react';
import { Link } from 'react-router-dom';
import {
  Wifi, Github, Linkedin, Mail, Shield, Target, Layers,
  BookOpen, Code2, Users, GraduationCap, ExternalLink
} from 'lucide-react';
import Navbar from '../components/Navbar';

/**
 * About Page — project description, tech stack, team, and academic context.
 */

const techStack = [
  { name: 'React.js',      desc: 'Frontend framework',   color: 'text-cyber-blue'   },
  { name: 'Vite',          desc: 'Build tool',            color: 'text-yellow-400'   },
  { name: 'Tailwind CSS',  desc: 'Utility-first CSS',     color: 'text-cyan-400'     },
  { name: 'Recharts',      desc: 'Data visualization',    color: 'text-cyber-green'  },
  { name: 'React Router',  desc: 'Client-side routing',   color: 'text-red-400'      },
  { name: 'Lucide Icons',  desc: 'Icon library',          color: 'text-purple-400'   },
  { name: 'Node.js',       desc: 'Backend (planned)',      color: 'text-green-400'    },
  { name: 'Express.js',    desc: 'REST API (planned)',     color: 'text-orange-400'   },
  { name: 'MongoDB',       desc: 'Database (planned)',     color: 'text-emerald-400'  },
];

const features = [
  { icon: Shield,    title: 'Intrusion Detection',   desc: 'Detect DDoS attacks, port scans, and suspicious IP patterns in real time.' },
  { icon: Target,    title: 'Protocol Analysis',     desc: 'Deep inspection of TCP, UDP, HTTP, DNS, ICMP, and FTP traffic.' },
  { icon: Layers,    title: 'Traffic Visualization', desc: 'Beautiful charts and graphs for instant insight into network behaviour.' },
  { icon: BookOpen,  title: 'Log Management',        desc: 'Searchable and filterable historical traffic logs with export support.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cyber-bg">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto page-enter">

          {/* ── Hero ── */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyber-blue/10 border border-cyber-blue/30 mb-6">
              <Wifi size={36} className="text-cyber-blue" />
            </div>
            <h1 className="text-4xl font-extrabold text-white mb-4">
              Real-Time Network{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-green">
                Traffic Analyzer
              </span>
            </h1>
            <p className="text-cyber-muted text-lg max-w-2xl mx-auto leading-relaxed">
              A comprehensive BTech final-year project for real-time monitoring, analysis,
              and alerting of network traffic with a professional cybersecurity dashboard.
            </p>
          </div>

          {/* ── Project Overview ── */}
          <div className="cyber-card p-8 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap size={20} className="text-cyber-blue" />
              <h2 className="text-xl font-bold text-white">Project Overview</h2>
            </div>
            <div className="space-y-3 text-cyber-muted leading-relaxed text-sm">
              <p>
                The <strong className="text-white">Real-Time Network Traffic Analyzer</strong> is designed to capture, 
                analyze, and visualize live network packets on a local or enterprise network. The system identifies 
                protocol types, detects suspicious activity, and generates real-time security alerts.
              </p>
              <p>
                Built as a full-stack application, the frontend provides an intuitive cybersecurity-themed 
                dashboard while the backend (Node.js + Express) handles packet capture and storage in MongoDB. 
                The project demonstrates applied knowledge of computer networking, web development, and cybersecurity.
              </p>
              <p>
                The frontend is fully functional with simulated live data and is ready to connect to the backend 
                REST API by replacing dummy data with fetch/axios calls.
              </p>
            </div>
          </div>

          {/* ── Key Features ── */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
              <Target size={18} className="text-cyber-green" /> Key Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="cyber-card p-5 flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyber-blue/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-cyber-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-1">{title}</h3>
                    <p className="text-xs text-cyber-muted leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Tech Stack ── */}
          <div className="cyber-card p-8 mb-8">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
              <Code2 size={18} className="text-cyber-blue" /> Technology Stack
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {techStack.map(t => (
                <div key={t.name} className="flex items-center gap-3 p-3 rounded-lg bg-white/3 border border-cyber-border/50">
                  <span className={`text-sm font-bold ${t.color}`}>{t.name}</span>
                  <span className="text-xs text-cyber-muted ml-auto">{t.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Team ── */}
          <div className="cyber-card p-8 mb-8">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
              <Users size={18} className="text-cyber-blue" /> Project Team
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Lead Developer',       role: 'Full Stack Development & Architecture'    },
                { name: 'Network Engineer',     role: 'Packet Capture & Protocol Analysis'       },
                { name: 'Security Analyst',     role: 'Intrusion Detection & Alert System'       },
                { name: 'UI/UX Designer',       role: 'Dashboard Design & User Experience'       },
              ].map(m => (
                <div key={m.role} className="flex items-center gap-3 p-4 rounded-lg bg-white/3 border border-cyber-border/50">
                  <div className="w-10 h-10 rounded-full bg-cyber-blue/20 flex items-center justify-center">
                    <Users size={16} className="text-cyber-blue" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{m.name}</p>
                    <p className="text-xs text-cyber-muted">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Links ── */}
          <div className="text-center">
            <Link to="/dashboard">
              <button className="btn-primary flex items-center gap-2 mx-auto px-8 py-3">
                <Wifi size={16} /> Open Dashboard
              </button>
            </Link>
            <p className="text-xs text-cyber-muted mt-4">
              BTech Computer Science & Engineering — Network Security Project — 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
