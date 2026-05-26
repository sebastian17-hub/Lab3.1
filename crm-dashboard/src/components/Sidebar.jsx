import React from 'react';
import { LayoutDashboard, Users, Calendar, CheckSquare, BarChart2, Bell, MessageSquare, Settings, Columns3 } from 'lucide-react';

export default function Sidebar({ currentView, onNavigate }) {
  return (
    <div className="sidebar">
      <div className="flex items-center gap-3 mb-4 px-4" style={{ marginBottom: '40px' }}>
        <div className="flex items-center justify-center" style={{ width: 32, height: 32, background: 'linear-gradient(135deg, var(--accent-blue) 0%, #6366F1 100%)', borderRadius: '8px' }}>
          <LayoutDashboard color="white" size={18} />
        </div>
        <h2 className="text-xl font-semibold" style={{ letterSpacing: '-0.02em' }}>HealthHub</h2>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-muted px-4 mb-2" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Main Menu</p>
        <nav>
          <a
            href="#"
            className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }}
          >
            <LayoutDashboard size={20} /> Dashboard
          </a>
          <a
            href="#"
            className={`nav-item ${currentView === 'pipeline' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); onNavigate('pipeline'); }}
          >
            <Columns3 size={20} /> Pipeline
          </a>
          <a href="#" className="nav-item"><Users size={20} /> Clients</a>
          <a href="#" className="nav-item"><Calendar size={20} /> Appointments</a>
          <a href="#" className="nav-item"><CheckSquare size={20} /> Tasks</a>
          <a href="#" className="nav-item"><BarChart2 size={20} /> Analytics</a>
        </nav>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-muted px-4 mb-2" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Other Menu</p>
        <nav>
          <a href="#" className="nav-item justify-between">
            <div className="flex items-center gap-3"><Bell size={20} /> Notification</div>
            <span className="badge badge-green" style={{ borderRadius: '12px', padding: '2px 6px' }}>3</span>
          </a>
          <a href="#" className="nav-item justify-between">
            <div className="flex items-center gap-3"><MessageSquare size={20} /> Message</div>
            <span className="badge badge-blue" style={{ borderRadius: '12px', padding: '2px 6px' }}>5</span>
          </a>
          <a href="#" className="nav-item"><Settings size={20} /> Settings</a>
        </nav>
      </div>

      <div className="mt-auto card hover-lift" style={{ padding: '20px', background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-body) 100%)', border: '1px solid var(--border-color)' }}>
        <p className="font-semibold text-sm">Need guidance?</p>
        <p className="text-xs text-muted mb-4 mt-1">Watch video tutorials to receive help.</p>
        <button className="btn-primary w-full">Watch video</button>
      </div>
    </div>
  );
}
