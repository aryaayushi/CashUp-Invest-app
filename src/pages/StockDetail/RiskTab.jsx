import React from 'react';
import { ShieldAlert, Info, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';

export default function RiskTab() {
  const risks = [
    { 
      category: 'Volatility', 
      status: 'Elevated', 
      severity: 'Medium', 
      trend: 'Worsening', 
      desc: 'Historical volatility is expanding heading into upcoming event windows.' 
    },
    { 
      category: 'Liquidity', 
      status: 'Excellent', 
      severity: 'Low', 
      trend: 'Stable', 
      desc: 'High daily volume ensures minimal slippage on all order sizes.' 
    },
    { 
      category: 'Event Risk', 
      status: 'High', 
      severity: 'High', 
      trend: 'Worsening', 
      desc: 'Earnings report scheduled in 3 days. Option pricing implies an expected move of +/- 4%.' 
    },
    { 
      category: 'Portfolio Fit', 
      status: 'Concentration Warning', 
      severity: 'High', 
      trend: 'Improving', 
      desc: 'Adding this position pushes Technology exposure above 60% of total capital.' 
    },
    { 
      category: 'Price Extension', 
      status: 'Neutral', 
      severity: 'Low', 
      trend: 'Stable', 
      desc: 'Price is within 2% of the 50-day moving average. No extreme deviations.' 
    }
  ];

  return (
    <div className="animate-fade-in flex-col gap-3" style={{ paddingBottom: '24px' }}>
      <div className="flex-row justify-between align-center" style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '8px', borderLeft: '4px solid var(--warning)' }}>
        <div className="flex-col gap-1">
          <span className="text-subtitle" style={{ color: 'white' }}>Overall Risk Score</span>
          <span className="text-small">6.5 / 10</span>
        </div>
        <ShieldAlert size={28} color="var(--warning)" />
      </div>

      <h3 className="text-subtitle" style={{ color: 'white', marginTop: '8px' }}>Risk Factors Breakdown</h3>
      
      {risks.map(risk => {
        const isHigh = risk.severity === 'High';
        const isLow = risk.severity === 'Low';
        return (
          <div key={risk.category} className="glass-panel flex-col gap-2" style={{ padding: '16px', borderLeft: `3px solid ${isHigh ? 'var(--danger)' : isLow ? 'var(--success)' : 'var(--warning)'}` }}>
            <div className="flex-row justify-between align-start">
              <span className="text-subtitle" style={{ color: 'white' }}>{risk.category}</span>
              <span className="text-small" style={{ background: 'var(--bg-primary)', padding: '4px 8px', borderRadius: '12px', fontWeight: 600, color: isHigh ? 'var(--danger)' : isLow ? 'var(--success)' : 'var(--warning)' }}>
                {risk.status}
              </span>
            </div>
            <p className="text-small line-height-1.5">{risk.desc}</p>
            <div className="flex-row justify-between align-center" style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--border-color)' }}>
              <span className="text-small flex-row gap-1 align-center">
                <Info size={14} /> Severity: {risk.severity}
              </span>
              <span className="text-small flex-row gap-1 align-center" style={{ color: risk.trend === 'Improving' ? 'var(--success)' : risk.trend === 'Worsening' ? 'var(--danger)' : 'var(--text-secondary)' }}>
                {risk.trend === 'Improving' ? <TrendingUp size={14}/> : risk.trend === 'Worsening' ? <TrendingDown size={14} /> : <span />}
                {risk.trend}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  );
}
