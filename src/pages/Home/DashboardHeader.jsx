import React from 'react';
import { Search, QrCode, Sparkles, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAssistant } from '../../context/AssistantContext';
import { useUser } from '../../context/UserContext';

export default function DashboardHeader() {
  const navigate = useNavigate();
  const { openAssistant } = useAssistant();
  const { profile } = useUser();

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="flex-row justify-between align-center" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-card)', zIndex: 10, borderBottom: '1px solid var(--border-color)' }}>
      <div className="flex-row align-center gap-2">
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <span style={{ color: 'white', fontWeight: 700, fontSize: '12px' }}>{getInitials(profile.name)}</span>
        </div>
        <h1 className="text-h2" style={{ fontSize: '20px', letterSpacing: '-0.5px' }}>Stocks</h1>
        
        <button 
          onClick={() => openAssistant()}
          style={{ 
            marginLeft: '12px',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '20px',
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          className="hover-target"
        >
          <Sparkles size={14} color="var(--primary)" />
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>AI Assistant 💬</span>
        </button>
      </div>
      
      <div className="flex-row align-center gap-4">
        <Search size={22} color="var(--text-primary)" onClick={() => navigate('/search')} style={{ cursor: 'pointer' }} />
        <QrCode size={22} color="var(--text-primary)" />
        <div 
          style={{ 
            width: '32px', height: '32px', borderRadius: '50%', 
            background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            cursor: 'pointer' 
          }} 
          onClick={() => navigate('/settings')}
        >
          <User size={18} color="var(--text-primary)" />
        </div>
      </div>
    </div>
  );
}
