import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAssistant } from '../../context/AssistantContext';

export default function PlanCard({ item }) {
  const navigate = useNavigate();
  const { closeAssistant } = useAssistant();

  const handleAction = () => {
    closeAssistant();
    navigate(item.route, { state: item.state });
  };

  return (
    <div className="flex-col gap-2" style={{ 
      background: 'var(--bg-primary)', 
      border: '1px solid var(--border-color)', 
      borderRadius: '12px', 
      padding: '16px',
      marginBottom: '12px',
      width: '100%'
    }}>
      <div className="flex-row justify-between">
        <span style={{ fontSize: '24px' }}>{item.icon}</span>
        <span style={{ 
          fontSize: '18px', 
          fontWeight: '700', 
          color: 'var(--text-primary)' 
        }}>
          ₹{item.amount.toLocaleString()}
        </span>
      </div>
      <div className="flex-col">
        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>{item.type}</span>
        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Monthly investment</span>
      </div>
      <button 
        onClick={handleAction}
        className="btn-primary" 
        style={{ 
          padding: '8px', 
          fontSize: '12px', 
          marginTop: '8px',
          boxShadow: 'none' 
        }}
      >
        Start Now <ChevronRight size={14} style={{ marginLeft: '4px' }} />
      </button>
    </div>
  );
}
