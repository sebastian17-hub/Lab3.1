import React from 'react';
import { Search, Settings, RotateCw } from 'lucide-react';
import { users } from '../data/mockData';

export default function Header() {
  const currentUser = users[1]; // Marvin

  return (
    <header className="header">
      <div className="flex items-center w-full">
        <div style={{ position: 'relative', width: '350px' }}>
          <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            className="filter-input w-full"
            placeholder="Search keywords..." 
            style={{ paddingLeft: '40px', backgroundColor: '#F9FAFB' }}
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="icon-btn" aria-label="Settings">
          <Settings size={18} />
        </button>
        <button className="icon-btn" aria-label="Refresh">
          <RotateCw size={18} />
        </button>
        <div className="flex items-center gap-3 pl-4" style={{ paddingLeft: '20px', borderLeft: '1px solid var(--border-color)' }}>
          <img src={currentUser.avatar_url} alt="User Avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
          <div>
            <p className="font-semibold text-sm">{currentUser.full_name}</p>
            <p className="text-xs text-muted">Premium User</p>
          </div>
        </div>
      </div>
    </header>
  );
}
