import React, { useState, useMemo } from 'react';
import { FileText, Download } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import TrafficTable from '../components/TrafficTable';
import SearchFilter from '../components/SearchFilter';
import { trafficLogs } from '../data/trafficData';

/**
 * Logs Page — searchable, filterable table of stored traffic logs.
 * Filters: protocol, status, direction.
 * TODO: Replace dummy data with GET /api/logs when backend is ready.
 */
const FILTERS = [
  {
    key: 'protocol',
    label: 'Protocol',
    options: [
      { value: 'TCP',   label: 'TCP'   },
      { value: 'UDP',   label: 'UDP'   },
      { value: 'HTTP',  label: 'HTTP'  },
      { value: 'HTTPS', label: 'HTTPS' },
      { value: 'DNS',   label: 'DNS'   },
      { value: 'ICMP',  label: 'ICMP'  },
      { value: 'FTP',   label: 'FTP'   },
    ],
  },
  {
    key: 'status',
    label: 'Status',
    options: [
      { value: 'Normal',     label: 'Normal'     },
      { value: 'Suspicious', label: 'Suspicious' },
      { value: 'Blocked',    label: 'Blocked'    },
    ],
  },
  {
    key: 'direction',
    label: 'Direction',
    options: [
      { value: 'Incoming', label: 'Incoming' },
      { value: 'Outgoing', label: 'Outgoing' },
    ],
  },
];

const PAGE_SIZE = 20;

export default function LogsPage() {
  const [collapsed,    setCollapsed]    = useState(false);
  const [search,       setSearch]       = useState('');
  const [filterVals,   setFilterVals]   = useState({});
  const [page,         setPage]         = useState(1);

  const handleFilterChange = (key, val) => {
    setFilterVals(prev => ({ ...prev, [key]: val }));
    setPage(1);
  };

  const handleClear = () => {
    setSearch('');
    setFilterVals({});
    setPage(1);
  };

  // ── Filter + Search logic ──────────────────────────────
  const filtered = useMemo(() => {
    return trafficLogs.filter(log => {
      // Search: match IP, protocol, status
      if (search) {
        const q = search.toLowerCase();
        if (
          !log.srcIP.includes(q) &&
          !log.dstIP.includes(q) &&
          !log.protocol.toLowerCase().includes(q) &&
          !log.status.toLowerCase().includes(q)
        ) return false;
      }
      // Filters
      if (filterVals.protocol && filterVals.protocol !== 'all' && log.protocol !== filterVals.protocol) return false;
      if (filterVals.status   && filterVals.status   !== 'all' && log.status   !== filterVals.status)   return false;
      if (filterVals.direction && filterVals.direction !== 'all' && log.direction !== filterVals.direction) return false;
      return true;
    });
  }, [search, filterVals]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageData   = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-cyber-bg/90 backdrop-blur-md border-b border-cyber-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText size={20} className="text-cyber-blue" />
            <div>
              <h1 className="text-xl font-bold text-white">Traffic Logs</h1>
              <p className="text-xs text-cyber-muted">{filtered.length} of {trafficLogs.length} entries</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-sm text-cyber-muted hover:text-white border border-cyber-border hover:border-cyber-blue/40 px-3 py-2 rounded-lg transition-all">
            <Download size={14} /> Export
          </button>
        </header>

        <div className="p-6 space-y-5 page-enter">
          {/* Search & Filter bar */}
          <div className="cyber-card p-4">
            <SearchFilter
              searchValue={search}
              onSearchChange={v => { setSearch(v); setPage(1); }}
              filters={FILTERS}
              values={filterVals}
              onChange={handleFilterChange}
              onClear={handleClear}
              placeholder="Search IP, protocol, status..."
            />
          </div>

          {/* Logs table */}
          <div className="cyber-card p-5">
            <TrafficTable packets={pageData} />
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="px-3 py-1.5 rounded-lg text-sm border border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-blue/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ← Prev
              </button>
              {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
                const pg = i + 1;
                return (
                  <button
                    key={pg}
                    onClick={() => setPage(pg)}
                    className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                      page === pg
                        ? 'bg-cyber-blue/10 border-cyber-blue/40 text-cyber-blue'
                        : 'border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-blue/40'
                    }`}
                  >
                    {pg}
                  </button>
                );
              })}
              <button
                disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
                className="px-3 py-1.5 rounded-lg text-sm border border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-blue/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
