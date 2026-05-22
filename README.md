# Real-Time Network Traffic Analyzer — Frontend

> 🛡️ A professional cybersecurity dashboard built with React.js + Tailwind CSS for monitoring live network traffic, detecting anomalies, and managing security alerts.

---

## 🚀 Quick Start

### 1. Navigate to this folder
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx          → Top navigation bar (public pages)
│   ├── Sidebar.jsx         → Collapsible sidebar (dashboard pages)
│   ├── DashboardCard.jsx   → Summary stat cards
│   ├── TrafficTable.jsx    → Packet data table
│   ├── TrafficChart.jsx    → Line chart (packets over time)
│   ├── ProtocolChart.jsx   → Donut chart (protocol distribution)
│   ├── AlertCard.jsx       → Alert severity card
│   ├── SearchFilter.jsx    → Search + filter bar
│   └── AdminStatsCard.jsx  → Admin resource usage card
├── pages/
│   ├── HomePage.jsx        → Landing page with hero + features
│   ├── LoginPage.jsx       → Email/password login with validation
│   ├── SignupPage.jsx      → Registration with password strength
│   ├── DashboardPage.jsx   → Main analytics dashboard (live data)
│   ├── LiveTrafficPage.jsx → Real-time packet stream
│   ├── LogsPage.jsx        → Filterable historical logs
│   ├── AlertsPage.jsx      → Security alerts with severity filters
│   ├── AdminPage.jsx       → Admin panel (users, system, alerts)
│   └── AboutPage.jsx       → Project info and tech stack
├── data/
│   ├── trafficData.js      → Dummy packet generator & log data
│   └── alertsData.js       → Dummy alerts, users, system stats
├── App.jsx                 → React Router configuration
├── main.jsx                → React DOM entry point
└── index.css               → Global CSS + cybersecurity theme
```

---

## 🖥️ Pages

| Route           | Page           | Description                              |
|-----------------|----------------|------------------------------------------|
| `/`             | Home           | Landing page with CTA                    |
| `/login`        | Login          | Email + password authentication form     |
| `/signup`       | Signup         | Registration with password strength bar  |
| `/dashboard`    | Dashboard      | Live stats, charts, traffic table        |
| `/live-traffic` | Live Traffic   | Real-time packet stream (pause/resume)   |
| `/logs`         | Logs           | Searchable traffic log history           |
| `/alerts`       | Alerts         | Security alerts by severity              |
| `/admin`        | Admin Panel    | User management, system status           |
| `/about`        | About          | Project info, tech stack, team           |

---

## 🎨 Design Theme

- **Dark cybersecurity UI** with neon blue (`#00d4ff`) and green (`#00ff88`) accents
- **JetBrains Mono** for IP addresses, packet data (monospace feel)
- **Inter** for general UI text
- Cyber grid background, glassmorphism cards, glowing badges
- Fully **responsive** — works on desktop, tablet, and mobile

---

## ⚙️ Tech Stack

| Technology    | Purpose                      |
|---------------|------------------------------|
| React 18      | UI framework                 |
| Vite 5        | Build tool & dev server      |
| Tailwind CSS 3| Utility-first styling        |
| React Router 6| Client-side routing          |
| Recharts      | Line + donut charts          |
| Lucide React  | Icons                        |

---

## 🔌 Backend Integration (Coming Soon)

The frontend is **ready for Node.js backend integration**. To connect:

1. Replace dummy data imports in each page with `fetch` / `axios` calls
2. API endpoints to implement:
   - `POST /api/auth/login`
   - `POST /api/auth/register`
   - `GET  /api/traffic/live`
   - `GET  /api/traffic/logs`
   - `GET  /api/alerts`
   - `GET  /api/admin/stats`
   - `GET  /api/admin/users`
3. Add a `ProtectedRoute` component in `App.jsx` that checks JWT tokens

---

## 🏫 Academic Context

**BTech Computer Science & Engineering**  
Domain: Network Security & Web Development  
Year: 2026  

---

## 📦 Build for Production

```bash
npm run build
```

Output is placed in the `dist/` folder.
