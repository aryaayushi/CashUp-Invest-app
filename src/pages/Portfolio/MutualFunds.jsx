import React, { useState } from 'react';
import { Search, QrCode, User, ChevronRight, Activity, Calendar, ShieldCheck, AlignLeft, BarChart2, Briefcase, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FundAIAssistant from '../../components/Assistant/FundAIAssistant';
import { useAssistant } from '../../context/AssistantContext';

export default function MutualFunds() {
  const [activeTab, setActiveTab] = useState('Explore');
  const navigate = useNavigate();
  const { openAssistant } = useAssistant();

  const collections = [
    { title: 'High return', icon: <Activity color="#00d09c" /> },
    { title: 'SIP with ₹500', icon: <Calendar color="#00d09c" /> },
    { title: 'Tax Saving', icon: <ShieldCheck color="#00d09c" /> },
    { title: 'Large Cap', icon: <Briefcase color="#00d09c" /> },
    { title: 'Mid Cap', icon: <BarChart2 color="#00d09c" /> },
    { title: 'Small Cap', icon: <AlignLeft color="#00d09c" /> }
  ];

  const popularFunds = [
    { name: 'Motilal Oswal Midcap Fund', type: 'Equity Mid Cap', stars: 5, cagr: '36.11%', category: '3Y', color: '#f59e0b' },
    { name: 'Quant Small Cap Fund', type: 'Equity Small Cap', stars: 4, cagr: '42.50%', category: '3Y', color: '#3b82f6' }
  ];

  const investments = [
    { name: 'Motilal Oswal Midcap Fund Direct Growth', type: 'SIP', current: 52129, invested: 46998 },
    { name: 'ICICI Prudential Commodities Fund Direct Growth', type: 'SIP', current: 52129, invested: 46998 },
    { name: 'Quant Small Cap Fund Direct Plan Growth', type: 'SIP', current: 52129, invested: 46998 }
  ];

  return (
    <div className="flex-col" style={{ paddingBottom: '90px', height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      
      {/* Header Container */}
      <div className="flex-row justify-between align-center" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-primary)', zIndex: 10 }}>
        <div className="flex-row align-center gap-2">
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #00d09c, #00b0ff)' }} />
          <h1 className="text-h2" style={{ fontSize: '20px', letterSpacing: '-0.5px' }}>Mutual Funds</h1>
        </div>
        <div className="flex-row align-center gap-4">
          <Search size={22} color="var(--text-primary)" onClick={() => navigate('/search')} style={{ cursor: 'pointer' }} />
          <QrCode size={22} color="var(--text-primary)" />
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <User size={20} color="var(--text-secondary)" />
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        
        {/* Navigation Tabs */}
        <div className="flex-row gap-2" style={{ overflowX: 'auto', paddingBottom: '16px', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none', scrollbarWidth: 'none', margin: '4px -20px 16px 0', paddingLeft: '20px' }}>
          {['Explore', 'Dashboard', 'SIPs', 'Watchlist'].map(tab => (
            <div 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              style={{ 
                padding: '6px 16px', 
                borderRadius: '20px', 
                border: activeTab === tab ? '1px solid var(--text-primary)' : '1px solid var(--border-color)', 
                background: activeTab === tab ? 'var(--text-primary)' : 'var(--bg-card)', 
                color: activeTab === tab ? 'var(--bg-primary)' : 'var(--text-secondary)', 
                fontSize: '14px', 
                fontWeight: 600, 
                whiteSpace: 'nowrap', 
                cursor: 'pointer' 
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        {activeTab === 'Explore' && (
          <div className="flex-col animate-fade-in">
            <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
              <div className="flex-row align-end gap-2">
                 <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>Popular Funds</h2>
                 <span className="text-small" style={{ color: 'var(--text-secondary)' }}>(150)</span>
              </div>
              <button 
                onClick={() => openAssistant({ type: 'ai-suggest' })} 
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-colors cursor-pointer"
                style={{ background: 'transparent' }} // Fallback
              >
                <Sparkles size={14} className="text-yellow-500" />
                <span className="text-sm font-semibold text-indigo-500">AI Suggest</span>
              </button>
            </div>

            <div className="flex-row gap-3" style={{ overflowX: 'auto', paddingBottom: '12px', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none', scrollbarWidth: 'none', margin: '0 -20px 24px 0', paddingLeft: '20px' }}>
              {popularFunds.map(fund => (
                <div key={fund.name} onClick={() => navigate('/fund-detail', { state: fund })} className="flex-col justify-between hover-target" style={{ minWidth: '240px', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', minHeight: '140px', cursor: 'pointer' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '4px', background: fund.color, marginBottom: '12px' }} />
                  <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px', lineHeight: '1.2' }}>{fund.name}</span>
                  <div className="flex-row justify-between align-end">
                    <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{fund.type} • {fund.stars}★</span>
                    <div className="flex-col" style={{ textAlign: 'right' }}>
                      <span className="text-body" style={{ color: '#00d09c', fontWeight: 600 }}>{fund.cagr}</span>
                      <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{fund.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Collections */}
            <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
              <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>Collections</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '32px' }}>
              {collections.map(col => (
                <div key={col.title} onClick={() => navigate('/fund-list', { state: { category: col.title } })} className="flex-col align-center gap-2 hover-target" style={{ cursor: 'pointer' }}>
                   <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(0, 208, 156, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     {col.icon}
                   </div>
                   <span className="text-small" style={{ color: 'var(--text-secondary)', textAlign: 'center', lineHeight: '1.2', fontWeight: 500 }}>{col.title}</span>
                </div>
              ))}
            </div>

            {/* Funds by Groww (Placeholder blocks) */}
            <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
              <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>Funds by TradeSense</h2>
              <span className="text-small" style={{ color: '#00d09c', fontWeight: 600 }}>View all</span>
            </div>
            
            <div className="flex-row gap-3">
              <div className="glass-panel" style={{ flex: 1, height: '100px', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'linear-gradient(135deg, #00d09c, #00b0ff)', marginBottom: '12px' }} />
                <span className="text-small" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Value Fund</span>
              </div>
              <div className="glass-panel" style={{ flex: 1, height: '100px', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'linear-gradient(135deg, #00d09c, #00b0ff)', marginBottom: '12px' }} />
                <span className="text-small" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Large Cap Fund</span>
              </div>
            </div>
            
          </div>
        )}

        {activeTab === 'Dashboard' && (
          <div className="flex-col animate-fade-in">
            <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Investments (4)</h2>
            
            <div className="glass-panel flex-col gap-3" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
              <div className="flex-row justify-between align-center" style={{ borderBottom: '1px dashed var(--border-color)', paddingBottom: '12px' }}>
                <div className="flex-col">
                  <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Current</span>
                  <span className="text-h2" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹2,14,720</span>
                </div>
                <div className="flex-col align-end">
                  <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Total Returns</span>
                  <span className="text-body" style={{ color: '#00d09c', fontWeight: 600 }}>+ ₹52,129 (32.06%)</span>
                </div>
              </div>
              <div className="flex-row justify-between align-center" style={{ borderBottom: '1px solid var(--bg-primary)', paddingBottom: '12px' }}>
                <div className="flex-col">
                  <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Invested</span>
                  <span className="text-subtitle" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹1,62,592</span>
                </div>
                <div className="flex-col align-end">
                  <span className="text-small" style={{ color: 'var(--text-secondary)' }}>1D Returns</span>
                  <span className="text-body" style={{ color: '#00d09c', fontWeight: 600 }}>+ ₹689.07(0.32%)</span>
                </div>
              </div>
              <div className="flex-row justify-between align-center" style={{ paddingTop: '4px' }}>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>XIRR <strong style={{ color: 'var(--text-primary)' }}>37.67%</strong></span>
                <span className="text-small" style={{ color: '#00d09c', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <BarChart2 size={12}/> Portfolio analysis
                </span>
              </div>
            </div>

            <div className="flex-row justify-between align-center" style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Sort ≡</span>
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>&lt; &gt; Current (Invested)</span>
            </div>

            <div className="flex-col gap-0">
              {investments.map((inv, idx) => (
                <div key={idx} className="flex-row justify-between align-start" style={{ padding: '16px 0', borderBottom: '1px solid rgba(150,150,150,0.1)' }}>
                  <div className="flex-col" style={{ paddingRight: '16px', flex: 1 }}>
                    <span className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600, lineHeight: '1.4' }}>{inv.name}</span>
                    <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{inv.type}</span>
                  </div>
                  <div className="flex-col align-end">
                    <span className="text-body" style={{ color: '#00d09c', fontWeight: 600 }}>₹{inv.current.toLocaleString()}</span>
                    <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>({inv.invested.toLocaleString()})</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {activeTab === 'SIPs' && (
          <div className="flex-col animate-fade-in">
             <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
                <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>Active SIPs (2)</h2>
                <span className="text-small" style={{ color: '#00d09c', fontWeight: 600 }}>Monthly: ₹7,500</span>
             </div>
             
             <div className="flex-col gap-3">
               {[
                 { name: 'Quant Small Cap Fund Direct Plan', amount: 5000, nextDate: '12th Apr', bank: 'HDFC Bank' },
                 { name: 'Motilal Oswal Midcap Fund Direct Growth', amount: 2500, nextDate: '15th Apr', bank: 'HDFC Bank' }
               ].map((sip, i) => (
                 <div key={i} className="glass-panel flex-col" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-card)' }}>
                   <div className="flex-row justify-between align-start" style={{ borderBottom: '1px dashed var(--border-color)', paddingBottom: '12px', marginBottom: '12px' }}>
                     <div className="flex-col" style={{ flex: 1, paddingRight: '12px' }}>
                       <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: '1.4' }}>{sip.name}</span>
                       <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>AutoPay via {sip.bank}</span>
                     </div>
                     <span className="text-body" style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>₹{sip.amount.toLocaleString()}</span>
                   </div>
                   <div className="flex-row justify-between align-center">
                     <div className="flex-row gap-2 align-center">
                       <Calendar size={14} color="var(--text-secondary)" />
                       <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Next: {sip.nextDate}</span>
                     </div>
                     <span className="text-small" style={{ color: '#00d09c', cursor: 'pointer', fontWeight: 600 }}>Edit SIP</span>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {activeTab === 'Watchlist' && (
          <div className="flex-col animate-fade-in">
             <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
                <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>Your Watchlist</h2>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>3 Funds</span>
             </div>

             <div className="flex-col gap-0">
               {[
                 { name: 'Parag Parikh Flexi Cap Fund', type: 'Equity Flexi Cap', cagr: '21.50%', category: '3Y', color: '#10b981' },
                 { name: 'Nippon India Small Cap Fund', type: 'Equity Small Cap', cagr: '38.20%', category: '3Y', color: '#ef4444' },
                 { name: 'SBI Contra Fund Direct Growth', type: 'Equity Contra', cagr: '28.45%', category: '3Y', color: '#3b82f6' }
               ].map((fund, idx) => (
                 <div key={idx} onClick={() => navigate('/fund-detail', { state: fund })} className="flex-row justify-between align-start hover-target" style={{ padding: '16px 0', borderBottom: '1px solid rgba(150,150,150,0.1)', cursor: 'pointer' }}>
                   <div className="flex-col" style={{ paddingRight: '16px', flex: 1 }}>
                     <span className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600, lineHeight: '1.4' }}>{fund.name}</span>
                     <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{fund.type}</span>
                   </div>
                   <div className="flex-col align-end">
                     <span className="text-body" style={{ color: '#00d09c', fontWeight: 600 }}>{fund.cagr}</span>
                     <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{fund.category} Returns</span>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
