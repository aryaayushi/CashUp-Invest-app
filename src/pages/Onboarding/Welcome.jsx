import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { Compass, TrendingUp, Layers } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();
  const { updateProfile } = useUser();

  const handleSelect = (style) => {
    updateProfile({ experienceStyle: style });
    navigate('/risk-profile');
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%', padding: '24px', overflowY: 'auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '16px', marginTop: '24px' }}>
        <h1 className="text-h1" style={{ marginBottom: '8px' }}>TradeSense</h1>
        <p className="text-subtitle">Your intelligent market copilot.</p>
      </div>

      <h2 className="text-h2" style={{ fontSize: '18px', textAlign: 'center', marginBottom: '8px' }}>How do you want to use the app?</h2>

      <div className="flex-col gap-3">
        <div className="glass-panel flex-row gap-3" style={{ padding: '20px', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => handleSelect('beginner')}>
          <div style={{ background: 'var(--success-glow)', padding: '12px', borderRadius: '50%' }}>
            <Compass color="var(--success)" />
          </div>
          <div className="flex-col flex-1">
            <span className="text-subtitle" style={{ color: 'white' }}>Beginner / Guided</span>
            <span className="text-small" style={{ marginTop: '4px' }}>Learn as you go with risk warnings and AI analysis.</span>
          </div>
        </div>

        <div className="glass-panel flex-row gap-3" style={{ padding: '20px', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => handleSelect('trading')}>
          <div style={{ background: 'var(--primary-glow)', padding: '12px', borderRadius: '50%' }}>
            <TrendingUp color="var(--primary)" />
          </div>
          <div className="flex-col flex-1">
            <span className="text-subtitle" style={{ color: 'white' }}>Pro Trading</span>
            <span className="text-small" style={{ marginTop: '4px' }}>Fast execution, complex charting, low friction.</span>
          </div>
        </div>

        <div className="glass-panel flex-row gap-3" style={{ padding: '20px', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => handleSelect('mixed')}>
          <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '12px', borderRadius: '50%' }}>
            <Layers color="var(--accent)" />
          </div>
          <div className="flex-col flex-1">
            <span className="text-subtitle" style={{ color: 'white' }}>Mixed Experience</span>
            <span className="text-small" style={{ marginTop: '4px' }}>Balanced view with optional learning tools.</span>
          </div>
        </div>
      </div>
{/* 
      <div style={{ marginTop: 'auto', textAlign: 'center' }}>
        <button className="btn-secondary" style={{ border: 'none' }} onClick={() => navigate('/dashboard')}>
          Skip to Dashboard
        </button>
      </div> */}
    </div>
  );
}
