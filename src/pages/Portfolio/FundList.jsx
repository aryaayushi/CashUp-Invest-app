import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';
import FundAIAssistant from '../../components/Assistant/FundAIAssistant';

export default function FundList() {
  const location = useLocation();
  const navigate = useNavigate();
  const title = location.state?.category || 'All Mutual Funds';

  const funds = [
    { name: 'Quant Small Cap Fund Direct', type: 'Equity Small Cap', returns: '45.10%', risk: 'Very High Risk', rating: '5★', color: '#00d09c' },
    { name: 'Nippon India Small Cap Fund', type: 'Equity Small Cap', returns: '42.80%', risk: 'Very High Risk', rating: '4★', color: '#ef4444' },
    { name: 'Parag Parikh Flexi Cap Fund', type: 'Equity Flexi Cap', returns: '21.50%', risk: 'High Risk', rating: '5★', color: '#10b981' },
    { name: 'SBI Contra Fund Direct Growth', type: 'Equity Contra', returns: '28.45%', risk: 'High Risk', rating: '5★', color: '#3b82f6' },
    { name: 'Motilal Oswal Midcap Fund', type: 'Equity Mid Cap', returns: '34.20%', risk: 'High Risk', rating: '4★', color: '#f59e0b' },
    { name: 'ICICI Prudential Bluechip', type: 'Equity Large Cap', returns: '18.15%', risk: 'Moderate Risk', rating: '4★', color: '#ec4899' }
  ];

  return (
    <div className="flex-col" style={{ height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="flex-row justify-between align-center" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-primary)', zIndex: 10, borderBottom: '1px solid var(--border-color)' }}>
        <div className="flex-row align-center gap-3">
          <ChevronLeft size={24} color="var(--text-primary)" onClick={() => navigate(-1)} style={{ cursor: 'pointer' }} />
          <h1 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{title}</h1>
        </div>
        <Search size={22} color="var(--text-primary)" />
      </div>

      <div className="flex-col gap-0">
        {funds.map((fund, idx) => (
          <div 
            key={idx} 
            onClick={() => navigate('/fund-detail', { state: { ...fund, cagr: fund.returns } })} 
            className="flex-col hover-target" 
            style={{ padding: '16px 20px', borderBottom: '1px solid rgba(150,150,150,0.1)', cursor: 'pointer' }}
          >
            <div className="flex-row justify-between align-start" style={{ marginBottom: '8px' }}>
              <div className="flex-row gap-3">
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: fund.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                  {fund.name.charAt(0)}
                </div>
                <div className="flex-col" style={{ flex: 1, paddingRight: '12px' }}>
                  <span className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600, lineHeight: '1.4' }}>{fund.name}</span>
                </div>
              </div>
            </div>
            
            <div className="flex-row justify-between align-end">
              <div className="flex-row gap-2 align-center">
                <span className="text-small" style={{ background: 'var(--bg-card)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>{fund.rating}</span>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{fund.type}</span>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>• {fund.risk}</span>
              </div>
              <div className="flex-col align-end">
                <span className="text-body" style={{ color: '#00d09c', fontWeight: 600 }}>{fund.returns}</span>
                <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>3Y Returns</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
