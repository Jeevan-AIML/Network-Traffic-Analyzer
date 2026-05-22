import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Activity, Shield, LogIn, UserPlus, Menu, X, Wifi
} from 'lucide-react';

/**
 * Navbar — top navigation for public pages (Home, Login, Signup, About).
 * Shows hamburger menu on mobile.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/',       label: 'Home'  },
    { to: '/about',  label: 'About' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cyber-bg/90 backdrop-blur-md border-b border-cyber-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Wifi size={24} className="text-cyber-blue group-hover:animate-pulse" />
              <div className="absolute inset-0 blur-sm bg-cyber-blue/30 rounded-full" />
            </div>
            <span className="font-bold text-lg text-white">
              RTP<span className="text-cyber-blue">Analyzer</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-cyber-blue text-glow-blue'
                    : 'text-cyber-muted hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login">
              <button className="btn-secondary flex items-center gap-2 text-sm py-2">
                <LogIn size={15} /> Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="btn-primary flex items-center gap-2 text-sm py-2">
                <UserPlus size={15} /> Sign Up
              </button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-cyber-muted hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-cyber-card border-t border-cyber-border px-4 py-4 space-y-3">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block text-sm font-medium py-2 transition-colors ${
                isActive(link.to) ? 'text-cyber-blue' : 'text-cyber-muted hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-cyber-border">
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <button className="btn-secondary w-full text-sm">Login</button>
            </Link>
            <Link to="/signup" onClick={() => setMobileOpen(false)}>
              <button className="btn-primary w-full text-sm">Sign Up</button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
