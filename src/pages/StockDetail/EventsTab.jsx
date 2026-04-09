import React from 'react';
import { Calendar, FileText, BarChart2, Globe, ArrowUpRight, Megaphone } from 'lucide-react';

export default function EventsTab() {
  const events = [
    { 
      type: 'Earnings', 
      date: 'Tomorrow, Post-Market', 
      title: 'Q1 2024 Earnings Results', 
      impact: 'High',
      icon: <Calendar size={20} color="var(--primary)" />
    },
    { 
      type: 'Sector Move', 
      date: 'Today, 10:30 AM', 
      title: 'Technology Sector Breaks Out', 
      impact: 'Medium',
      icon: <BarChart2 size={20} color="var(--success)" />
    },
    { 
      type: 'Filing', 
      date: 'Yesterday', 
      title: 'Form 10-K Annual Report Filed', 
      impact: 'Low',
      icon: <FileText size={20} color="var(--text-secondary)" />
    },
    { 
      type: 'Macro Policy', 
      date: 'Oct 24', 
      title: 'Fed Rate Unchanged, Soft Landing Narrative Support', 
      impact: 'Medium',
      icon: <Globe size={20} color="var(--warning)" />
    },
    {
      type: 'Company News',
      date: 'Oct 15',
      title: 'New Product Launch Event Confirmed',
      impact: 'High',
      icon: <Megaphone size={20} color="var(--accent)" />
    }
  ];

  return (
    <div className="animate-fade-in flex-col gap-4" style={{ paddingBottom: '24px' }}>
      <div className="glass-panel flex-row justify-between align-center" style={{ padding: '16px', background: 'var(--bg-card-hover)', borderColor: 'var(--primary)' }}>
        <div className="flex-col gap-1">
          <span className="text-small" style={{ color: 'var(--primary)' }}>Next Major Event</span>
          <span className="text-subtitle" style={{ color: 'white' }}>Q1 Earnings Call</span>
          <span className="text-small">Expected Volatility: +/- 4.2%</span>
        </div>
        <div className="flex-col align-center justify-center p-2" style={{ background: 'var(--bg-primary)', padding: '12px', borderRadius: '8px' }}>
          <span className="text-h2" style={{ color: 'white' }}>3</span>
          <span className="text-small">Days Left</span>
        </div>
      </div>

      <div className="flex-row justify-between align-center" style={{ marginTop: '8px' }}>
        <h3 className="text-subtitle" style={{ color: 'white' }}>Event Timeline</h3>
        <span className="text-small" style={{ cursor: 'pointer', color: 'var(--primary)' }}>Filter</span>
      </div>

      <div className="flex-col relative pl-4" style={{ borderLeft: '2px solid var(--border-color)', marginLeft: '12px' }}>
        {events.map((event, i) => (
          <div key={i} className="flex-col gap-1 relative" style={{ marginBottom: '24px' }}>
            {/* Timeline Dot */}
            <div style={{ position: 'absolute', left: '-29px', top: '2px', background: 'var(--bg-card)', padding: '4px', borderRadius: '50%', border: '2px solid var(--border-color)' }}>
              {event.icon}
            </div>

            <span className="text-small" style={{ color: 'var(--primary)' }}>{event.date}</span>
            <span className="text-subtitle" style={{ color: 'white' }}>{event.title}</span>
            <div className="flex-row gap-2 mt-1">
              <span className="text-small" style={{ background: 'var(--bg-primary)', padding: '2px 8px', borderRadius: '4px' }}>{event.type}</span>
              <span className="text-small" style={{ background: event.impact === 'High' ? 'var(--danger-glow)' : 'var(--bg-primary)', color: event.impact === 'High' ? 'var(--danger)' : 'var(--text-secondary)', padding: '2px 8px', borderRadius: '4px' }}>
                Impact: {event.impact}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
