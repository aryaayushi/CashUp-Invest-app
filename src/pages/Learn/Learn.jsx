import React, { useState } from 'react';
import { BookOpen, PlayCircle, Award, Layout, Briefcase, ChevronRight, TrendingUp } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

const miniChartData = [
  { price: 100 }, { price: 105 }, { price: 102 }, { price: 110 }, { price: 115 }, { price: 112 }, { price: 120 }
];

export default function Learn() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Technical');

  const techModules = [
    { title: 'Chart Basics & Candles', desc: 'Read price action and volume', time: '5m', isLocked: false, progress: 100 },
    { title: 'Trend Reading', desc: 'Identifying market structure', time: '8m', isLocked: false, progress: 35 },
    { title: 'Support & Resistance', desc: 'Mapping key structural levels', time: '10m', isLocked: false, progress: 0 },
    { title: 'Risk-Reward & Sizing', desc: 'Preserving capital dynamically', time: '12m', isLocked: true, progress: 0 }
  ];

  const knowledgeModules = [
    { title: 'Market Regimes', desc: 'Navigating Bull vs Bear conditions', context: 'Used in TSLA position', icon: <Briefcase /> },
    { title: 'Earnings Interpretation', desc: 'Why good results gap down', context: 'Applied to AAPL setup', icon: <Layout /> }
  ];

  return (
    <div className="flex-col gap-4" style={{ height: '100%', overflowY: 'auto', paddingBottom: '90px' }}>
      
      {/* Header */}
      <div className="flex-row justify-between align-start" style={{ paddingBottom: '8px' }}>
        <div>
          <h1 className="text-h1">Academy</h1>
          <p className="text-subtitle">Master the markets.</p>
        </div>
        <BookOpen size={32} color="var(--primary)" />
      </div>

      {/* Hero Lesson */}
      <div className="glass-panel text-center" style={{ padding: '24px 16px', background: 'var(--bg-card-hover)', borderColor: 'var(--primary)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, zIndex: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={miniChartData}>
              <Area type="monotone" dataKey="price" stroke="var(--primary)" fill="var(--primary)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="text-small" style={{ color: 'var(--primary)' }}>Continue Learning</span>
          <h2 className="text-h2" style={{ color: 'white', marginTop: '4px' }}>Trend Reading: Micro-Quiz</h2>
          <p className="text-small" style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>Identify Higher-Highs and Higher-Lows on a real stock chart snippet to unlock the next chapter.</p>
          <button className="btn-primary flex-row gap-2" style={{ marginTop: '20px', display: 'inline-flex', padding: '12px 32px' }}>
            <PlayCircle size={20} /> Resume Interactive Lesson
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-row gap-3" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginTop: '8px' }}>
        {['Technical', 'Knowledge Base'].map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)} 
            style={{ background: 'none', border: 'none', color: activeTab === tab ? 'white' : 'var(--text-secondary)', fontWeight: activeTab === tab ? 700 : 400, borderBottom: activeTab === tab ? '2px solid var(--primary)' : 'none', padding: '4px 8px', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Module Lists */}
      <div className="flex-col gap-3" style={{ marginTop: '8px' }}>
        
        {activeTab === 'Technical' && techModules.map(mod => (
          <div key={mod.title} className="glass-panel flex-row gap-3 align-center" style={{ padding: '16px', opacity: mod.isLocked ? 0.6 : 1, cursor: mod.isLocked ? 'not-allowed' : 'pointer' }}>
            <div style={{ flexShrink: 0, paddingRight: '4px' }}><TrendingUp color={mod.progress === 100 ? "var(--success)" : "var(--primary)"} size={24} /></div>
            <div className="flex-col flex-1">
              <div className="flex-row justify-between align-start">
                <h3 className="text-subtitle" style={{ color: 'white' }}>{mod.title}</h3>
                <span className="text-small">{mod.time}</span>
              </div>
              <p className="text-small line-height-1.5" style={{ marginTop: '2px' }}>{mod.desc}</p>
              
              <div style={{ width: '100%', height: '6px', background: 'var(--bg-primary)', borderRadius: '3px', marginTop: '16px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.max(mod.progress, 5)}%`, height: '100%', background: mod.progress === 100 ? 'var(--success)' : 'var(--primary)', borderRadius: '3px', transition: 'width 0.3s' }} />
              </div>
            </div>
          </div>
        ))}

        {activeTab === 'Knowledge Base' && knowledgeModules.map(mod => (
          <div key={mod.title} className="glass-panel flex-row gap-3 align-start" style={{ padding: '16px', cursor: 'pointer', borderLeft: '3px solid var(--primary)' }}>
            <div style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }}>
              {mod.icon}
            </div>
            <div className="flex-col flex-1">
              <h3 className="text-subtitle" style={{ color: 'white' }}>{mod.title}</h3>
              <p className="text-small line-height-1.5" style={{ marginTop: '2px' }}>{mod.desc}</p>
              
              <div className="flex-row justify-between align-center" style={{ marginTop: '12px', background: 'var(--bg-primary)', padding: '8px 12px', borderRadius: '4px' }}>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{mod.context}</span>
                <span className="text-small text-primary flex-row gap-1 align-center">View <ChevronRight size={14}/></span>
              </div>
            </div>
          </div>
        ))}
        
      </div>
    </div>
  );
}
