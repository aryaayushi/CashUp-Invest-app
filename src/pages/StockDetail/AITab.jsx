import React, { useState } from 'react';
import { Sparkles, AlertTriangle, TrendingUp, Target, Send, Eye, Bell, Bookmark, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AITab({ stock }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const navigate = useNavigate();

  const isHighRisk = stock?.riskLevel === 'High Risk';
  const confidence = stock?.aiScore ? Math.floor(stock.aiScore * 10) : 72;
  const attrRisk = isHighRisk ? 'Risky' : (stock?.riskLevel === 'Low Risk' ? 'Safe' : 'Growth');
  const attrTrend = stock?.change >= 0 ? 'Upward Trend' : 'Downtrend';
  
  const sim = {
    entry: stock?.price?.toFixed(2) || '100.00',
    stop: ((stock?.price || 100) * (isHighRisk ? 0.90 : 0.95)).toFixed(2),
    target: ((stock?.price || 100) * (isHighRisk ? 1.25 : 1.15)).toFixed(2)
  };

  const handleAsk = () => {
    if (!input.trim()) return;
    const q = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: q }]);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        sender: 'bot',
        obs: `Scanning current metrics for ${stock?.symbol}...`,
        ana: "The core drivers seem intact. Volatility is slightly elevated but volume confirms momentum.",
        risk: isHighRisk ? "High market beta detected." : "Normal risk parameters hold.",
        conf: confidence - 5,
        action: "Consider deploying capital in tranches rather than entering fully."
      }]);
    }, 1200);
  };

  return (
    <div className="animate-fade-in flex-col gap-4" style={{ paddingBottom: '32px' }}>
      
      {/* 1. AI Summary Card */}
      <div className="glass-panel" style={{ padding: '16px', background: 'rgba(139, 92, 246, 0.15)', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '12px' }}>
        <h3 className="text-subtitle flex-row gap-2 align-center" style={{ color: 'var(--primary)', marginBottom: '8px', fontSize: '18px' }}>
          <Sparkles size={20} /> AI Insight ({attrRisk})
        </h3>
        <p className="text-small" style={{ lineHeight: '1.5', fontSize: '14px' }}>
          {stock?.name || 'Company'} is exhibiting a {stock?.returnPotential?.toLowerCase() || 'moderate'} profile. The {attrTrend.toLowerCase()} aligns safely with standard {stock?.marketCap?.toLowerCase() || 'mid cap'} plays, classifying this as a <strong>{attrRisk}</strong> opportunity.
        </p>
      </div>

      {/* Structured Insight Flow */}
      <div className="flex-col gap-3">
        
        {/* 2. Observation Option */}
        <div className="glass-panel flex-row gap-3 align-start" style={{ padding: '16px', borderRadius: '12px' }}>
          <Eye size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div className="flex-col gap-1 w-full">
            <span className="text-body" style={{ fontWeight: 600 }}>Observation</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>The stock is currently in an {attrTrend.toLowerCase()} with {isHighRisk ? 'elevated' : 'moderate'} volatility. Institutional ownership remains steady.</span>
          </div>
        </div>

        {/* 3. Pattern / Analysis Sections */}
        <div className="glass-panel flex-row gap-3 align-start" style={{ padding: '16px', borderRadius: '12px' }}>
          <Activity size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div className="flex-col gap-1 w-full">
            <span className="text-body" style={{ fontWeight: 600 }}>Pattern & Analysis</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Detecting a potential {stock?.change >= 0 ? "breakout above recent resistance" : "consolidation phase near support"}. Volume indicators suggest incoming momentum.</span>
          </div>
        </div>

        {/* 4. Risk Analysis */}
        <div className="glass-panel flex-row gap-3 align-start" style={{ padding: '16px', borderRadius: '12px', borderLeft: `4px solid ${isHighRisk ? 'var(--danger)' : 'var(--warning)'}`, background: isHighRisk ? 'rgba(239, 68, 68, 0.05)' : 'var(--bg-card)' }}>
          <AlertTriangle size={20} color={isHighRisk ? 'var(--danger)' : 'var(--warning)'} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div className="flex-col gap-1 w-full">
            <span className="text-body" style={{ fontWeight: 600, color: isHighRisk ? 'var(--danger)' : 'var(--text-primary)' }}>Risk Analysis</span>
            <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text-secondary)' }} className="text-small">
              <li>{isHighRisk ? 'High historical price volatility' : 'Stable fundamental base'}</li>
              <li>{stock?.peRatio > 40 ? 'Slightly overvalued P/E multiples' : 'Valuation within peers'}</li>
              <li>Potential macro-economic sensitivity</li>
            </ul>
          </div>
        </div>

        {/* 5. Profit Potential */}
        <div className="glass-panel flex-row gap-3 align-start" style={{ padding: '16px', borderRadius: '12px', borderLeft: '4px solid var(--success)', background: 'rgba(0, 208, 156, 0.05)' }}>
          <TrendingUp size={20} color="var(--success)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div className="flex-col gap-1 w-full">
            <span className="text-body" style={{ fontWeight: 600, color: 'var(--success)' }}>Profit Potential</span>
            <div className="flex-row justify-between" style={{ marginTop: '4px' }}>
              <span className="text-small text-secondary">Short Term</span>
              <span className="text-small" style={{ color: 'var(--success)', fontWeight: 600 }}>{isHighRisk ? 'High' : 'Moderate'}</span>
            </div>
            <div className="flex-row justify-between">
              <span className="text-small text-secondary">Long Term</span>
              <span className="text-small" style={{ color: 'var(--success)', fontWeight: 600 }}>{stock?.aiScore >= 7 ? 'Excellent' : 'Stable'}</span>
            </div>
          </div>
        </div>

      </div>

      {/* 6. Confidence Score */}
      <div className="flex-col gap-2" style={{ marginTop: '8px' }}>
        <div className="flex-row justify-between align-center">
          <span className="text-body" style={{ fontWeight: 600 }}>AI Confidence</span>
          <span className="text-body" style={{ color: 'var(--primary)', fontWeight: 600 }}>{confidence}% ({confidence >= 80 ? 'High' : confidence >= 60 ? 'Medium' : 'Low'})</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'var(--bg-card)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${confidence}%`, background: 'var(--primary)', borderRadius: '4px' }} />
        </div>
      </div>

      {/* 7. Key Levels & Simulation */}
      <div className="glass-panel flex-col gap-3" style={{ padding: '16px', borderRadius: '12px', marginTop: '8px' }}>
        <h3 className="text-body flex-row gap-2 align-center" style={{ fontWeight: 600 }}>
          <Target size={18} color="var(--text-secondary)" /> Simulate Trade Levels
        </h3>
        
        <div className="flex-row justify-between" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
          <span className="text-small text-secondary">Entry Price (Suggested)</span>
          <span className="text-subtitle">₹{sim.entry}</span>
        </div>
        <div className="flex-row justify-between" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
          <span className="text-small text-secondary flex-row gap-1 align-center"><AlertTriangle size={12}/> Stop Loss (Risk: ₹{(sim.entry - sim.stop).toFixed(2)})</span>
          <span className="text-subtitle text-danger">₹{sim.stop}</span>
        </div>
        <div className="flex-row justify-between">
          <span className="text-small text-secondary flex-row gap-1 align-center"><TrendingUp size={12}/> Target Price (Reward: ₹{(sim.target - sim.entry).toFixed(2)})</span>
          <span className="text-subtitle text-success">₹{sim.target}</span>
        </div>

        <div className="flex-row justify-center" style={{ marginTop: '8px' }}>
          <span className="text-small" style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '12px' }}>
            Risk/Reward Ratio = 1 : {((sim.target - sim.entry) / (sim.entry - sim.stop)).toFixed(1)}
          </span>
        </div>
      </div>

      {/* AI Q&A Chat */}
      <div className="flex-col gap-4" style={{ marginTop: '16px' }}>
        <h3 className="text-body" style={{ fontWeight: 600 }}>Ask anything about this stock...</h3>
        
        {messages.map((msg, idx) => (
          <div key={idx} className="flex-col gap-2" style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '90%' }}>
            {msg.text && (
              <div style={{ background: msg.sender === 'user' ? 'var(--primary)' : 'var(--bg-card)', padding: '12px', borderRadius: '12px', borderBottomRightRadius: msg.sender === 'user' ? 0 : '12px', borderBottomLeftRadius: msg.sender === 'bot' ? 0 : '12px' }}>
                <p className="text-small text-white">{msg.text}</p>
              </div>
            )}
            {msg.sender === 'bot' && msg.obs && (
              <div className="glass-panel flex-col gap-2" style={{ padding: '12px', borderRadius: '12px', borderLeft: '3px solid var(--primary)' }}>
                <span className="text-small"><strong>Observation:</strong> {msg.obs}</span>
                <span className="text-small"><strong>Analysis:</strong> {msg.ana}</span>
                <span className="text-small"><strong>Risk:</strong> {msg.risk}</span>
                <span className="text-small" style={{ color: 'var(--primary)' }}><strong>Confidence:</strong> {msg.conf}%</span>
                <span className="text-small text-success"><strong>Action:</strong> {msg.action}</span>
              </div>
            )}
          </div>
        ))}

        <div className="flex-row gap-2">
          <input 
            type="text" 
            placeholder="e.g. Is this a good buy?" 
            className="input-base" 
            style={{ flex: 1, padding: '12px', borderRadius: '8px' }}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleAsk()}
          />
          <button className="btn-primary" style={{ padding: '0 16px', borderRadius: '8px', width: 'auto' }} onClick={handleAsk}>
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Dynamic Action Buttons */}
      <div className="flex-row gap-2 flex-wrap" style={{ marginTop: '8px' }}>
        <button className="btn-secondary flex-row gap-1 align-center" style={{ flex: '1 1 calc(50% - 8px)', padding: '10px' }} onClick={() => navigate('/trade', { state: { action: 'BUY', stock } })}>
          <TrendingUp size={16}/> Buy Now
        </button>
        <button className="btn-secondary flex-row gap-1 align-center" style={{ flex: '1 1 calc(50% - 8px)', padding: '10px' }}>
          <Bookmark size={16}/> Save Watchlist
        </button>
        <button className="btn-secondary flex-row gap-1 align-center" style={{ flex: '1 1 calc(50% - 8px)', padding: '10px' }}>
          <Bell size={16}/> Set Alert
        </button>
        <button className="btn-secondary flex-row gap-1 align-center" style={{ flex: '1 1 calc(50% - 8px)', padding: '10px' }}>
           Learn More
        </button>
      </div>

    </div>
  );
}
