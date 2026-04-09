import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Info, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function IpoModule() {
  const navigate = useNavigate();
  // 'list' | 'detail' | 'apply' | 'success'
  const [view, setView] = useState('list');
  const [selectedIpo, setSelectedIpo] = useState(null);
  
  // Apply states
  const [lots, setLots] = useState(1);
  const [upi, setUpi] = useState('user@okicici');

  const ipos = [
    { name: 'Oswal Greentech Ltd', price: '₹400 - ₹420', dates: '25 Apr - 28 Apr', lotSize: 35, minInvest: 14000 },
    { name: 'TechSolutions Hub', price: '₹120 - ₹130', dates: '28 Apr - 02 May', lotSize: 100, minInvest: 12000 },
    { name: 'Swiggy', price: '₹390 - ₹410', dates: 'Closed', lotSize: 30, minInvest: 11700, disabled: true },
  ];

  const handleSelect = (ipo) => {
    if (ipo.disabled) return;
    setSelectedIpo(ipo);
    setView('detail');
  };

  const renderList = () => (
    <div className="flex-col animate-fade-in" style={{ padding: '0 20px', flex: 1 }}>
      <h2 className="text-body" style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '16px' }}>Open and Upcoming</h2>
      {ipos.map((ipo, i) => (
        <div 
          key={i} 
          onClick={() => handleSelect(ipo)}
          className="flex-col hover-target" 
          style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', marginBottom: '16px', opacity: ipo.disabled ? 0.6 : 1, cursor: ipo.disabled ? 'not-allowed' : 'pointer' }}
        >
          <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
            <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{ipo.name}</span>
            {ipo.disabled && <span className="text-small" style={{ background: 'rgba(150,150,150,0.1)', padding: '2px 8px', borderRadius: '4px' }}>Closed</span>}
          </div>
          <div className="flex-row justify-between">
            <div className="flex-col">
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Price Band</span>
              <span className="text-body" style={{ fontWeight: 600 }}>{ipo.price}</span>
            </div>
            <div className="flex-col align-end">
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Open/Close</span>
              <span className="text-body" style={{ fontWeight: 600 }}>{ipo.dates}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderDetail = () => (
    <div className="flex-col animate-fade-in" style={{ padding: '0 20px', flex: 1 }}>
      <div style={{ margin: '16px 0 24px 0' }}>
         <h1 className="text-h1" style={{ fontSize: '24px', letterSpacing: '-0.5px' }}>{selectedIpo.name}</h1>
      </div>
      <div className="flex-col" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
        <h2 className="text-body" style={{ fontWeight: 600, marginBottom: '16px' }}>IPO Details</h2>
        <div className="flex-row justify-between" style={{ marginBottom: '16px' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Min Investment</span>
          <span className="text-body" style={{ fontWeight: 600 }}>₹{selectedIpo.minInvest.toLocaleString()}</span>
        </div>
        <div className="flex-row justify-between" style={{ marginBottom: '16px' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Lot Size</span>
          <span className="text-body" style={{ fontWeight: 600 }}>{selectedIpo.lotSize} shares / lot</span>
        </div>
        <div className="flex-row justify-between" style={{ marginBottom: '16px' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Price Band</span>
          <span className="text-body" style={{ fontWeight: 600 }}>{selectedIpo.price}</span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Issue Size</span>
          <span className="text-body" style={{ fontWeight: 600 }}>₹1,200 Cr</span>
        </div>
      </div>
      <div className="mt-auto" style={{ paddingBottom: '20px' }}>
        <button onClick={() => setView('apply')} className="btn" style={{ width: '100%', padding: '16px', borderRadius: '8px', background: '#00d09c', color: 'white', fontWeight: 700, fontSize: '18px' }}>
          Apply for IPO
        </button>
      </div>
    </div>
  );

  const renderApply = () => (
    <div className="flex-col animate-fade-in" style={{ padding: '0 20px', flex: 1 }}>
      <h2 className="text-h2" style={{ marginBottom: '24px' }}>Bid Details</h2>
      <div className="flex-col" style={{ marginBottom: '32px' }}>
        <span className="text-small" style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Number of lots</span>
        <div className="flex-row align-center gap-4">
          <button onClick={() => setLots(Math.max(1, lots - 1))} style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', fontSize: '24px', color: 'var(--text-primary)' }}>-</button>
          <span style={{ fontSize: '24px', fontWeight: 700 }}>{lots}</span>
          <button onClick={() => setLots(lots + 1)} style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', fontSize: '24px', color: 'var(--text-primary)' }}>+</button>
          <div className="flex-col" style={{ marginLeft: '12px' }}>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>= {lots * selectedIpo.lotSize} Shares</span>
          </div>
        </div>
      </div>

      <div className="flex-col" style={{ marginBottom: '32px' }}>
        <span className="text-small" style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Enter UPI ID</span>
        <input 
          type="text" 
          value={upi} 
          onChange={e => setUpi(e.target.value)}
          placeholder="yourname@upi"
          style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--primary)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: '16px', fontWeight: 600, outline: 'none' }} 
        />
        <span className="text-small" style={{ color: '#00d09c', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><ShieldCheck size={14}/> Verified UPI ID</span>
      </div>

      <div className="flex-col mt-auto" style={{ paddingBottom: '20px' }}>
        <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
          <span className="text-body" style={{ fontWeight: 600 }}>Amount Blocked</span>
          <span className="text-h2" style={{ fontWeight: 700 }}>₹{(lots * selectedIpo.minInvest).toLocaleString()}</span>
        </div>
        <button onClick={() => {
            setTimeout(() => setView('success'), 800);
        }} className="btn" style={{ width: '100%', padding: '16px', borderRadius: '8px', background: '#00d09c', color: 'white', fontWeight: 700, fontSize: '18px' }}>
          Confirm & Apply
        </button>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="flex-col align-center justify-center animate-fade-in" style={{ height: '100%', background: 'var(--bg-primary)', padding: '20px' }}>
      <CheckCircle2 size={80} color="#00d09c" style={{ marginBottom: '24px' }} />
      <h1 className="text-h2" style={{ color: 'var(--text-primary)', marginBottom: '8px', textAlign: 'center' }}>Application Successful 🎉</h1>
      <span className="text-body" style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '40px' }}>
        Mandate requested for ₹{(lots * selectedIpo.minInvest).toLocaleString()} to {upi}. Please authorize it on your UPI app.
      </span>
      <button 
        onClick={() => navigate('/')}
        style={{ width: '100%', padding: '16px', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontWeight: 600, fontSize: '16px' }}
      >
        Go to Home
      </button>
    </div>
  );

  return (
    <div className="flex-col" style={{ height: '100%', background: 'var(--bg-primary)' }}>
      {view !== 'success' && (
        <div className="flex-row align-center shadow-sm" style={{ padding: '16px 20px', background: 'var(--bg-primary)', borderBottom: '1px solid rgba(150,150,150,0.1)', marginBottom: '16px' }}>
          <ChevronLeft 
            size={24} 
            color="var(--text-primary)" 
            onClick={() => {
              if (view === 'apply') setView('detail');
              else if (view === 'detail') setView('list');
              else navigate(-1);
            }} 
            style={{ cursor: 'pointer', marginRight: '16px' }} 
          />
          <h1 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {view === 'list' && 'Initial Public Offerings'}
            {view === 'detail' && 'IPO Information'}
            {view === 'apply' && 'IPO Application'}
          </h1>
        </div>
      )}

      {view === 'list' && renderList()}
      {view === 'detail' && renderDetail()}
      {view === 'apply' && renderApply()}
      {view === 'success' && renderSuccess()}
    </div>
  );
}
