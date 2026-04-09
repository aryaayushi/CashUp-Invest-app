import React, { useState } from 'react';
import { ArrowLeft, Bell, AlertTriangle, TrendingDown, Clock, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AlertsList() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const alerts = [
    { id: 1, type: 'Event Approach', title: 'Earnings Imminent: AAPL', desc: 'Earnings call in 3 days. Elevated implied volatility.', riskInfo: 'High Risk', time: '10m ago', icon: <Clock size={20} color="var(--warning)" />, status: 'Unread' },
    { id: 2, type: 'Portfolio Breach', title: 'Concentration Warning', desc: 'Tech allocation broke above 60% due to NVDA surge.', riskInfo: 'Portfolio Risk', time: '1h ago', icon: <AlertTriangle size={20} color="var(--danger)" />, status: 'Read' },
    { id: 3, type: 'Stop-Loss Risk', title: 'TSLA Macro Support Tested', desc: 'Price dipped below $198. Near suggested Stop Loss.', riskInfo: 'Action Required', time: '2h ago', icon: <TrendingDown size={20} color="var(--danger)" />, status: 'Unread' }
  ];

  return (
    <div className="flex-col gap-4" style={{ height: '100%', overflowY: 'auto', padding: '24px' }}>
      
      {/* Header */}
      <div className="flex-row justify-between align-center" style={{ marginBottom: '8px' }}>
        <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0 }} onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <span className="text-small" style={{ color: 'var(--primary)', cursor: 'pointer' }}>Mark All Read</span>
      </div>

      <div>
        <h1 className="text-h1 flex-row gap-2 align-center">Inbox <Bell size={24} color="var(--text-secondary)"/></h1>
        <p className="text-subtitle" style={{ marginTop: '4px' }}>Review active triggers and events</p>
      </div>

      {/* Tabs */}
      <div className="flex-row gap-3" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
        {['All', 'Price', 'Portfolio', 'News'].map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)} 
            style={{ background: 'none', border: 'none', color: activeTab === tab ? 'white' : 'var(--text-secondary)', fontWeight: activeTab === tab ? 700 : 400, borderBottom: activeTab === tab ? '2px solid var(--primary)' : 'none', padding: '4px 8px', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Alerts */}
      <div className="flex-col gap-3" style={{ marginTop: '8px' }}>
        {alerts.map(alert => (
          <div key={alert.id} className="glass-panel flex-row gap-3 pointer" style={{ padding: '16px', background: alert.status === 'Unread' ? 'var(--bg-card-hover)' : 'var(--bg-card)', borderLeft: alert.status === 'Unread' ? '3px solid var(--primary)' : '3px solid var(--border-color)', cursor: 'pointer' }} onClick={() => navigate('/stock')}>
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              {alert.icon}
            </div>
            <div className="flex-col flex-1">
              <div className="flex-row justify-between align-start">
                <span className="text-subtitle" style={{ color: alert.status === 'Unread' ? 'white' : 'var(--text-secondary)' }}>{alert.title}</span>
                <span className="text-small">{alert.time}</span>
              </div>
              <p className="text-small" style={{ marginTop: '4px', lineHeight: '1.4' }}>{alert.desc}</p>
              
              <div className="flex-row justify-between align-center" style={{ marginTop: '12px' }}>
                <span className="text-small" style={{ background: 'var(--bg-primary)', padding: '2px 8px', borderRadius: '4px' }}>{alert.riskInfo}</span>
                <span className="text-small text-primary flex-row align-center gap-1">Review <ChevronRight size={14}/></span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
