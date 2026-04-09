import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function RiskProfile() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useUser();
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    investmentHorizon: profile.investmentHorizon || 'Intermediate (Months)',
    experienceLevel: profile.experienceLevel || 'Beginner',
    marketStyle: profile.marketStyle || 'Swing trading',
    riskComfort: profile.riskComfort || 'Moderate',
    capitalRange: profile.capitalRange || '$10,000 - $50,000',
    preferredInstruments: profile.instruments || ['Stocks'],
    language: profile.language || 'English'
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      updateProfile(formData);
      navigate('/account-setup');
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate('/welcome');
    }
  };

  const toggleInstrument = (inst) => {
    const arr = formData.preferredInstruments;
    if (arr.includes(inst)) {
      setFormData({ ...formData, preferredInstruments: arr.filter(i => i !== inst) });
    } else {
      setFormData({ ...formData, preferredInstruments: [...arr, inst] });
    }
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%', padding: '24px', overflowY: 'auto' }}>
      
      <div className="flex-row justify-between align-center" style={{ marginBottom: '8px' }}>
        <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }} onClick={handlePrev}>
          <ArrowLeft size={24} />
        </button>
        <span className="text-small">Step {step} of 3</span>
      </div>

      <div style={{ marginBottom: '8px' }}>
        <h1 className="text-h1">Risk & Experience</h1>
        <p className="text-subtitle" style={{ marginTop: '8px' }}>Tell us your trading style so we can personalize your guidance.</p>
      </div>

      <div className="glass-panel flex-col gap-4" style={{ padding: '20px', flex: 1 }}>
        {step === 1 && (
          <div className="animate-fade-in flex-col gap-4">
            <div className="flex-col gap-2">
              <label className="text-subtitle">Investment Horizon</label>
              <select className="input-base" value={formData.investmentHorizon} onChange={e => setFormData({...formData, investmentHorizon: e.target.value})}>
                <option>Short-term (Days-Weeks)</option>
                <option>Intermediate (Months)</option>
                <option>Long-term (Years)</option>
              </select>
            </div>
            <div className="flex-col gap-2">
              <label className="text-subtitle">Experience Level</label>
              <select className="input-base" value={formData.experienceLevel} onChange={e => setFormData({...formData, experienceLevel: e.target.value})}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in flex-col gap-4">
            <div className="flex-col gap-2">
              <label className="text-subtitle">Preferred Market Style</label>
              <select className="input-base" value={formData.marketStyle} onChange={e => setFormData({...formData, marketStyle: e.target.value})}>
                <option>Day trading</option>
                <option>Swing trading</option>
                <option>Position trading</option>
              </select>
            </div>
            <div className="flex-col gap-2">
              <label className="text-subtitle">Comfort With Risk</label>
              <select className="input-base" value={formData.riskComfort} onChange={e => setFormData({...formData, riskComfort: e.target.value})}>
                <option>Low Risk (Preserve capital)</option>
                <option>Moderate (Balanced growth)</option>
                <option>High Risk (Aggressive growth)</option>
              </select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in flex-col gap-4">
            <div className="flex-col gap-2">
              <label className="text-subtitle">Capital Range</label>
              <select className="input-base" value={formData.capitalRange} onChange={e => setFormData({...formData, capitalRange: e.target.value})}>
                <option>&lt; $1,000</option>
                <option>$1,000 - $10,000</option>
                <option>$10,000 - $50,000</option>
                <option>$50,000+</option>
              </select>
            </div>

            <div className="flex-col gap-2">
              <label className="text-subtitle">Preferred Instruments</label>
              <div className="flex-row gap-2 flex-wrap">
                {['Stocks', 'ETFs', 'Mutual Funds', 'Derivatives'].map(inst => (
                  <button 
                    key={inst}
                    onClick={() => toggleInstrument(inst)}
                    style={{
                      background: formData.preferredInstruments.includes(inst) ? 'var(--primary)' : 'var(--bg-primary)',
                      border: formData.preferredInstruments.includes(inst) ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {inst}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-col gap-2 " style={{ marginTop: 'auto' }}>
              <label className="text-subtitle">Language Preference</label>
              <select className="input-base" value={formData.language} onChange={e => setFormData({...formData, language: e.target.value})}>
                <option>English</option>
                <option>Spanish</option>
                <option>Hindi</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: 'auto' }}>
        <button className="btn-primary flex-row gap-2" onClick={handleNext}>
          {step === 3 ? 'Save Profile' : 'Next'} <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
