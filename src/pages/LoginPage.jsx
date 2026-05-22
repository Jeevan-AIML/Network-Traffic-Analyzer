import API from "../api/api";
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Wifi, AlertCircle, LogIn } from 'lucide-react';

/**
 * Login Page — email/password form with frontend validation.
 * TODO: Replace handleSubmit with a real API call to POST /api/auth/login
 */
export default function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm]     = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  // ─── Validation ────────────────────────────────────────
  function validate() {
    const errs = {};
    if (!form.email) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Enter a valid email address';
    }
    if (!form.password) {
      errs.password = 'Password is required';
    } else if (form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    return errs;
  }

  // ─── Submit ─────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    // Simulate API call delay
    // TODO: Replace with: const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify(form) })
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };
const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/api/auth/login", {
      email: form.email,
      password: form.password,
    });

    const token = res.data.token || res.data.user?.token;

    localStorage.setItem("token", token);

    alert("Login successful");

    localStorage.setItem("role", res.data.user.role);

if (res.data.user.role === "admin") {
  window.location.href = "/admin";
} else if (res.data.user.role === "staff") {
  window.location.href = "/staff";
} else {
  window.location.href = "/dashboard";
}
  } catch (error) {
    console.log(error.response?.data || error);
    alert("Login failed");
  }
};
  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-cyber-grid bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md page-enter">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyber-blue/10 border border-cyber-blue/30 mb-4">
            <Wifi size={28} className="text-cyber-blue" />
          </div>
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-cyber-muted text-sm mt-1">Sign in to your Network Traffic Analyzer account</p>
        </div>

        {/* Card */}
        <div className="cyber-card neon-top p-8">
          <form onSubmit={handleLogin} noValidate className="space-y-5">

            {/* Email */}
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-cyber-muted uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                <input
                  id="login-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="admin@rtp.dev"
                  className={`cyber-input pl-10 ${errors.email ? 'error' : ''}`}
                  autoComplete="email"
                />
              </div>
              {errors.email && (
                <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                  <AlertCircle size={12} /> {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-cyber-muted uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                <input
                  id="login-password"
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange('password')}
                  placeholder="••••••••"
                  className={`cyber-input pl-10 pr-10 ${errors.password ? 'error' : ''}`}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cyber-muted hover:text-white transition-colors"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                  <AlertCircle size={12} /> {errors.password}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3 mt-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-cyber-bg border-t-transparent rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  <LogIn size={16} /> Sign In
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 text-cyber-muted text-xs">
              <div className="flex-1 h-px bg-cyber-border" />
              <span>Don't have an account?</span>
              <div className="flex-1 h-px bg-cyber-border" />
            </div>

            <Link to="/signup">
              <button type="button" className="btn-secondary w-full py-2.5 text-sm">
                Create Account
              </button>
            </Link>
          </form>
        </div>

        {/* Demo hint */}
        <p className="text-center text-xs text-cyber-muted mt-4">
          Demo: use any valid email &amp; password (6+ chars) to enter the dashboard
        </p>
      </div>
    </div>
  );
}
