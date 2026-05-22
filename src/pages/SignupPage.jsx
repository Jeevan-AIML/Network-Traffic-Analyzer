import API from "../api/api";
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Wifi, AlertCircle, UserPlus } from 'lucide-react';

/**
 * Signup Page — registration form with full frontend validation.
 * TODO: Replace handleSubmit with a real API call to POST /api/auth/register
 */
export default function SignupPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: ''
  });
  const [errors, setErrors]   = useState({});
  const [showPw, setShowPw]   = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [loading, setLoading] = useState(false);

  // ─── Validation ────────────────────────────────────────
  function validate() {
    const errs = {};
    if (!form.name.trim()) {
      errs.name = 'Full name is required';
    } else if (form.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }
    if (!form.email) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Enter a valid email address';
    }
    if (!form.password) {
      errs.password = 'Password is required';
    } else if (form.password.length < 8) {
      errs.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[A-Z])(?=.*[0-9])/.test(form.password)) {
      errs.password = 'Must include at least one uppercase letter and one number';
    }
    if (!form.confirmPassword) {
      errs.confirmPassword = 'Please confirm your password';
    } else if (form.password !== form.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    return errs;
  }

  // ─── Submit ─────────────────────────────────────────────
  const handleSubmit = async (e) => {
    
    e.preventDefault();
    try {
  await API.post("/api/auth/signup", {
    name: form.name,
    email: form.email,
    password: form.password,
    role: "user",
  });

  alert("Account created successfully");

  window.location.href = "/login";

} catch (error) {
  console.log(error.response?.data || error);
  alert("Signup failed");
}
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    // Simulate API call
    // TODO: Replace with: const res = await fetch('/api/auth/register', { method: 'POST', body: JSON.stringify(form) })
    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 1200);
  };

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  // Password strength indicator
  const pwStrength = () => {
    const p = form.password;
    if (!p) return null;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    const map = [
      { label: 'Weak',   color: 'bg-red-500',    width: 'w-1/4' },
      { label: 'Fair',   color: 'bg-yellow-500',  width: 'w-2/4' },
      { label: 'Good',   color: 'bg-cyber-blue',  width: 'w-3/4' },
      { label: 'Strong', color: 'bg-cyber-green', width: 'w-full' },
    ];
    return map[score - 1];
  };

  const strength = pwStrength();

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyber-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md page-enter">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyber-green/10 border border-cyber-green/30 mb-4">
            <Wifi size={28} className="text-cyber-green" />
          </div>
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
          <p className="text-cyber-muted text-sm mt-1">Join Network Traffic Analyzer to monitor your network</p>
        </div>

        <div className="cyber-card neon-top-green p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">

            {/* Name */}
            <div>
              <label htmlFor="signup-name" className="block text-xs font-semibold text-cyber-muted uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                <input
                  id="signup-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Arjun Sharma"
                  className={`cyber-input pl-10 ${errors.name ? 'error' : ''}`}
                  autoComplete="name"
                />
              </div>
              {errors.name && (
                <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                  <AlertCircle size={12} /> {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="signup-email" className="block text-xs font-semibold text-cyber-muted uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                <input
                  id="signup-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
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
              <label htmlFor="signup-password" className="block text-xs font-semibold text-cyber-muted uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                <input
                  id="signup-password"
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange('password')}
                  placeholder="Min 8 chars, 1 uppercase, 1 number"
                  className={`cyber-input pl-10 pr-10 ${errors.password ? 'error' : ''}`}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cyber-muted hover:text-white transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {/* Strength bar */}
              {form.password && strength && (
                <div className="mt-2">
                  <div className="h-1 bg-cyber-border rounded-full overflow-hidden">
                    <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300`} />
                  </div>
                  <p className="text-xs text-cyber-muted mt-1">Strength: <span className="font-medium text-white">{strength.label}</span></p>
                </div>
              )}
              {errors.password && (
                <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                  <AlertCircle size={12} /> {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="signup-cpw" className="block text-xs font-semibold text-cyber-muted uppercase tracking-wider mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
                <input
                  id="signup-cpw"
                  type={showCpw ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  placeholder="Repeat password"
                  className={`cyber-input pl-10 pr-10 ${errors.confirmPassword ? 'error' : ''}`}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowCpw(!showCpw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cyber-muted hover:text-white transition-colors"
                >
                  {showCpw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                  <AlertCircle size={12} /> {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3 mt-2"
              style={{ background: 'linear-gradient(135deg,#00ff88,#00cc6a)', color: '#0a0e1a' }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#0a0e1a] border-t-transparent rounded-full animate-spin" />
                  Creating account…
                </>
              ) : (
                <><UserPlus size={16} /> Create Account</>
              )}
            </button>

            <div className="flex items-center gap-3 text-cyber-muted text-xs">
              <div className="flex-1 h-px bg-cyber-border" />
              <span>Already have an account?</span>
              <div className="flex-1 h-px bg-cyber-border" />
            </div>

            <Link to="/login">
              <button type="button" className="btn-secondary w-full py-2.5 text-sm">
                Sign In
              </button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
