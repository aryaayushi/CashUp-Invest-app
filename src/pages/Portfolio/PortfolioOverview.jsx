import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Briefcase, ArrowUpRight, ArrowDownRight, Zap, List } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const sectorData = [
  { name: 'Technology', value: 65, color: 'var(--primary)' },
  { name: 'Financials', value: 20, color: 'var(--success)' },
  { name: 'Cash', value: 15, color: 'var(--text-secondary)' }
];

export default function PortfolioOverview() {
  const navigate = useNavigate();

  const positions = [
    { symbol: 'AAPL', shares: 50, avgCost: 165.00, current: 174.50, return: '+5.7%', isUp: true, pnl: '+$475.00', status: 'Near TP' },
    { symbol: 'TSLA', shares: 20, avgCost: 205.00, current: 198.20, return: '-3.3%', isUp: false, pnl: '-$136.00', status: 'At RM limit' },
    { symbol: 'NVDA', shares: 15, avgCost: 750.00, current: 782.10, return: '+4.2%', isUp: true, pnl: '+$481.50', status: 'Holding' },
  ];

  return (
    <div className="flex-col gap-4" style={{ height: '100%', overflowY: 'auto', paddingBottom: '90px' }}>
      
      {/* Top Banner */}
      <div className="flex-row justify-between align-center" style={{ paddingTop: '16px' }}>
        <div>
          <h1 className="text-h1">Portfolio</h1>
          <p className="text-subtitle">Live Overview</p>
        </div>
        <div style={{ background: 'var(--bg-card)', padding: '8px 12px', borderRadius: '16px' }} className="flex-row gap-2">
          <Zap size={16} fill="var(--success)" color="var(--success)" />
          <span className="text-small" style={{ color: 'white' }}>Synced</span>
        </div>
      </div>

      {/* Main Stats Card */}
      <div className="glass-panel text-center flex-col justify-center gap-1" style={{ padding: '32px 16px', background: 'var(--bg-card-hover)', borderColor: 'var(--primary)' }}>
        <span className="text-body" style={{ color: 'var(--text-secondary)' }}>Total Value</span>
        <h2 style={{ fontSize: '36px', fontWeight: 700, margin: '4px 0', color: 'white' }}>$54,320.50</h2>
        <div className="flex-row justify-center gap-2 align-center">
          <ArrowUpRight size={20} color="var(--success)" />
          <span className="text-subtitle" style={{ color: 'var(--success)' }}>+$820.50 (1.5%) Today</span>
        </div>
      </div>

      {/* Analytics row */}
      <div className="flex-row gap-2">
        <div className="glass-panel flex-col flex-1 gap-1" style={{ padding: '16px', borderTop: '2px solid var(--warning)' }}>
          <span className="text-small">Avg Risk Score</span>
          <span className="text-h2" style={{ color: 'var(--warning)' }}>6.8 <span className="text-small" style={{ color: 'var(--text-secondary)' }}>/ 10</span></span>
        </div>
        <div className="glass-panel flex-col flex-1 gap-1" style={{ padding: '16px', borderTop: '2px solid var(--primary)' }}>
          <span className="text-small">Concentration</span>
          <span className="text-h2" style={{ color: 'white' }}>65% Tech</span>
        </div>
      </div>

      {/* Allocation Donut */}
      <div className="flex-col gap-2">
        <h2 className="text-h2" style={{ fontSize: '18px' }}>Sector Spread</h2>
        <div className="glass-panel flex-row align-center" style={{ height: '180px', padding: '16px' }}>
          <div style={{ flex: 1, height: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sectorData} innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value" stroke="none">
                  {sectorData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: 'none', borderRadius: '8px', color: 'white' }} itemStyle={{ color: 'white' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-col gap-2" style={{ flex: 1 }}>
            {sectorData.map(sector => (
              <div key={sector.name} className="flex-row justify-between align-center">
                <div className="flex-row gap-2 align-center">
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: sector.color }} />
                  <span className="text-small">{sector.name}</span>
                </div>
                <span className="text-subtitle" style={{ color: 'white' }}>{sector.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Open Positions List */}
      <div className="flex-col gap-3">
        <div className="flex-row justify-between align-end">
          <h2 className="text-h2" style={{ fontSize: '18px' }}>Open Positions</h2>
          <span className="text-small flex-row align-center gap-1" style={{ color: 'var(--primary)', cursor: 'pointer' }}><List size={14}/> View All</span>
        </div>

        {positions.map(pos => (
          <div key={pos.symbol} className="glass-panel flex-col gap-2" style={{ padding: '16px', cursor: 'pointer' }} onClick={() => navigate('/position')}>
            <div className="flex-row justify-between align-start">
              <div className="flex-col">
                <span className="text-h2" style={{ color: 'white' }}>{pos.symbol}</span>
                <span className="text-small">{pos.shares} Shares @ ${pos.avgCost.toFixed(2)}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="text-subtitle" style={{ color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                  {pos.isUp ? <ArrowUpRight size={16} color="var(--success)"/> : <ArrowDownRight size={16} color="var(--danger)"/>}
                  {pos.pnl}
                </span>
                <span className="text-small block" style={{ color: pos.isUp ? 'var(--success)' : 'var(--danger)', marginTop: '2px' }}>{pos.return}</span>
              </div>
            </div>
            
            <div className="flex-row gap-2 align-center mt-2" style={{ background: 'var(--bg-primary)', padding: '6px 12px', borderRadius: '8px' }}>
              <Zap size={14} color="var(--warning)" />
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Status: <strong style={{ color: 'white' }}>{pos.status}</strong></span>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
