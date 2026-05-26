import React from 'react';
import { users } from '../data/mockData';
import { Filter } from 'lucide-react';

export default function FilterBar({ filters, setFilters }) {
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="card flex items-center gap-4 mb-4" style={{ padding: '16px 24px' }}>
      <div className="flex items-center gap-2 font-medium text-sm text-muted mr-2">
        <Filter size={18} />
        Filters:
      </div>
      
      <div className="flex items-center gap-2">
        <label className="text-xs text-muted font-medium">Sales Rep:</label>
        <select 
          className="filter-select" 
          value={filters.owner_id}
          onChange={(e) => handleFilterChange('owner_id', e.target.value)}
        >
          <option value="all">All Reps</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>{u.full_name}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs text-muted font-medium">Status:</label>
        <select 
          className="filter-select"
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="won">Won</option>
          <option value="open">Open</option>
          <option value="lost">Lost</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs text-muted font-medium">From:</label>
        <input 
          type="date" 
          className="filter-input"
          value={filters.startDate}
          onChange={(e) => handleFilterChange('startDate', e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs text-muted font-medium">To:</label>
        <input 
          type="date" 
          className="filter-input"
          value={filters.endDate}
          onChange={(e) => handleFilterChange('endDate', e.target.value)}
        />
      </div>
    </div>
  );
}
