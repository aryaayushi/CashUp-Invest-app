import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar } from 'lucide-react';

export default function EventsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Earnings');

  const getEvents = () => {
    if (activeTab === 'Earnings') return [
      { name: 'Reliance Industries', date: 'Today, 4:00 PM', detail: 'Q4 Results Expected', color: '#3b82f6' },
      { name: 'Infosys', date: 'Tomorrow', detail: 'Q4 Results & Guidance', color: '#8b5cf6' },
      { name: 'HDFC Bank', date: '28 Apr', detail: 'Q4 Results', color: '#ef4444' }
    ];
    if (activeTab === 'Dividends') return [
      { name: 'TCS', date: 'Ex-Date: 15 May', detail: '₹28 per share', color: '#00d09c' },
      { name: 'ITC Ltd', date: 'Ex-Date: 22 May', detail: '₹6.25 per share', color: '#f59e0b' }
    ];
    return [
      { name: 'Nestle India', date: 'Ex-Date: 05 Jan', detail: 'Split 1:10', color: '#ec4899' },
      { name: 'Bajaj Finance', date: 'Upcoming', detail: 'Bonus 1:1', color: '#3b82f6' }
    ];
  };

  return (
    <div className="flex-col" style={{ height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      <div className="flex-row align-center shadow-sm" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-primary)', zIndex: 10 }}>
        <ChevronLeft size={24} color="var(--text-primary)" onClick={() => navigate(-1)} style={{ cursor: 'pointer', marginRight: '16px' }} />
        <h1 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Financial Events</h1>
      </div>

      <div style={{ padding: '16px 20px' }}>
        <div className="flex-row gap-2" style={{ overflowX: 'auto', paddingBottom: '16px', margin: '0 -20px 16px 0', paddingLeft: '20px', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none' }}>
          {['Earnings', 'Dividends', 'Corporate Actions'].map(tab => (
            <div 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              style={{ padding: '6px 16px', borderRadius: '20px', border: activeTab === tab ? '1px solid var(--text-primary)' : '1px solid var(--border-color)', background: activeTab === tab ? 'var(--text-primary)' : 'var(--bg-card)', color: activeTab === tab ? 'var(--bg-primary)' : 'var(--text-secondary)', fontSize: '14px', fontWeight: 600, whiteSpace: 'nowrap', cursor: 'pointer' }}
            >
              {tab}
            </div>
          ))}
        </div>

        <div className="flex-col gap-3">
          {getEvents().map((ev, i) => (
            <div key={i} className="flex-row align-center gap-4 hover-target" style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)', cursor: 'pointer' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(150,150,150,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar size={20} color={ev.color} />
              </div>
              <div className="flex-col" style={{ flex: 1 }}>
                <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{ev.name}</span>
                <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{ev.detail}</span>
              </div>
              <div className="flex-col align-end">
                <span className="text-small" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{ev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
