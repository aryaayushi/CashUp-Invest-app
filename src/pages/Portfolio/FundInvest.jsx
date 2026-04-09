import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, CheckCircle2, Building, AlertCircle } from 'lucide-react';
import FundAIAssistant from '../../components/Assistant/FundAIAssistant';

export default function FundInvest() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state || { name: 'Quant Small Cap Fund', cagr: '45.10%' };

  // If the user clicked "Start SIP" or "One Time" directly from FundDetail, skip step 1.
  const initialMode = data.mode === 'Onetime' ? 'One-time' : 'SIP';
  const [step, setStep] = useState(data.mode ? 2 : 1);
  const [investType, setInvestType] = useState(initialMode);
  const [amount, setAmount] = useState('5000');
  const [bank, setBank] = useState('HDFC Bank');

  // STEP 1: Investment Type
  const renderStep1 = () => (
    <div className="flex-col animate-fade-in" style={{ padding: '20px', flex: 1 }}>
      <h2 className="text-h2" style={{ marginBottom: '24px', color: 'var(--text-primary)' }}>Select Investment Type</h2>
      <div className="flex-col gap-3">
        <div 
          onClick={() => { setInvestType('SIP'); setStep(2); }}
          className="flex-row justify-between align-center" 
          style={{ padding: '20px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', cursor: 'pointer' }}
        >
          <div className="flex-col">
            <span className="text-body" style={{ fontWeight: 600 }}>Start SIP</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Invest a fixed amount every month</span>
          </div>
          <ChevronLeft size={20} style={{ transform: 'rotate(180deg)' }} color="var(--text-secondary)" />
        </div>
        <div 
          onClick={() => { setInvestType('One-time'); setStep(2); }}
          className="flex-row justify-between align-center" 
          style={{ padding: '20px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', cursor: 'pointer' }}
        >
          <div className="flex-col">
            <span className="text-body" style={{ fontWeight: 600 }}>One-time</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Lumpsum investment</span>
          </div>
          <ChevronLeft size={20} style={{ transform: 'rotate(180deg)' }} color="var(--text-secondary)" />
        </div>
      </div>
    </div>
  );

  // STEP 2: Amount
  const renderStep2 = () => (
    <div className="flex-col animate-fade-in" style={{ padding: '32px 20px', flex: 1 }}>
      <span className="text-small" style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '8px' }}>Enter {investType} Amount</span>
      <div className="flex-row justify-center align-center" style={{ marginBottom: '8px' }}>
        <span style={{ fontSize: '48px', fontWeight: 700, color: 'var(--text-primary)', marginRight: '4px' }}>₹</span>
        <input 
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ fontSize: '48px', fontWeight: 700, color: 'var(--text-primary)', background: 'transparent', border: 'none', outline: 'none', width: '200px', textAlign: 'left' }}
          autoFocus
        />
      </div>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span className="text-small" style={{ color: 'var(--warning)', background: 'rgba(245, 158, 11, 0.1)', padding: '4px 12px', borderRadius: '12px' }}>Min investment ₹500</span>
      </div>

      <div className="flex-row gap-2 justify-center mt-auto" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
        <button className="btn" onClick={() => setStep(3)} style={{ width: '100%', padding: '16px', borderRadius: '8px', background: '#00d09c', color: 'white', fontWeight: 700, fontSize: '16px' }}>
          Proceed
        </button>
      </div>
    </div>
  );

  // STEP 3: Bank Selection
  const renderStep3 = () => (
    <div className="flex-col animate-fade-in" style={{ padding: '20px', flex: 1 }}>
      <h2 className="text-h2" style={{ marginBottom: '24px', color: 'var(--text-primary)' }}>Select Bank Account</h2>
      <div className="flex-col gap-3">
        {['HDFC Bank', 'State Bank of India', 'ICICI Bank'].map(b => (
          <div 
            key={b}
            onClick={() => { setBank(b); setStep(4); }}
            className="flex-row align-center gap-4 hover-target" 
            style={{ padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', cursor: 'pointer' }}
          >
            <div style={{ padding: '12px', background: 'rgba(150,150,150,0.1)', borderRadius: '50%' }}>
              <Building size={24} color="var(--text-primary)" />
            </div>
            <div className="flex-col">
              <span className="text-body" style={{ fontWeight: 600 }}>{b}</span>
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Savings Acct •••• 1234</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // STEP 4: Order Summary
  const renderStep4 = () => (
    <div className="flex-col animate-fade-in" style={{ padding: '20px', flex: 1 }}>
      <h2 className="text-h2" style={{ marginBottom: '24px', color: 'var(--text-primary)' }}>Order Summary</h2>
      
      <div className="flex-col" style={{ background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '20px', marginBottom: '24px' }}>
        <div style={{ marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
          <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{data.name}</span>
          <div className="flex-row gap-2 align-center mt-2">
            <span className="text-small" style={{ background: 'var(--bg-card-hover)', padding: '2px 8px', borderRadius: '4px' }}>{investType}</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Growth</span>
          </div>
        </div>
        
        <div className="flex-row justify-between align-center" style={{ marginBottom: '12px' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Investment Amount</span>
          <span className="text-body" style={{ fontWeight: 600 }}>₹{parseInt(amount).toLocaleString()}</span>
        </div>
        <div className="flex-row justify-between align-center" style={{ marginBottom: '12px' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Estimated Nav Date</span>
          <span className="text-small" style={{ fontWeight: 500 }}>Today (if completed by 2PM)</span>
        </div>
        <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Charges</span>
          <span className="text-small" style={{ color: '#00d09c', fontWeight: 600 }}>₹0 (Direct Plan)</span>
        </div>
      </div>

      <div className="flex-row align-center gap-3" style={{ background: 'rgba(150,150,150,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
        <ShieldCheck size={24} color="#00d09c" />
        <div className="flex-col">
          <span className="text-small" style={{ fontWeight: 600 }}>Paying via {bank}</span>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>100% Safe & Secure</span>
        </div>
      </div>

      <div className="mt-auto">
        <button 
          onClick={() => {
            // Fake API call
            setTimeout(() => setStep(5), 600);
          }}
          style={{ width: '100%', padding: '16px', borderRadius: '8px', background: '#00d09c', color: 'white', fontWeight: 700, fontSize: '18px', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          Pay ₹{parseInt(amount).toLocaleString()}
        </button>
      </div>
    </div>
  );

  // STEP 5: Success
  const renderStep5 = () => (
    <div className="flex-col align-center justify-center animate-fade-in" style={{ height: '100%', background: 'var(--bg-primary)', padding: '20px' }}>
      <CheckCircle2 size={80} color="#00d09c" style={{ marginBottom: '24px' }} />
      <h1 className="text-h2" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Investment Successful 🎉</h1>
      <span className="text-body" style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '40px' }}>
        Successfully invested ₹{parseInt(amount).toLocaleString()} in {data.name} via {investType}.
      </span>
      <button 
        onClick={() => navigate('/mutual-funds')}
        style={{ width: '100%', padding: '16px', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontWeight: 600, fontSize: '16px' }}
      >
        Go to Dashboard
      </button>
    </div>
  );

  return (
    <div className="flex-col" style={{ height: '100%', background: 'var(--bg-primary)' }}>
      {/* Header logic (hide for success) */}
      {step !== 5 && (
        <div className="flex-row align-center" style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
          <ChevronLeft 
            size={24} 
            color="var(--text-primary)" 
            onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} 
            style={{ cursor: 'pointer', marginRight: '16px' }} 
          />
          <div className="flex-col">
            <span className="text-body" style={{ fontWeight: 600, lineHeight: 1.2 }}>Invest in {data.name.slice(0, 15)}...</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Step {step} of 4</span>
          </div>
        </div>
      )}

      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}
      {step === 5 && renderStep5()}

      <FundAIAssistant />
    </div>
  );
}
