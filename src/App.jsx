import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import Dashboard from "./pages/Dashboard";
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import HomePage       from './pages/HomePage';
import LoginPage      from './pages/LoginPage';
import SignupPage     from './pages/SignupPage';
import DashboardPage  from './pages/DashboardPage';
import LiveTrafficPage from './pages/LiveTrafficPage';
import LogsPage       from './pages/LogsPage';
import AlertsPage     from './pages/AlertsPage';
import AdminPage      from './pages/AdminPage';
import AboutPage      from './pages/AboutPage';

/**
 * App.jsx — Root component with React Router configuration.
 *
 * Route structure:
 *   /           → Home (public)
 *   /login      → Login (public)
 *   /signup     → Signup (public)
 *   /about      → About (public)
 *   /dashboard  → Dashboard (authenticated — add ProtectedRoute when backend is ready)
 *   /live-traffic → Live Traffic
 *   /logs       → Logs
 *   /alerts     → Alerts
 *   /admin      → Admin Panel
 *
 * TODO: Add ProtectedRoute wrapper to restrict access to authenticated users
 *       by checking JWT token from backend.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ── Public Routes ── */}
        <Route path="/"      element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* ── Protected Routes (auth guard to be added with backend) ── */}
        <Route path="/dashboard"    element={<DashboardPage />} />
        <Route path="/live-traffic" element={<LiveTrafficPage />} />
        <Route path="/logs"         element={<LogsPage />} />
        <Route path="/alerts"       element={<AlertsPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/staff" element={<StaffDashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ── Catch-all → Home ── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
