export const calculateKPIs = (deals) => {
  const wonDeals = deals.filter(d => d.status === 'won');
  const openDeals = deals.filter(d => d.status === 'open');
  const lostDeals = deals.filter(d => d.status === 'lost');
  
  const totalRevenue = wonDeals.reduce((sum, deal) => sum + deal.amount, 0);
  
  const totalClosed = wonDeals.length + lostDeals.length;
  const winRate = totalClosed > 0 ? (wonDeals.length / totalClosed) * 100 : 0;
  
  const avgDealSize = wonDeals.length > 0 ? totalRevenue / wonDeals.length : 0;
  
  return {
    totalRevenue,
    activeDeals: openDeals.length,
    winRate: winRate.toFixed(1),
    avgDealSize
  };
};

export const getPipelineData = (stages, deals) => {
  return stages.map(stage => {
    const stageDeals = deals.filter(d => d.stage_id === stage.id);
    const amount = stageDeals.reduce((sum, d) => sum + d.amount, 0);
    return {
      name: stage.name,
      amount: amount
    };
  });
};

export const getTrendData = (deals) => {
  const monthlyData = {};
  deals.filter(d => d.status === 'won').forEach(deal => {
    const date = new Date(deal.closed_at);
    const month = date.toLocaleString('default', { month: 'short', year: '2-digit' });
    if (!monthlyData[month]) {
      monthlyData[month] = { month, revenue: 0, count: 0 };
    }
    monthlyData[month].revenue += deal.amount;
    monthlyData[month].count += 1;
  });
  
  return Object.values(monthlyData).sort((a, b) => {
    return a.month.localeCompare(b.month); 
  });
};

export const getRecentDeals = (deals, limit = 5) => {
  return [...deals]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, limit);
};
