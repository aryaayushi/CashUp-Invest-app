import React, { useState } from 'react';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function PreTradeReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [acknowledged, setAcknowledged] = useState(false);

  // Dynamic state from TradeSetup
  const orderDetails = location.state?.orderDetails || {
    symbol: 'AAPL',
    action: 'Buy',
    quantity: 10,
    price: '₹174.50',
    total: '₹1,745.00',
    stopLoss: '₹168.00',
    estimatedRisk: '₹65.00',
    exposurePct: '16.5%'
  };

  const handlesSubmit = () => {
    if (!acknowledged) return;
    navigate('/order-success', { state: { orderDetails } });
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%', overflowY: 'auto', padding: '24px' }}>
      
      <div className="flex-row gap-3 align-center" style={{ marginBottom: '8px' }}>
        <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0 }} onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-h1">Review Order</h1>
      </div>

      <div className="glass-panel flex-col gap-3" style={{ padding: '24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '8px' }}>
          <span className="text-h1" style={{ fontSize: '32px' }}>{orderDetails.total}</span>
          <p className="text-subtitle" style={{ color: 'var(--success)' }}>{orderDetails.action} {orderDetails.quantity} Shares of {orderDetails.symbol}</p>
        </div>

        <div className="flex-col gap-2" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <div className="flex-row justify-between">
            <span className="text-body">Limit Price</span>
            <span className="text-subtitle" style={{ color: 'white' }}>{orderDetails.price}</span>
          </div>
          <div className="flex-row justify-between">
            <span className="text-body">Estimated Risk at Stop</span>
            <span className="text-subtitle text-danger">{orderDetails.estimatedRisk}</span>
          </div>
          <div className="flex-row justify-between">
            <span className="text-body">New Portfolio Exposure</span>
            <span className="text-subtitle" style={{ color: 'white' }}>{orderDetails.exposurePct}</span>
          </div>
        </div>
      </div>

      <div className="glass-panel flex-col gap-3" style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)' }}>
        <div className="flex-row gap-2 align-center">
          <AlertTriangle size={20} color="var(--danger)" />
          <h3 className="text-subtitle" style={{ color: 'white' }}>Concentration Risk Elevated</h3>
        </div>
        <p className="text-small line-height-1.5" style={{ color: 'white' }}>
          This trade pushes your overall Technology sector allocation past 60%. Event risk is also High due to incoming earnings.
        </p>
        
        <label className="flex-row gap-2 align-start" style={{ marginTop: '8px', cursor: 'pointer' }}>
          <input type="checkbox" checked={acknowledged} onChange={() => setAcknowledged(!acknowledged)} style={{ marginTop: '4px' }} />
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>I acknowledge the elevated concentration risk and confirm this trade rationale.</span>
        </label>
      </div>

      <div className="flex-col gap-3" style={{ marginTop: 'auto', paddingTop: '16px' }}>
        <button className="btn-primary" disabled={!acknowledged} onClick={handlesSubmit} style={{ opacity: acknowledged ? 1 : 0.5 }}>
          Execute Trade
        </button>
        <button className="btn-secondary" style={{ color: 'var(--text-secondary)' }} onClick={() => navigate('/dashboard')}>
          Wait / Save to Watchlist
        </button>
        <button className="btn-secondary" style={{ color: 'var(--text-secondary)' }} onClick={() => navigate(-1)}>
          Revise Order Size
        </button>
      </div>

    </div>
  );
}
