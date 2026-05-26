import React from 'react';
import { customers, users, stages } from '../data/mockData';
import { MoreHorizontal } from 'lucide-react';

export default function RecentDealsTable({ deals }) {
  const getCustomerName = (id) => customers.find(c => c.id === id)?.company_name || 'Unknown';
  const getOwner = (id) => users.find(u => u.id === id);
  const getStage = (id) => stages.find(s => s.id === id)?.name || 'Unknown';

  const getStatusColor = (status) => {
    switch(status) {
      case 'won': return 'var(--accent-green)';
      case 'open': return 'var(--accent-blue)';
      case 'lost': return 'var(--accent-coral)';
      default: return 'var(--text-muted)';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="card hover-lift mt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">Recent Deals</h3>
        <button className="btn-primary" style={{ backgroundColor: '#F3F4F6', color: 'var(--text-main)' }}>View All</button>
      </div>
      <div className="w-full" style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Deal Name</th>
              <th>Customer</th>
              <th>Owner</th>
              <th>Created Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {deals.map(deal => {
              const owner = getOwner(deal.owner_id);
              return (
                <tr key={deal.id}>
                  <td className="font-medium">{deal.title}</td>
                  <td className="text-muted">{getCustomerName(deal.customer_id)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      {owner && <img src={owner.avatar_url} alt="avatar" style={{ width: 24, height: 24, borderRadius: '50%' }} />}
                      <span className="text-sm">{owner?.full_name}</span>
                    </div>
                  </td>
                  <td className="text-muted">{formatDate(deal.created_at)}</td>
                  <td className="font-medium">€{deal.amount.toLocaleString()}</td>
                  <td>
                    <div className="flex items-center gap-2 text-sm" style={{ color: getStatusColor(deal.status), textTransform: 'capitalize' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: getStatusColor(deal.status) }}></div>
                      {deal.status}
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="icon-btn" style={{ width: '32px', height: '32px', marginLeft: 'auto' }} aria-label="More">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
