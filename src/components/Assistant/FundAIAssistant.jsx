import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { MessageCircle, X, ChevronRight, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { useAssistant } from '../../context/AssistantContext';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const WhatsappMessage = ({ sender, text, time, children, theme }) => {
  const isBot = sender === 'bot';
  const isDark = theme === 'dark';
  
  const botBg = isDark ? '#202c33' : '#ffffff';
  const botText = isDark ? '#f3f4f6' : '#0f172a';
  const userBg = isDark ? '#005c4b' : '#dcf8c6';
  const userText = isDark ? '#ffffff' : '#0f172a';

  return (
    <div style={{ display: 'flex', width: '100%', justifyContent: isBot ? 'flex-start' : 'flex-end', marginBottom: '16px', padding: '0 8px', boxSizing: 'border-box' }}>
       <div style={{ maxWidth: '80%', padding: '8px 12px', fontSize: '14px', position: 'relative', background: isBot ? botBg : userBg, color: isBot ? botText : userText, borderRadius: isBot ? '0 12px 12px 12px' : '12px 0 12px 12px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
          {text && <p style={{ margin: 0, lineHeight: 1.4, marginBottom: '4px' }}>{text}</p>}
          {children}
          <span style={{ fontSize: '10px', color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)', display: 'block', textAlign: 'right', marginTop: '4px' }}>
            Now {sender === 'user' && <CheckCircle2 size={10} style={{ display: 'inline', marginLeft: '4px', color: isDark ? '#86efac' : '#34b7f1' }}/>}
          </span>
       </div>
    </div>
  );
};

export default function FundAIAssistant() {
  const { isOpen, toggleAssistant, addMessage, messages, currentStep, setCurrentStep, userProfile, updateProfile } = useAssistant();
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  const [inputText, setInputText] = useState('');
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Boot up sequence
  useEffect(() => {
    if (isOpen && messages.length === 0) {
       addMessage({ sender: 'bot', type: 'text', text: 'Bhai, kitna kama lete ho mahine ka?' });
       setCurrentStep(1);
    }
  }, [isOpen, messages.length]);

  const handleSendText = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    executeUserReply(inputText);
    setInputText('');
  };

  const executeUserReply = (reply) => {
    addMessage({ sender: 'user', type: 'text', text: reply });
    
    if (currentStep === 1) {
      updateProfile('income', reply);
      setTimeout(() => {
        addMessage({ sender: 'bot', type: 'text', text: 'Har mahine kitna bacha lete ho?' });
        setCurrentStep(2);
      }, 600);
    } 
    else if (currentStep === 2) {
      updateProfile('savings', reply);
      setTimeout(() => {
        addMessage({ sender: 'bot', type: 'text', text: 'Koi goal hai?' });
        setCurrentStep(3);
      }, 600);
    }
    else if (currentStep === 3) {
      updateProfile('goal', reply);
      setTimeout(() => {
        addMessage({ 
          sender: 'bot', 
          type: 'trust_card',
          income: userProfile.income || 'N/A',
          savings: userProfile.savings || 'N/A', 
          goal: reply 
        });
        setCurrentStep(4);
      }, 600);
    }
    else if (currentStep === 4) {
      setTimeout(() => {
        addMessage({ sender: 'bot', type: 'text', text: 'Aaj kya karna hai' });
        addMessage({ sender: 'bot', type: 'action_cards' });
        setCurrentStep(5);
      }, 600);
    }
  };

  // Ensure this is globally disabled natively if CLOSED
  if (!isOpen) {
    return ReactDOM.createPortal(
      <div 
        onClick={toggleAssistant}
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#0a9a73',
          color: 'white',
          padding: '14px',
          borderRadius: '50%',
          boxShadow: '0 8px 30px rgba(0,168,132,0.4)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'transform 0.2s'
        }}
      >
        <Sparkles size={16} color="#fde047" style={{ position: 'absolute', top: '4px', right: '4px' }} />
        <MessageCircle size={28} />
      </div>,
      document.body
    );
  }

  const getProgress = () => {
    if (currentStep <= 1) return '33%';
    if (currentStep === 2) return '66%';
    return '100%';
  };

  const getStepText = () => {
    if (currentStep === 1) return 'Step 1/3';
    if (currentStep === 2) return 'Step 2/3';
    if (currentStep >= 3) return 'Step 3/3';
    return '';
  };

  return ReactDOM.createPortal(
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      bottom: 0, 
      width: '100%', 
      height: '100%', 
      background: theme === 'dark' ? '#0b141a' : '#e5ddd5', 
      zIndex: 10000, 
      display: 'flex', 
      flexDirection: 'column', 
      fontFamily: 'sans-serif' 
    }}>
      
      {/* WhatsApp Header */}
      <div style={{ 
        background: theme === 'dark' ? '#202c33' : '#075e54', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '12px 16px', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)', 
        borderBottom: '1px solid var(--border-color)', 
        zIndex: 10 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0a9a73, #008f6f)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', position: 'relative' }}>
            <span style={{ fontSize: '20px' }}>😎</span>
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '12px', height: '12px', background: '#0a9a73', border: '2px solid #202c33', borderRadius: '50%' }}></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ margin: 0, color: '#f3f4f6', fontWeight: 600, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Financial Bhai <Sparkles size={14} color="#facc15" />
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <span style={{ color: '#00a884', fontSize: '12px' }}>online</span>
              {currentStep <= 3 && (
                <span style={{ color: '#9ca3af', fontSize: '10px', letterSpacing: '1px', background: '#1f2937', padding: '2px 6px', borderRadius: '4px' }}>{getStepText()}</span>
              )}
            </div>
          </div>
        </div>
        <button onClick={toggleAssistant} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', padding: '8px' }}>
          <X size={24} />
        </button>
      </div>

      {/* Progress Bar */}
      {currentStep <= 3 && (
        <div style={{ width: '100%', height: '4px', background: '#1f2937', zIndex: 10 }}>
          <div style={{ height: '100%', background: '#00a884', transition: 'width 0.5s ease', width: getProgress() }}></div>
        </div>
      )}

      {/* Chat Background Area */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '16px', 
        background: theme === 'dark' ? 'radial-gradient(circle at center, #111b21 0%, #0b141a 100%)' : '#e5ddd5', 
        display: 'flex', 
        flexDirection: 'column' 
      }}>
           {messages.map((msg, idx) => {
              if (msg.type === 'text') {
                return <WhatsappMessage key={idx} sender={msg.sender} text={msg.text} theme={theme} />;
              }
              
              if (msg.type === 'trust_card') {
                return (
                  <WhatsappMessage key={idx} sender="bot" theme={theme}>
                     <div style={{ background: theme === 'dark' ? '#111b21' : '#ffffff', border: '1px solid rgba(75,85,99,0.3)', borderRadius: '8px', padding: '12px', marginTop: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '240px', boxSizing: 'border-box' }}>
                        <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: theme === 'dark' ? '#e5e7eb' : '#0f172a', marginBottom: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '4px' }}>Samajh gaya bhai 👇</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: theme === 'dark' ? '#9ca3af' : '#475569' }}>Income:</span>
                            <span style={{ color: '#00a884', fontWeight: 'bold' }}>{msg.income}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#9ca3af' }}>Savings:</span>
                            <span style={{ color: '#a78bfa', fontWeight: 'bold' }}>{msg.savings}/month</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#9ca3af' }}>Goal:</span>
                            <span style={{ color: '#facc15', fontWeight: 'bold' }}>{msg.goal}</span>
                          </div>
                        </div>
                     </div>
                  </WhatsappMessage>
                );
              }

              if (msg.type === 'action_cards') {
                const actionData = [
                  { id: 'stocks', amount: '500->', type: 'stocks', risk: 'Risky', color: '#f87171', border: '#7f1d1d', bg: '#111b21', kyu: 'Shares ka growth fast hota hai.', link: '/stock', state: { name: 'Reliance Ind', symbol: 'RELIANCE' } },
                  { id: 'mf', amount: '₹2000', type: 'Mutual Fund (Low Risk)', risk: 'Safe', color: '#10b981', border: '#064e3b', bg: '#111b21', kyu: 'Mutual fund stable hai', link: '/mutual-funds', state: null },
                  { id: 'gold', amount: '₹1000', type: 'Gold ETF', risk: 'Medium', color: '#facc15', border: '#78350f', bg: '#111b21', kyu: 'Gold safety ke liye', link: '/stock', state: { name: 'Gold ETF', symbol: 'GOLDETF' } },
                  { id: 'save', amount: '₹2000', type: 'Keep in Savings', risk: 'Safe', color: '#60a5fa', border: '#1e3a8a', bg: '#111b21', kyu: 'Cash flexibility ke liye', link: '/finance', state: null }
                ];
                
                return (
                  <WhatsappMessage key={idx} sender="bot" theme={theme}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '260px' }}>
                        {actionData.map(card => (
                           <div key={card.id} style={{ padding: '12px', borderRadius: '12px', border: `1px solid var(--border-color)`, background: theme === 'dark' ? card.bg : '#ffffff', position: 'relative', boxSizing: 'border-box' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                                <span style={{ margin: 0, fontWeight: 'bold', fontSize: '18px', color: '#f3f4f6' }}>{card.amount}</span>
                                <span style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', padding: '2px 6px', borderRadius: '4px', border: `1px solid ${card.border}`, color: card.color }}>
                                  {card.risk}
                                </span>
                              </div>
                              <p style={{ margin: 0, fontSize: '13px', color: '#d1d5db', marginBottom: '8px', fontWeight: 500 }}>{card.type}</p>
                              
                              <button 
                                onClick={() => setExpandedCard(expandedCard === card.id ? null : card.id)}
                                style={{ background: 'none', border: 'none', padding: 0, fontSize: '11px', fontWeight: 600, color: '#00a884', display: 'flex', alignItems: 'center', marginBottom: '8px', cursor: 'pointer' }}
                              >
                                Yeh kyu? <ChevronRight size={12} style={{ marginLeft: '2px', transform: expandedCard === card.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
                              </button>
                              
                              {expandedCard === card.id && (
                                <div style={{ fontSize: '12px', color: '#e5e7eb', background: '#202c33', padding: '10px', borderRadius: '8px', marginBottom: '8px', border: '1px solid #374151', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }}>
                                  {card.kyu}
                                </div>
                              )}
                              
                              <button 
                                onClick={() => { toggleAssistant(); navigate(card.link, { state: card.state }) }}
                                style={{ width: '100%', background: '#00a884', color: 'white', border: 'none', fontSize: '12px', fontWeight: 'bold', padding: '8px 0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                              >
                                Do this now <ChevronRight size={14} style={{ marginLeft: '4px', color: 'white' }}/>
                              </button>
                           </div>
                        ))}
                     </div>
                  </WhatsappMessage>
                );
              }
              return null;
           })}
           <div ref={bottomRef} style={{ height: '16px' }}></div>
      </div>

      {/* Input / Quick Replies Area */}
      <div style={{ background: '#202c33', padding: '8px 12px 24px 12px', borderTop: '1px solid #1f2937', zIndex: 10 }}>
        
        {/* Quick Replies */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          {currentStep === 1 && ['₹30K', '₹50K', '₹1 Lakh+'].map(opt => (
            <button key={opt} onClick={() => executeUserReply(opt)} style={{ background: '#111b21', color: '#00a884', border: '1px solid #374151', padding: '6px 12px', borderRadius: '16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
              {opt}
            </button>
          ))}
          {currentStep === 2 && ['₹5K', '₹10K', '₹20K+'].map(opt => (
            <button key={opt} onClick={() => executeUserReply(opt)} style={{ background: '#111b21', color: '#00a884', border: '1px solid #374151', padding: '6px 12px', borderRadius: '16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
              {opt}
            </button>
          ))}
          {currentStep === 3 && ['iPhone 📱', 'Trip ✈️', 'Car 🚗', 'Future 💰'].map(opt => (
            <button key={opt} onClick={() => executeUserReply(opt)} style={{ background: '#111b21', color: '#00a884', border: '1px solid #374151', padding: '6px 12px', borderRadius: '16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
              {opt}
            </button>
          ))}
          {currentStep === 4 && (
            <button onClick={() => executeUserReply('Plan banaun?')} style={{ background: '#00a884', color: 'white', border: 'none', boxShadow: '0 4px 15px rgba(0,168,132,0.3)', padding: '10px 16px', borderRadius: '24px', fontSize: '14px', fontWeight: 'bold', width: '100%', marginBottom: '4px', cursor: 'pointer' }}>
              Plan banaun?
            </button>
          )}
        </div>

        {/* Text Field */}
        <form onSubmit={handleSendText} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Type a message" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={currentStep > 3 && currentStep !== 1 && currentStep !== 2}
            style={{ flex: 1, background: '#2a3942', color: '#f3f4f6', padding: '12px 16px', borderRadius: '24px', fontSize: '14px', border: '1px solid transparent', outline: 'none' }}
          />
          <button type="submit" disabled={!inputText || (currentStep > 3 && currentStep !== 1 && currentStep !== 2)} style={{ background: '#00a884', color: 'white', border: 'none', padding: '12px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Send size={18} style={{ transform: 'translateX(-1px) translateY(1px)' }} />
          </button>
        </form>
      </div>

    </div>,
    document.body
  );
}
