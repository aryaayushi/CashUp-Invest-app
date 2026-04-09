import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, TrendingUp } from 'lucide-react';

export default function FnoPage() {
  const navigate = useNavigate();

  const contracts = [
    { symbol: 'NIFTY', date: '25 Apr', strike: '22400', type: 'CE', price: '124.50', change: '+14.2%', isPositive: true },
    { symbol: 'BANKNIFTY', date: '25 Apr', strike: '48000', type: 'PE', price: '210.00', change: '-5.4%', isPositive: false },
    { symbol: 'RELIANCE', date: '25 May', strike: '2900', type: 'CE', price: '45.20', change: '+2.1%', isPositive: true },
    { symbol: 'INFY', date: '25 May', strike: '1450', type: 'PE', price: '18.90', change: '-1.4%', isPositive: false },
  ];

  return (
    <div className="flex-col" style={{ height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="flex-row align-center shadow-sm" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-primary)', zIndex: 10 }}>
        <ChevronLeft size={24} color="var(--text-primary)" onClick={() => navigate(-1)} style={{ cursor: 'pointer', marginRight: '16px' }} />
        <h1 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Futures & Options</h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
          <h2 className="text-body" style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Most Active Contracts</h2>
        </div>

        <div className="flex-col gap-3">
          {contracts.map((c, i) => (
            <div key={i} className="glass-panel flex-col align-start hover-target" style={{ padding: '16px', border: '1px solid var(--border-color)', borderRadius: '12px', background: 'var(--bg-card)' }}>
              <div className="flex-row justify-between align-start" style={{ width: '100%', marginBottom: '12px' }}>
                <div className="flex-col">
                  <div className="flex-row gap-2 align-center">
                    <span className="text-body" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{c.symbol}</span>
                    <span className="text-small" style={{ background: c.isPositive ? 'var(--success)' : 'var(--danger)', color: 'white', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>{c.type}</span>
                  </div>
                  <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{c.date} • {c.strike}</span>
                </div>
                <div className="flex-col align-end">
                  <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>₹{c.price}</span>
                  <span className="text-small" style={{ color: c.isPositive ? 'var(--success)' : 'var(--danger)', fontWeight: 500 }}>{c.change}</span>
                </div>
              </div>

              <div className="flex-row gap-2" style={{ width: '100%' }}>
                <button className="btn" onClick={() => navigate('/stock', { state: { name: `${c.symbol} ${c.strike} ${c.type}`, symbol: c.symbol, currentPrice: parseFloat(c.price), initial: c.symbol[0], color: '#3b82f6' } })} style={{ flex: 1, padding: '12px', borderRadius: '8px', background: 'var(--success)', color: 'white', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>BUY</button>
                <button className="btn" onClick={() => navigate('/stock', { state: { name: `${c.symbol} ${c.strike} ${c.type}`, symbol: c.symbol, currentPrice: parseFloat(c.price), initial: c.symbol[0], color: '#3b82f6' } })} style={{ flex: 1, padding: '12px', borderRadius: '8px', background: 'var(--danger)', color: 'white', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>SELL</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
