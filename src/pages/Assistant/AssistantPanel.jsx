import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Bot, AlertTriangle, Target, Search, TrendingUp, ShieldAlert, CheckCircle, Lightbulb } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function AssistantPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [activeContext, setActiveContext] = useState(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      setIsOpen(true);
      const stock = e.detail?.context;
      if (stock) {
        setActiveContext(stock);
        setMessages(prev => [...prev, { id: Date.now(), text: `Can you analyze ${stock.symbol}?`, sender: 'user' }]);
        triggerAIAnalysis(stock, `Analyze ${stock.symbol}`);
      }
    };
    window.addEventListener('open-ai-assistant', handler);
    return () => window.removeEventListener('open-ai-assistant', handler);
  }, []);

  // Initialize context-aware greeting
  useEffect(() => {
    let greeting = "Hi! I'm your AI Assistant. How can I assist you today?";
    
    if (location.pathname.includes('/stock') && location.state?.stock) {
      const stock = location.state.stock;
      setActiveContext(stock);
      greeting = `I see you're looking at ${stock.symbol}. Want me to analyze its trend or simulate a trade for you?`;
    } else if (location.pathname.includes('/trade') && location.state?.stock) {
      setActiveContext(location.state.stock);
      greeting = `You're preparing to ${location.state.action || 'trade'} ${location.state.stock.symbol}. Need help calculating your stop-loss or checking the risk/reward?`;
    } else if (location.pathname.includes('/search')) {
      greeting = `Need help finding stocks? Try asking "Best stocks for long term?" or "Low risk stocks?"`;
    }

    setMessages([{ 
      id: Date.now(), 
      text: greeting, 
      sender: 'bot',
      actions: ['Suggest Low Risk Stocks', 'Best for SIP', 'High Return under ₹500']
    }]);
  }, [location.pathname]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const triggerAIAnalysis = (stock, query) => {
    setTimeout(() => {
      let isHighRisk = stock.riskLevel === 'High Risk';
      let insight = Math.random() > 0.5 ? "Price action looks stable but consolidating." : "Strong upward momentum detected.";
      let riskAnalysis = isHighRisk ? "Risk of sudden pullback due to high volatility." : "Support levels hold strong downside protection.";
      let confidenceValue = Math.floor(Math.random() * 40) + 50; // 50 to 90
      
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        context: {
          observation: `Analyzing ${stock.symbol} chart patterns...`,
          insight: insight,
          risk: riskAnalysis,
          isHighRisk: isHighRisk,
          confidenceText: confidenceValue >= 75 ? `High (${confidenceValue}%)` : `Medium (${confidenceValue}%)`,
          confidenceValue: confidenceValue,
          action: "Wait for daily close confirmation or set limit orders."
        },
        simulateTradeData: {
          entry: stock.price.toFixed(2),
          stop: (stock.price * 0.95).toFixed(2),
          target: (stock.price * 1.15).toFixed(2),
          ratio: '1:3'
        },
        actions: ['Simulate Trade', 'Prepare Order', 'Add Alert', 'Mark Stock', 'Save to Watchlist', 'Learn More']
      }]);
    }, 1000);
  };

  const handleGeneralQuery = (query) => {
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        context: {
          observation: `Scanning market for: ${query}`,
          insight: "Found multiple opportunities matching your criteria.",
          risk: "Monitor broader market trends, currently volatile.",
          isHighRisk: false,
          confidenceText: "High (82%)",
          confidenceValue: 82,
          action: "Review these top picks in the Search page."
        },
        actions: ['View in Search', 'Save to Watchlist']
      }]);
    }, 1000);
  };

  const handleSend = (text = input) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    
    if (activeContext) {
      triggerAIAnalysis(activeContext, text);
    } else {
      handleGeneralQuery(text);
    }
  };

  const handleActionClick = (action, msg) => {
    if (action === 'Prepare Order' && activeContext) {
      setIsOpen(false);
      navigate('/trade', { state: { action: 'BUY', stock: activeContext } });
    } else if (action === 'View in Search') {
      setIsOpen(false);
      navigate('/search');
    } else if (action === 'Simulate Trade' && msg?.simulateTradeData) {
      setMessages(prev => [...prev, {
        id: Date.now() + 2,
        sender: 'bot',
        text: `**Trade Simulation for ${activeContext?.symbol || 'Asset'}**\nEntry Price: ₹${msg.simulateTradeData.entry}\nStop Loss: ₹${msg.simulateTradeData.stop}\nTarget: ₹${msg.simulateTradeData.target}\nRisk/Reward Ratio: ${msg.simulateTradeData.ratio}`,
        actions: ['Prepare Order']
      }]);
    } else if (['Suggest Low Risk Stocks', 'Best for SIP', 'High Return under ₹500'].includes(action)) {
      handleSend(action);
    } else {
      setMessages(prev => [...prev, {
        id: Date.now() + 3,
        sender: 'bot',
        text: `Executed mock action: ${action}`
      }]);
    }
  };

  if (['/welcome', '/risk-profile', '/account-setup', '/watchlist-setup'].includes(location.pathname)) {
    return null;
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        style={{ position: 'fixed', bottom: '100px', right: '24px', backgroundColor: 'var(--primary)', color: 'white', border: 'none', borderRadius: '50%', width: '56px', height: '56px', display: isOpen ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px var(--primary-glow)', cursor: 'pointer', zIndex: 50, transition: 'transform 0.2s' }}
      >
        <Bot size={28} />
      </button>

      {isOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          
          <div style={{ height: '85vh', backgroundColor: 'var(--bg-primary)', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', display: 'flex', flexDirection: 'column', animation: 'slideUp 0.3s ease', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
            
            <div className="flex-row justify-between" style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)', borderTopLeftRadius: '24px', borderTopRightRadius: '24px' }}>
              <div className="flex-row gap-2 align-center">
                <Bot size={28} style={{ color: 'var(--primary)' }} />
                <div className="flex-col">
                  <h3 className="text-h2" style={{ fontSize: '18px' }}>AI Assistant</h3>
                  {activeContext && <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Context: {activeContext.symbol}</span>}
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {messages.map(msg => (
                <div key={msg.id} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '90%' }}>
                  
                  {msg.text && (
                    <div style={{ backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'var(--bg-card-hover)', color: 'white', padding: '14px 18px', borderRadius: '16px', borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px', borderBottomLeftRadius: msg.sender === 'bot' ? '4px' : '16px', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                      <p className="text-body" style={{ color: 'white' }}>{msg.text}</p>
                    </div>
                  )}

                  {msg.context && (
                    <div className="glass-panel" style={{ padding: '16px', borderLeft: '4px solid var(--primary)', marginTop: '8px', borderTopLeftRadius: '4px', borderBottomLeftRadius: '4px' }}>
                      <div className="flex-col gap-3">
                        <div className="flex-row gap-2 align-start">
                          <Search size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <div className="flex-col">
                            <span className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Observation</span>
                            <span className="text-body" style={{ color: 'white' }}>{msg.context.observation}</span>
                          </div>
                        </div>
                        
                        <div className="flex-row gap-2 align-start">
                          <Lightbulb size={16} color="var(--success)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <div className="flex-col">
                            <span className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Pattern / Insight</span>
                            <span className="text-body" style={{ color: 'var(--success)' }}>{msg.context.insight}</span>
                          </div>
                        </div>

                        <div className="flex-row gap-2 align-start">
                          <AlertTriangle size={16} color={msg.context.isHighRisk ? 'var(--danger)' : 'var(--warning)'} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <div className="flex-col">
                            <span className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Risk Analysis</span>
                            <span className="text-body" style={{ color: msg.context.isHighRisk ? 'var(--danger)' : 'white' }}>{msg.context.risk}</span>
                          </div>
                        </div>

                        <div className="flex-row gap-2 align-start">
                          <Target size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <div className="flex-col w-full">
                            <span className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Confidence: {msg.context.confidenceText}</span>
                            <div style={{ width: '100%', height: '6px', background: 'var(--bg-card-hover)', borderRadius: '3px', marginTop: '4px', overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${msg.context.confidenceValue}%`, background: msg.context.confidenceValue > 70 ? 'var(--success)' : 'var(--warning)', borderRadius: '3px' }}></div>
                            </div>
                          </div>
                        </div>

                        <div style={{ marginTop: '4px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                          <span className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Suggested Action:</span>
                          <p className="text-body" style={{ color: 'white', marginTop: '4px' }}>{msg.context.action}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {msg.actions && (
                    <div className="flex-row gap-2" style={{ marginTop: '12px', flexWrap: 'wrap' }}>
                      {msg.actions.map(act => (
                        <button key={act} onClick={() => handleActionClick(act, msg)} style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '8px 14px', fontSize: '13px', cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s', ':hover': { borderColor: 'var(--primary)', color: 'var(--primary)' } }}>
                          {act}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)' }}>
              <div className="flex-row gap-2">
                <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} className="input-base" placeholder="Ask about strategy, risk, or stocks..." style={{ flex: 1, padding: '14px', borderRadius: '12px' }} />
                <button onClick={() => handleSend()} style={{ background: 'var(--primary)', border: 'none', borderRadius: '12px', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', boxShadow: '0 4px 10px rgba(139, 92, 246, 0.3)' }}>
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
