import React from 'react';
import { CheckCircle, Home, FileText } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const orderDetails = location.state?.orderDetails || { symbol: 'AAPL', quantity: 10, total: '₹1745.00', action: 'Buy' };

  return (
    <div className="flex-col gap-4 justify-center" style={{ height: '100%', padding: '24px', textAlign: 'center', background: 'var(--bg-primary)' }}>
      <div className="flex-col align-center">
        <CheckCircle size={64} color="var(--success)" className="animate-fade-in" style={{ alignSelf: 'center', marginBottom: '16px' }} />
        <h1 className="text-h1 animate-slide-up" style={{ fontSize: '28px' }}>Order Placed! 🎉</h1>
        <p className="text-body animate-slide-up" style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
          Your {orderDetails.action.toLowerCase()} order for {orderDetails.quantity} shares of {orderDetails.symbol} has been executed successfully.
        </p>
      </div>
      
      <div className="glass-panel w-full animate-slide-up" style={{ padding: '24px', marginTop: '16px' }}>
        <div className="flex-row justify-between" style={{ marginBottom: '12px' }}>
          <span className="text-body" style={{ color: 'var(--text-secondary)' }}>Total Value</span>
          <span className="text-subtitle" style={{ color: 'white' }}>{orderDetails.total}</span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-body" style={{ color: 'var(--text-secondary)' }}>Status</span>
          <span className="text-subtitle" style={{ color: 'var(--success)' }}>Executed</span>
        </div>
      </div>

      <div className="flex-col gap-3 w-full animate-slide-up" style={{ marginTop: '24px' }}>
        <button className="btn-primary" onClick={() => navigate('/portfolio')} style={{ padding: '14px', fontSize: '16px' }}>
          View Portfolio
        </button>
        <button className="btn-secondary" style={{ background: 'transparent', borderColor: 'var(--text-secondary)', padding: '14px', fontSize: '16px' }} onClick={() => navigate('/dashboard')}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
