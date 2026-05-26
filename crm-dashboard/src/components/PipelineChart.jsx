import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="custom-tooltip-label">{label}</p>
        <p className="custom-tooltip-value">
          Revenue: <span style={{ fontWeight: 600, color: payload[0].payload.fill }}>€{payload[0].value.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function PipelineChart({ data }) {
  const [activeIndex, setActiveIndex] = useState(-1);

  const getBarColor = (name) => {
    switch(name) {
      case 'Closed Won': return '#10B981'; // Green
      case 'Closed Lost': return '#EF4444'; // Red
      case 'Negotiation': return '#F97316'; // Orange/Coral
      default: return '#3B82F6'; // Blue
    }
  };

  const chartData = data.map(item => ({
    ...item,
    fill: getBarColor(item.name)
  }));

  return (
    <div className="card hover-lift h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-lg text-main">Revenue by Pipeline Stage</h3>
      </div>
      <div className="w-full" style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData} 
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }} 
            barSize={32}
            onMouseMove={(state) => {
              if (state.isTooltipActive) setActiveIndex(state.activeTooltipIndex);
              else setActiveIndex(-1);
            }}
            onMouseLeave={() => setActiveIndex(-1)}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280', fontWeight: 500 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280', fontWeight: 500 }} tickFormatter={(val) => `€${val/1000}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
            <Bar dataKey="amount" radius={[6, 6, 6, 6]} background={{ fill: '#F3F4F6', radius: [6, 6, 6, 6] }} animationDuration={1000}>
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.fill} 
                  opacity={activeIndex === -1 || activeIndex === index ? 1 : 0.4}
                  style={{ transition: 'opacity 0.2s ease' }}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
