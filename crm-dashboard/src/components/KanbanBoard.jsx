import React, { useState, useRef } from 'react';
import { GripVertical, Building2, User, Calendar, DollarSign, ArrowRight, Clock, TrendingUp } from 'lucide-react';
import { customers, users } from '../data/mockData';

const STAGE_CONFIG = {
  s1: { label: 'Prospect', color: '#8B5CF6', gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)', probability: '10%' },
  s2: { label: 'Lead', color: '#3B82F6', gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)', probability: '30%' },
  s3: { label: 'Negotiation', color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)', probability: '60%' },
  s4: { label: 'Closed Won', color: '#10B981', gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)', probability: '100%' },
  s5: { label: 'Closed Lost', color: '#EF4444', gradient: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)', probability: '0%' },
};

const STAGE_ORDER = ['s1', 's2', 's3', 's4', 's5'];

function formatCurrency(val) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
}

function getCustomerName(customerId) {
  const c = customers.find(c => c.id === customerId);
  return c ? c.company_name : 'Unknown';
}

function getOwnerName(ownerId) {
  const u = users.find(u => u.id === ownerId);
  return u ? u.full_name : 'Unknown';
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
}

function DealCard({ deal, onDragStart, onDragEnd }) {
  const config = STAGE_CONFIG[deal.stage_id];

  return (
    <div
      className="kanban-card"
      draggable
      onDragStart={(e) => onDragStart(e, deal)}
      onDragEnd={onDragEnd}
      id={`kanban-card-${deal.id}`}
    >
      <div className="kanban-card__header">
        <div className="kanban-card__grip">
          <GripVertical size={14} />
        </div>
        <h4 className="kanban-card__title">{deal.title}</h4>
      </div>

      <div className="kanban-card__amount">
        <DollarSign size={14} />
        <span>{formatCurrency(deal.amount)}</span>
      </div>

      <div className="kanban-card__details">
        <div className="kanban-card__detail">
          <Building2 size={12} />
          <span>{getCustomerName(deal.customer_id)}</span>
        </div>
        <div className="kanban-card__detail">
          <User size={12} />
          <span>{getOwnerName(deal.owner_id)}</span>
        </div>
        <div className="kanban-card__detail">
          <Calendar size={12} />
          <span>{deal.expected_close_date ? formatDate(deal.expected_close_date) : formatDate(deal.closed_at)}</span>
        </div>
      </div>

      <div className="kanban-card__footer">
        <span
          className="kanban-card__status-dot"
          style={{ backgroundColor: config.color }}
        ></span>
        <span className="kanban-card__probability">{config.probability} prob.</span>
      </div>
    </div>
  );
}

function KanbanColumn({ stageId, deals, onDragStart, onDragEnd, onDragOver, onDrop, isOver }) {
  const config = STAGE_CONFIG[stageId];
  const totalAmount = deals.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div
      className={`kanban-column ${isOver ? 'kanban-column--over' : ''}`}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, stageId)}
      id={`kanban-column-${stageId}`}
    >
      {/* Column Header */}
      <div className="kanban-column__header">
        <div className="kanban-column__header-top">
          <div className="kanban-column__indicator" style={{ background: config.gradient }}></div>
          <h3 className="kanban-column__title">{config.label}</h3>
          <span className="kanban-column__count">{deals.length}</span>
        </div>
        <div className="kanban-column__total">
          <TrendingUp size={12} />
          <span>{formatCurrency(totalAmount)}</span>
        </div>
      </div>

      {/* Cards */}
      <div className="kanban-column__cards">
        {deals.length === 0 ? (
          <div className="kanban-column__empty">
            <ArrowRight size={20} />
            <p>Arrastra aquí</p>
          </div>
        ) : (
          deals.map(deal => (
            <DealCard
              key={deal.id}
              deal={deal}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default function KanbanBoard({ deals, onUpdateDeal }) {
  const [draggedDeal, setDraggedDeal] = useState(null);
  const [overColumn, setOverColumn] = useState(null);

  function handleDragStart(e, deal) {
    setDraggedDeal(deal);
    e.dataTransfer.effectAllowed = 'move';
    // Make the dragged element semi-transparent
    requestAnimationFrame(() => {
      e.target.classList.add('kanban-card--dragging');
    });
  }

  function handleDragEnd(e) {
    e.target.classList.remove('kanban-card--dragging');
    setDraggedDeal(null);
    setOverColumn(null);
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    // Find the column id from the closest kanban-column
    const col = e.currentTarget;
    const colId = col.id.replace('kanban-column-', '');
    if (colId !== overColumn) setOverColumn(colId);
  }

  function handleDrop(e, targetStageId) {
    e.preventDefault();
    setOverColumn(null);

    if (!draggedDeal || draggedDeal.stage_id === targetStageId) return;

    // Determine new status based on target stage
    let newStatus = draggedDeal.status;
    if (targetStageId === 's4') {
      newStatus = 'won';
    } else if (targetStageId === 's5') {
      newStatus = 'lost';
    } else {
      newStatus = 'open';
    }

    const updatedDeal = {
      ...draggedDeal,
      stage_id: targetStageId,
      status: newStatus,
      ...(targetStageId === 's4' && { closed_at: new Date().toISOString() }),
      ...(targetStageId === 's5' && { closed_at: new Date().toISOString(), loss_reason: 'moved_manually' }),
    };

    onUpdateDeal(updatedDeal);
    setDraggedDeal(null);
  }

  // Group deals by stage
  const dealsByStage = {};
  STAGE_ORDER.forEach(s => { dealsByStage[s] = []; });
  deals.forEach(deal => {
    if (dealsByStage[deal.stage_id]) {
      dealsByStage[deal.stage_id].push(deal);
    }
  });

  // Pipeline summary
  const pipelineTotal = deals.reduce((sum, d) => sum + d.amount, 0);
  const openTotal = deals.filter(d => d.status === 'open').reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="kanban-wrapper">
      {/* Pipeline Summary Bar */}
      <div className="kanban-summary">
        <div className="kanban-summary__item">
          <span className="kanban-summary__label">Total en Pipeline</span>
          <span className="kanban-summary__value">{formatCurrency(pipelineTotal)}</span>
        </div>
        <div className="kanban-summary__divider"></div>
        <div className="kanban-summary__item">
          <span className="kanban-summary__label">Deals Abiertos</span>
          <span className="kanban-summary__value">{formatCurrency(openTotal)}</span>
        </div>
        <div className="kanban-summary__divider"></div>
        <div className="kanban-summary__item">
          <span className="kanban-summary__label">Total Deals</span>
          <span className="kanban-summary__value">{deals.length}</span>
        </div>
      </div>

      {/* Kanban Columns */}
      <div className="kanban-board" id="kanban-board">
        {STAGE_ORDER.map(stageId => (
          <KanbanColumn
            key={stageId}
            stageId={stageId}
            deals={dealsByStage[stageId]}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            isOver={overColumn === stageId}
          />
        ))}
      </div>
    </div>
  );
}
