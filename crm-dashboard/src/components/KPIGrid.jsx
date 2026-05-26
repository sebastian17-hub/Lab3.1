import React from 'react';
import { DollarSign, Briefcase, TrendingUp, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const KPICard = ({ title, value, trend, trendValue, trendText, icon: Icon, trendPositive }) => (
  <div className="card hover-lift">
    <div className="flex justify-between items-center mb-4">
      <p className="text-muted text-sm font-medium">{title}</p>
      <div className="flex items-center justify-center" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--accent-blue-light)', color: 'var(--accent-blue)' }}>
        <Icon size={18} />
      </div>
    </div>
    <div className="mb-2">
      <h3 className="text-3xl font-semibold">{value}</h3>
    </div>
    <div className="flex items-center gap-2 mt-auto">
      <span className={`badge ${trendPositive ? 'badge-green' : 'badge-red'}`}>
        {trendPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {trendValue}
      </span>
      <span className="text-xs text-muted font-medium">{trendText}</span>
    </div>
  </div>
);

export default function KPIGrid({ kpis }) {
  const { totalRevenue, activeDeals, winRate, avgDealSize } = kpis;

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="kpi-grid">
      <KPICard 
        title="Total Revenue" 
        value={formatCurrency(totalRevenue)} 
        trendPositive={true} 
        trendValue="8.5%" 
        trendText="From last month" 
        icon={DollarSign} 
      />
      <KPICard 
        title="Active Deals" 
        value={activeDeals} 
        trendPositive={true} 
        trendValue="12%" 
        trendText="New deals opened" 
        icon={Briefcase} 
      />
      <KPICard 
        title="Win Rate" 
        value={`${winRate}%`} 
        trendPositive={false} 
        trendValue="2.1%" 
        trendText="Vs last quarter" 
        icon={TrendingUp} 
      />
      <KPICard 
        title="Avg Deal Size" 
        value={formatCurrency(avgDealSize)} 
        trendPositive={true} 
        trendValue="4.2%" 
        trendText="Steady growth" 
        icon={PieChart} 
      />
    </div>
  );
}
