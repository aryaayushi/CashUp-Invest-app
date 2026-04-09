import React from 'react';
import { ArrowLeft, Target, ShieldAlert, BarChart2, MessageSquare, Download, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PositionDetail() {
  const navigate = useNavigate();

  const details = {
    symbol: 'AAPL',
    shares: 50,
    currentPrice: '$174.50',
    avgCost: '$165.00',
    totalValue: '$8,725.00',
    pnl: '+$475.00',
    pnlPct: '+5.7%',
    stopLoss: '$158.00 (Macro Support)',
    volatilityRisk: 'Low',
    eventRisk: 'High (Earnings Tomorrow)',
    technicalStatus: 'Bullish Flag Breakout',
    assistantNote: 'Position is highly profitable. Recommend raising stop-loss to breakeven or trailing stop given the upcoming earnings gap risk.'
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%', overflowY: 'auto', paddingBottom: '32px' }}>
      
      {/* Header */}
      <div className="flex-row justify-between align-start" style={{ padding: '16px' }}>
        <div className="flex-row gap-3">
          <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0 }} onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </button>
          <div className="flex-col">
            <h1 className="text-h1">{details.symbol} Position</h1>
            <span className="text-subtitle" style={{ color: 'var(--text-secondary)' }}>{details.shares} Shares</span>
          </div>
        </div>
      </div>

      {/* P&L Hero */}
      <div className="glass-panel text-center flex-col justify-center gap-1" style={{ padding: '24px', margin: '0 16px', background: 'var(--success-glow)', borderColor: 'var(--success)' }}>
        <span className="text-body" style={{ color: 'white' }}>Unrealized Gain</span>
        <h2 style={{ fontSize: '36px', fontWeight: 700, margin: '4px 0', color: 'var(--success)' }}>{details.pnl}</h2>
        <span className="text-subtitle" style={{ color: 'var(--success)' }}>{details.pnlPct}</span>
      </div>

      {/* Cost Basis & Stop Tracker */}
      <div className="glass-panel flex-col gap-3" style={{ padding: '16px', margin: '0 16px' }}>
        <h3 className="text-h2" style={{ fontSize: '18px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Trade Tracker</h3>
        
        <div className="flex-row justify-between">
          <span className="text-body">Current Price</span>
          <span className="text-subtitle" style={{ color: 'white' }}>{details.currentPrice}</span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-body">Average Cost</span>
          <span className="text-subtitle" style={{ color: 'white' }}>{details.avgCost}</span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-body">Stop-Loss Reference</span>
          <span className="text-subtitle text-danger">{details.stopLoss}</span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-body">Technical Status</span>
          <span className="text-subtitle" style={{ color: 'var(--primary)' }}>{details.technicalStatus}</span>
        </div>
      </div>

      {/* Risk Metrics */}
      <div className="glass-panel flex-col gap-3" style={{ padding: '16px', margin: '0 16px' }}>
        <h3 className="text-h2" style={{ fontSize: '18px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Risk Health</h3>
        
        <div className="flex-row justify-between align-center">
          <span className="text-body">Volatility Risk</span>
          <span className="text-small" style={{ background: 'var(--success-glow)', color: 'var(--success)', padding: '2px 8px', borderRadius: '4px' }}>{details.volatilityRisk}</span>
        </div>
        <div className="flex-row justify-between align-center">
          <span className="text-body flex-row gap-1 align-center"><AlertTriangle size={14}/> Event Risk</span>
          <span className="text-small" style={{ background: 'var(--danger-glow)', color: 'var(--danger)', padding: '2px 8px', borderRadius: '4px' }}>{details.eventRisk}</span>
        </div>
      </div>

      {/* Assistant Insight */}
      <div className="flex-col gap-2" style={{ margin: '0 16px' }}>
        <div className="flex-row align-center gap-2">
          <MessageSquare size={16} color="var(--primary)" />
          <h3 className="text-subtitle" style={{ color: 'white' }}>Assistant Note</h3>
        </div>
        <div className="glass-panel" style={{ padding: '16px', borderLeft: '3px solid var(--primary)' }}>
          <p className="text-small line-height-1.5" style={{ color: 'white' }}>{details.assistantNote}</p>
        </div>
      </div>

      {/* Actions */}
      <h3 className="text-h2" style={{ fontSize: '18px', padding: '0 16px', marginTop: '8px' }}>Actions</h3>
      <div className="flex-row flex-wrap gap-2" style={{ padding: '0 16px' }}>
        <button className="btn-secondary flex-row justify-center gap-2" style={{ flex: '1 1 45%' }} onClick={() => navigate('/stock')}>
          <BarChart2 size={16}/> Open Chart
        </button>
        <button className="btn-secondary flex-row justify-center gap-2" style={{ flex: '1 1 45%', borderColor: 'var(--warning)', color: 'var(--warning)' }}>
          <Target size={16}/> Reduce Position
        </button>
        <button className="btn-secondary flex-row justify-center gap-2" style={{ flex: '1 1 45%' }}>
          <ShieldAlert size={16}/> Add Alert
        </button>
        <button className="btn-secondary flex-row justify-center gap-2" style={{ flex: '1 1 45%' }}>
          <Download size={16}/> Export Journal
        </button>
      </div>

    </div>
  );
}
