import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Info, ShieldAlert, CheckCircle, Target, TrendingUp } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function TradeSetup() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const defaultStock = location.state?.stock || { symbol: 'AAPL', currentPrice: 174.50 };
  const initialAction = location.state?.action === 'SELL' ? 'Sell' : 'Buy';
  const priceToUse = defaultStock.price || defaultStock.currentPrice || 174.50;

  const [orderType, setOrderType] = useState('Limit');
  const [action, setAction] = useState(initialAction);
  const [quantity, setQuantity] = useState(10);
  const [entryPrice, setEntryPrice] = useState(priceToUse);
  const [stopLoss, setStopLoss] = useState(priceToUse * 0.95);
  const [takeProfit, setTakeProfit] = useState(priceToUse * 1.15);

  // Dynamic calculations
  const totalValue = quantity * entryPrice;
  const portfolioSize = 50000;
  const exposurePct = ((totalValue / portfolioSize) * 100).toFixed(1);
  const riskAmount = (entryPrice - stopLoss) * quantity;
  const rewardAmount = (takeProfit - entryPrice) * quantity;
  const rrRatio = (rewardAmount / riskAmount).toFixed(2);

  return (
    <div className="flex-col gap-4" style={{ height: '100%', overflowY: 'auto', background: 'var(--bg-primary)', paddingBottom: '20px' }}>
      
      {/* Header Summary */}
      <div className="flex-col" style={{ padding: '0 16px', marginTop: '16px' }}>
        <div className="flex-row justify-between align-start">
          <div className="flex-row gap-3 align-center">
            <ArrowLeft size={24} onClick={() => navigate(-1)} style={{ cursor: 'pointer' }} />
            <div>
              <h1 className="text-h1 flex-row gap-2 align-center" style={{ fontSize: '20px' }}>
                {defaultStock.symbol} <span className="text-small" style={{ background: 'var(--primary-glow)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '12px', fontSize: '10px' }}>High Confidence</span>
              </h1>
              <p className="text-subtitle" style={{ fontSize: '14px' }}>₹{priceToUse.toFixed(2)}</p>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className="text-small">Type</span>
            <span className="text-subtitle block" style={{ color: 'white', fontWeight: 700 }}>Intraday/Delivery</span>
          </div>
        </div>
      </div>

      <div className="glass-panel flex-col gap-4" style={{ padding: '20px 16px', margin: '0 16px' }}>
        
        {/* Action Toggle */}
        <div className="flex-row justify-between" style={{ background: 'var(--bg-primary)', padding: '4px', borderRadius: '8px' }}>
          {['Buy', 'Sell'].map(type => (
            <button key={type} onClick={() => setAction(type)} style={{ flex: 1, padding: '8px 0', background: action === type ? (type === 'Buy' ? 'var(--success)' : 'var(--danger)') : 'transparent', color: action === type ? 'white' : 'var(--text-secondary)', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
              {type}
            </button>
          ))}
        </div>

        <div className="flex-row gap-3">
          <div className="flex-col gap-2" style={{ flex: 1 }}>
            <span className="text-body flex-row justify-between" style={{ fontSize: '13px' }}>Price <Info size={12}/></span>
            <div className="input-base flex-row gap-2" style={{ background: 'var(--bg-primary)', padding: '10px' }}>
              <input type="number" value={entryPrice} onChange={(e) => setEntryPrice(Number(e.target.value))} style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none', fontSize: '16px' }} />
            </div>
          </div>

          <div className="flex-col gap-2" style={{ flex: 1 }}>
            <span className="text-body flex-row justify-between" style={{ fontSize: '13px' }}>Quantity <Info size={12}/></span>
            <div className="input-base flex-row gap-2" style={{ background: 'var(--bg-primary)', padding: '10px' }}>
              <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none', fontSize: '16px' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Structured Risk Management section */}
      <h2 className="text-h2" style={{ fontSize: '18px', padding: '0 16px' }}>Risk Management</h2>
      <div className="glass-panel flex-col gap-3" style={{ padding: '16px', margin: '0 16px' }}>
        
        <div className="flex-row justify-between align-start">
          <div className="flex-col gap-1">
            <span className="text-subtitle text-danger flex-row gap-1 align-center"><ShieldAlert size={16}/> Stop-Loss</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Macro Support</span>
          </div>
          <div className="input-base flex-row gap-2" style={{ background: 'var(--bg-primary)', padding: '8px 12px', width: '120px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>₹</span>
            <input type="number" value={stopLoss} onChange={(e) => setStopLoss(Number(e.target.value))} style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none' }} />
          </div>
        </div>
        
        <div className="flex-row justify-between align-start" style={{ marginTop: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <div className="flex-col gap-1">
            <span className="text-subtitle text-success flex-row gap-1 align-center"><CheckCircle size={16}/> Take Profit</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>R1 Resistance</span>
          </div>
          <div className="input-base flex-row gap-2" style={{ background: 'var(--bg-primary)', padding: '8px 12px', width: '120px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>₹</span>
            <input type="number" value={takeProfit} onChange={(e) => setTakeProfit(Number(e.target.value))} style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none' }} />
          </div>
        </div>

        <div className="flex-row justify-between" style={{ background: 'var(--bg-primary)', padding: '12px', borderRadius: '8px', marginTop: '8px' }}>
          <span className="text-body flex-row gap-1 align-center"><Target size={16}/> R/R Ratio</span>
          <span className="text-subtitle text-primary" style={{ fontWeight: 700 }}>1 : {rrRatio}</span>
        </div>
      </div>

      {/* Portfolio Impact Live Updates */}
      <h2 className="text-h2" style={{ fontSize: '18px', padding: '0 16px' }}>Portfolio Impact</h2>
      <div className="glass-panel flex-col gap-3" style={{ padding: '16px', margin: '0 16px' }}>
        <div className="flex-row justify-between">
          <span className="text-body">New Tech Exposure</span>
          <span className="text-subtitle" style={{ color: exposurePct > 15 ? 'var(--warning)' : 'var(--success)' }}>
            + {exposurePct}% of Account
          </span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-body">Max Risk at Stop</span>
          <span className="text-subtitle text-danger">
            - ${riskAmount.toFixed(2)}
          </span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-body">Overall Risk Score</span>
          <span className="text-subtitle flex-row gap-1 align-center" style={{ color: 'var(--warning)' }}>
            <TrendingUp size={14}/> 6.5 → 6.8
          </span>
        </div>
      </div>

      <div style={{ padding: '16px', paddingBottom: '32px' }}>
        <div className="flex-row justify-between" style={{ marginBottom: '16px' }}>
          <span className="text-h2">Total Order Value</span>
          <span className="text-h2" style={{ color: 'white' }}>₹{totalValue.toFixed(2)}</span>
        </div>
        <button className="btn-primary" onClick={() => navigate('/pre-trade', { state: { orderDetails: { symbol: defaultStock.symbol, action, quantity, price: `₹${entryPrice.toFixed(2)}`, total: `₹${totalValue.toFixed(2)}`, stopLoss: `₹${stopLoss.toFixed(2)}`, estimatedRisk: `₹${Math.abs(riskAmount).toFixed(2)}`, exposurePct: `${exposurePct}%` } }})}>
          Swipe to Review Order <ArrowRight size={20} style={{ marginLeft: '8px' }}/>
        </button>
      </div>
      
    </div>
  );
}
