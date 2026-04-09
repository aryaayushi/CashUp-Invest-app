import React from 'react';
import { Activity, Globe, DollarSign, Sparkles } from 'lucide-react';

export default function OverviewTab({ stock }) {
  const stats = [
    { label: 'Market Cap', value: stock?.marketCap || 'Large Cap' },
    { label: 'P/E Ratio', value: stock?.peRatio || '28.4' },
    { label: 'Dividend Yield', value: '1.20%' },
    { label: '52W High', value: `₹${stock?.high52Week || 0}` },
    { label: '52W Low', value: `₹${stock?.low52Week || 0}` },
    { label: 'Avg Vol (30D)', value: '14.2M' },
  ];

  return (
    <div className="animate-fade-in flex-col gap-4" style={{ paddingBottom: '24px' }}>
      
      {/* AI Auto Insights */}
      <div className="glass-panel" style={{ padding: '16px', background: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
        <h3 className="text-subtitle" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} /> AI Auto Insight
        </h3>
        <p className="text-small" style={{ marginTop: '8px', lineHeight: '1.4' }}>
          This stock is identified as <strong>{stock?.riskLevel || 'Medium Risk'}</strong> with <strong>{stock?.returnPotential || 'Moderate'}</strong> return potential. {stock?.aiScore >= 8 ? 'It is showing strong momentum metrics and is highly recommended.' : 'Current indicators show stable movement but suggest waiting for a better accumulation point.'}
        </p>
      </div>

      <div className="glass-panel text-center" style={{ padding: '20px 16px', background: 'var(--bg-card-hover)', marginTop: '8px' }}>
        <h3 className="text-subtitle" style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Activity size={18} /> Accumulation Phase
        </h3>
        <p className="text-small" style={{ marginTop: '8px' }}>Price has consolidated above major support for 14 days. Volume profile suggests institutional buying.</p>
      </div>

      <div className="flex-col gap-2">
        <h3 className="text-subtitle" style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={18} color="var(--primary)" /> Business Summary
        </h3>
        <p className="text-small" style={{ lineHeight: '1.6' }}>
          {stock?.name || 'Company Inc.'} operates as a major organization in the {stock?.sector || 'industry'} sector, providing various related services and products across multiple global markets.
        </p>
      </div>

      <div className="flex-col gap-2">
        <h3 className="text-subtitle" style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
          <DollarSign size={18} color="var(--primary)" /> Basic Stats
        </h3>
        <div className="flex-row flex-wrap gap-2">
          {stats.map(stat => (
            <div key={stat.label} className="glass-panel flex-col" style={{ flex: '1 1 calc(50% - 8px)', padding: '12px' }}>
              <span className="text-small mb-1">{stat.label}</span>
              <span className="text-subtitle" style={{ color: 'white' }}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
