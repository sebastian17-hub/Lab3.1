import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KPIGrid from './components/KPIGrid';
import PipelineChart from './components/PipelineChart';
import TrendChart from './components/TrendChart';
import RecentDealsTable from './components/RecentDealsTable';
import FilterBar from './components/FilterBar';
import ChatWidget from './components/ChatWidget';
import KanbanBoard from './components/KanbanBoard';
import { calculateKPIs, getPipelineData, getTrendData, getRecentDeals } from './utils/calculations';
import { stages, deals as initialDeals } from './data/mockData';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [deals, setDeals] = useState(initialDeals);

  const [filters, setFilters] = useState({
    owner_id: 'all',
    status: 'all',
    startDate: '',
    endDate: ''
  });

  const filteredDeals = useMemo(() => {
    return deals.filter(deal => {
      if (filters.owner_id !== 'all' && deal.owner_id !== filters.owner_id) return false;
      if (filters.status !== 'all' && deal.status !== filters.status) return false;
      
      const dealDate = new Date(deal.created_at);
      if (filters.startDate) {
        if (dealDate < new Date(filters.startDate)) return false;
      }
      // Add one day to end date to make it inclusive
      if (filters.endDate) {
        const endDate = new Date(filters.endDate);
        endDate.setDate(endDate.getDate() + 1);
        if (dealDate >= endDate) return false;
      }
      return true;
    });
  }, [deals, filters]);

  const kpis = useMemo(() => calculateKPIs(filteredDeals), [filteredDeals]);
  const pipelineData = useMemo(() => getPipelineData(stages, filteredDeals), [filteredDeals]);
  const trendData = useMemo(() => getTrendData(filteredDeals), [filteredDeals]);
  const recentDeals = useMemo(() => getRecentDeals(filteredDeals, 5), [filteredDeals]);

  // Build context data for the AI chatbot
  const dashboardData = useMemo(() => {
    const openDeals = deals.filter(d => d.status === 'open');
    const wonDeals = deals.filter(d => d.status === 'won');
    const lostDeals = deals.filter(d => d.status === 'lost');

    return {
      kpis: {
        totalRevenue: kpis.totalRevenue,
        activeDeals: kpis.activeDeals,
        winRate: kpis.winRate,
        avgDealSize: kpis.avgDealSize,
      },
      pipeline: pipelineData.map(s => ({ stage: s.name, totalAmount: s.amount })),
      dealsSummary: {
        total: deals.length,
        open: openDeals.length,
        won: wonDeals.length,
        lost: lostDeals.length,
      },
      activeDeals: openDeals.map(d => ({
        id: d.id,
        title: d.title,
        amount: d.amount,
        stage: stages.find(s => s.id === d.stage_id)?.name || d.stage_id,
        expectedClose: d.expected_close_date || null,
      })),
      recentWonDeals: wonDeals.slice(0, 5).map(d => ({
        title: d.title,
        amount: d.amount,
        closedAt: d.closed_at,
      })),
    };
  }, [deals, kpis, pipelineData]);

  function handleUpdateDeal(updatedDeal) {
    setDeals(prev => prev.map(d => d.id === updatedDeal.id ? updatedDeal : d));
  }

  return (
    <div className="app-container">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />
      <div className="main-content">
        <Header />
        
        <div className="dashboard-content">
          {currentView === 'dashboard' && (
            <>
              <div className="mb-4">
                <h1 className="text-3xl font-semibold mb-2">Dashboard Overview</h1>
                <p className="text-muted text-sm">Welcome to your CRM dashboard. Here is what is happening today.</p>
              </div>
              
              <FilterBar filters={filters} setFilters={setFilters} />
              
              <KPIGrid kpis={kpis} />
              
              <div className="charts-grid">
                <PipelineChart data={pipelineData} />
                <TrendChart data={trendData} />
              </div>
              
              <RecentDealsTable deals={recentDeals} />
            </>
          )}

          {currentView === 'pipeline' && (
            <>
              <div className="mb-4">
                <h1 className="text-3xl font-semibold mb-2">Sales Pipeline</h1>
                <p className="text-muted text-sm">Arrastra y suelta los deals entre etapas para actualizar su progreso.</p>
              </div>

              <KPIGrid kpis={kpis} />

              <KanbanBoard deals={deals} onUpdateDeal={handleUpdateDeal} />
            </>
          )}
        </div>
      </div>
      <ChatWidget dashboardData={dashboardData} />
    </div>
  );
}

export default App;
