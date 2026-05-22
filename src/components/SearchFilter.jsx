import React from 'react';
import { Search, Filter, X } from 'lucide-react';

/**
 * SearchFilter — reusable search + filter bar.
 * Props:
 *   searchValue, onSearchChange
 *   filters   - array of { key, label, options: [{value, label}] }
 *   values    - object { key: selectedValue }
 *   onChange  - fn(key, value)
 *   onClear   - fn()
 */
export default function SearchFilter({
  searchValue, onSearchChange,
  filters = [], values = {}, onChange, onClear,
  placeholder = 'Search...'
}) {
  const hasActiveFilter = searchValue || filters.some(f => values[f.key] && values[f.key] !== 'all');

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[200px]">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" />
        <input
          type="text"
          value={searchValue}
          onChange={e => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="cyber-input pl-9"
        />
      </div>

      {/* Filter Selects */}
      {filters.map(filter => (
        <div key={filter.key} className="relative">
          <select
            value={values[filter.key] || 'all'}
            onChange={e => onChange(filter.key, e.target.value)}
            className="cyber-input pr-8 min-w-[130px] appearance-none cursor-pointer"
            aria-label={filter.label}
          >
            <option value="all">{filter.label}: All</option>
            {filter.options.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <Filter size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-cyber-muted pointer-events-none" />
        </div>
      ))}

      {/* Clear Button */}
      {hasActiveFilter && (
        <button
          onClick={onClear}
          className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 border border-red-400/30 hover:border-red-400/60 px-3 py-2 rounded-lg transition-all"
        >
          <X size={14} />
          Clear
        </button>
      )}
    </div>
  );
}
