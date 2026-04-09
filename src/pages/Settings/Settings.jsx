import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { useTheme } from '../../context/ThemeContext';
import { ArrowLeft, Save, User, Mail, Phone, Moon, Sun, Monitor } from 'lucide-react';

export default function Settings() {
  const navigate = useNavigate();
  const { profile, updateProfile, resetProfile } = useUser();
  const { theme, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({ ...profile });

  const handleSave = () => {
    updateProfile(formData);
    navigate(-1);
  };

  const handleDataChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%', padding: '24px', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      <div className="flex-row gap-3 align-center">
        <button style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }} onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-h1">Profile & Settings</h1>
      </div>

      {/* Personal Information Section */}
      <div className="glass-panel flex-col gap-4" style={{ padding: '20px' }}>
        <h3 className="text-h2" style={{ fontSize: '18px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Personal Information</h3>
        
        <div className="flex-col gap-2">
          <label className="text-subtitle flex-row gap-2 align-center">
            <User size={16} /> Full Name
          </label>
          <input 
            className="input-base" 
            value={formData.name || ''} 
            onChange={e => handleDataChange('name', e.target.value)} 
            placeholder="Enter your name"
          />
        </div>

        <div className="flex-col gap-2">
          <label className="text-subtitle flex-row gap-2 align-center">
            <Mail size={16} /> Email Address
          </label>
          <input 
            className="input-base" 
            type="email"
            value={formData.email || ''} 
            onChange={e => handleDataChange('email', e.target.value)} 
            placeholder="Enter your email"
          />
        </div>

        <div className="flex-col gap-2">
          <label className="text-subtitle flex-row gap-2 align-center">
            <Phone size={16} /> Phone Number
          </label>
          <input 
            className="input-base" 
            value={formData.phone || ''} 
            onChange={e => handleDataChange('phone', e.target.value)} 
            placeholder="Enter your phone"
          />
        </div>
      </div>

      {/* Appearance Section */}
      <div className="glass-panel flex-col gap-4" style={{ padding: '20px' }}>
        <h3 className="text-h2" style={{ fontSize: '18px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Appearance</h3>
        
        <div className="flex-row justify-between align-center">
          <div className="flex-col">
            <span className="text-subtitle">Theme Selection</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Toggle between Light and Dark mode</span>
          </div>
          <button 
            onClick={toggleTheme}
            style={{ 
              padding: '10px 20px', 
              borderRadius: '20px', 
              background: 'var(--bg-card-hover)', 
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 600
            }}
          >
            {theme === 'light' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#3b82f6" />}
            {theme.charAt(0).toUpperCase() + theme.slice(1)} Mode
          </button>
        </div>
      </div>

      <div className="glass-panel flex-col gap-4" style={{ padding: '20px' }}>
        <h3 className="text-h2" style={{ fontSize: '18px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Finance Preferences</h3>
        
        <div className="flex-col gap-2">
          <label className="text-subtitle">Investment Horizon</label>
          <select className="input-base" value={formData.investmentHorizon} onChange={e => handleDataChange('investmentHorizon', e.target.value)}>
            <option>Short-term (Days-Weeks)</option>
            <option>Intermediate (Months)</option>
            <option>Long-term (Years)</option>
          </select>
        </div>

        <div className="flex-col gap-2">
          <label className="text-subtitle">Risk Comfort</label>
          <select className="input-base" value={formData.riskComfort} onChange={e => handleDataChange('riskComfort', e.target.value)}>
            <option>Low Risk (Preserve capital)</option>
            <option>Moderate (Balanced growth)</option>
            <option>High Risk (Aggressive growth)</option>
          </select>
        </div>
      </div>

      <div className="flex-col gap-3" style={{ marginTop: '16px', marginBottom: '32px' }}>
        <button className="btn-primary flex-row gap-2" onClick={handleSave}>
          <Save size={20} /> Save Changes
        </button>
        <button className="btn-secondary" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => { resetProfile(); navigate('/welcome'); }}>
          Reset Account Data
        </button>
      </div>
    </div>
  );
}
