import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { Mail, Smartphone, Link2, Ghost, ArrowLeft } from 'lucide-react';

export default function AccountSetup() {
  const navigate = useNavigate();
  const { updateProfile } = useUser();

  const handleSelect = (type) => {
    updateProfile({ accountType: type });
    navigate('/watchlist-setup');
  };

  return (
    <div className="flex-col gap-6" style={{ height: '100%', padding: '24px 20px', background: 'var(--bg-primary)', overflowY: 'auto' }}>
      
      <div className="flex-row align-center" style={{ marginTop: '8px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', padding: '8px', marginLeft: '-8px', color: 'var(--text-primary)', cursor: 'pointer' }}>
          <ArrowLeft size={24} />
        </button>
      </div>

      <div>
        <h1 className="text-h1" style={{ fontSize: '28px', marginBottom: '8px' }}>Account Setup</h1>
        <p className="text-subtitle" style={{ fontSize: '15px', lineHeight: '1.5' }}>Choose how you want to connect to the market. Real trading requires a linked broker.</p>
      </div>

      <div className="flex-col gap-4" style={{ marginTop: '8px' }}>
        
        <label className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Live Trading Options</label>
        
        <button 
          className="btn-secondary flex-row gap-4 justify-start align-center" 
          style={{ padding: '18px 20px', borderRadius: '14px', border: '1px solid var(--border-color)', background: 'var(--bg-card)' }} 
          onClick={() => handleSelect('phone')}
        >
          <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '10px', borderRadius: '10px' }}>
            <Smartphone size={22} color="var(--primary)" />
          </div>
          <div className="flex-col align-start">
            <span style={{ fontWeight: 600, color: 'white', fontSize: '16px' }}>Mobile Number</span>
            <span className="text-small" style={{ fontSize: '12px' }}>Login via OTP</span>
          </div>
        </button>

        <button 
          className="btn-secondary flex-row gap-4 justify-start align-center" 
          style={{ padding: '18px 20px', borderRadius: '14px', border: '1px solid var(--border-color)', background: 'var(--bg-card)' }} 
          onClick={() => handleSelect('email')}
        >
          <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '10px', borderRadius: '10px' }}>
            <Mail size={22} color="var(--primary)" />
          </div>
          <div className="flex-col align-start">
            <span style={{ fontWeight: 600, color: 'white', fontSize: '16px' }}>Email Address</span>
            <span className="text-small" style={{ fontSize: '12px' }}>Registration via email</span>
          </div>
        </button>

        <button 
          className="btn-primary flex-row gap-3 justify-center align-center" 
          style={{ padding: '18px', borderRadius: '14px', marginTop: '4px' }} 
          onClick={() => handleSelect('broker')}
        >
          <Link2 size={22} />
          <span style={{ fontSize: '16px', fontWeight: 700 }}>Connect Broker Account</span>
        </button>

        <div style={{ margin: '20px 0', borderTop: '1px solid var(--border-color)' }} />
        
        <label className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Exploration</label>
        
        <button 
          className="glass-panel flex-row gap-4 justify-start align-center" 
          style={{ padding: '18px 20px', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border-color)', cursor: 'pointer', borderRadius: '14px' }} 
          onClick={() => handleSelect('demo')}
        >
          <div style={{ background: 'rgba(148, 163, 184, 0.1)', padding: '10px', borderRadius: '10px' }}>
            <Ghost size={22} color="var(--text-secondary)" />
          </div>
          <div className="flex-col align-start">
            <span style={{ fontWeight: 600, color: 'white' }}>Enter Demo Mode</span>
            <span className="text-small" style={{ fontWeight: 400, opacity: 0.8 }}>No real money, paper trading only</span>
          </div>
        </button>
      </div>
    </div>
  );
}
