import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { useAssistant } from '../../context/AssistantContext';
import ChatMessage from './ChatMessage';
import PlanCard from './PlanCard';

export default function AIChatDrawer() {
  const { 
    isOpen, 
    closeAssistant, 
    messages, 
    addMessage, 
    currentStep, 
    setCurrentStep, 
    userProfile, 
    updateProfile, 
    plan, 
    generatePlan,
    resetChat
  } = useAssistant();
  
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      startChat();
    }
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [isOpen]);

  const startChat = () => {
    setIsTyping(true);
    setTimeout(() => {
      addMessage({ sender: 'bot', text: 'Bhai, kitna kama lete ho mahine ka? 💸' });
      setCurrentStep(1);
      setIsTyping(false);
    }, 1000);
  };

  const handleSend = (text) => {
    const messageText = text || inputText;
    if (!messageText.trim()) return;

    addMessage({ sender: 'user', text: messageText });
    setInputText('');
    processResponse(messageText);
  };

  const processResponse = (text) => {
    setIsTyping(true);
    
    setTimeout(() => {
      if (currentStep === 1) {
        updateProfile('income', text);
        addMessage({ sender: 'bot', text: 'Har mahine kitna kharcha ho jata hai? 🧾' });
        setCurrentStep(2);
      } else if (currentStep === 2) {
        updateProfile('expenses', text);
        addMessage({ sender: 'bot', text: 'Savings ya investment chal raha hai kya?' });
        setCurrentStep(3);
      } else if (currentStep === 3) {
        updateProfile('savings', text);
        addMessage({ sender: 'bot', text: 'Koi goal hai? (Car 🚗, Ghar 🏠, Travel 🌍)' });
        setCurrentStep(4);
      } else if (currentStep === 4) {
        updateProfile('goal', text);
        addMessage({ sender: 'bot', text: 'Risk kitna le sakte ho? (Low / Medium / High)' });
        setCurrentStep(5);
      } else if (currentStep === 5) {
        updateProfile('risk', text);
        addMessage({ sender: 'bot', text: 'Plan bana du kya? 📊' });
        setCurrentStep(6);
      } else if (currentStep === 6) {
        if (text.toLowerCase().includes('yes') || text.includes('haan') || text.includes('bana')) {
          const newPlan = generatePlan();
          if (newPlan) {
            addMessage({ sender: 'bot', text: 'Bhai, yeh raha tera customized plan! Check kar lo:' });
            addMessage({ sender: 'bot', type: 'plan', data: newPlan });
          } else {
            addMessage({ sender: 'bot', text: 'Bhai, expenses income se zyada hain. Thoda savings badhao pehle!' });
          }
        } else {
          addMessage({ sender: 'bot', text: 'Theek hai bhai, jab mann kare tab batana.' });
        }
        setCurrentStep(7);
      }
      setIsTyping(false);
    }, 1500);
  };

  const getProgress = () => {
    if (currentStep >= 6) return 100;
    return (currentStep / 5) * 100;
  };

  return (
    <>
      <div 
        className={`drawer-overlay ${isOpen ? 'visible' : ''}`} 
        onClick={closeAssistant}
      />
      <div className={`chat-drawer ${isOpen ? 'drawer-open' : ''}`}>
        {/* Header */}
        <div style={{ 
          padding: '16px 20px', 
          borderBottom: '1px solid var(--border-color)', 
          background: 'var(--bg-card)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div className="flex-row gap-2">
            <div style={{ 
              width: '32px', height: '32px', borderRadius: '50%', 
              background: 'linear-gradient(135deg, var(--primary), var(--accent))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
            }}>
              🤖
            </div>
            <div className="flex-col">
              <span style={{ fontWeight: 600, fontSize: '15px' }}>AI Financial Assistant</span>
              <span style={{ fontSize: '11px', color: 'var(--success)' }}>Online</span>
            </div>
          </div>
          <button 
            onClick={closeAssistant}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ width: '100%', height: '3px', background: 'var(--border-color)' }}>
          <div style={{ 
            height: '100%', 
            background: 'var(--primary)', 
            width: `${getProgress()}%`,
            transition: 'width 0.3s ease'
          }} />
        </div>

        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-col" 
          style={{ 
            flex: 1, 
            padding: '20px', 
            overflowY: 'auto',
            background: 'var(--bg-primary)'
          }}
        >
          {messages.map((msg, idx) => {
            if (msg.type === 'plan') {
              return (
                <div key={idx} className="flex-col gap-2" style={{ width: '100%', marginBottom: '16px' }}>
                  {msg.data.allocation.map((item, i) => (
                    <PlanCard key={i} item={item} />
                  ))}
                </div>
              );
            }
            return <ChatMessage key={idx} sender={msg.sender} text={msg.text} />;
          })}
          
          {isTyping && (
            <div className="typing-indicator">
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          )}
        </div>

        {/* Quick Replies */}
        <div style={{ padding: '0 20px 10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {currentStep === 5 && ['Low', 'Medium', 'High'].map(risk => (
            <button key={risk} className="quick-reply-btn" onClick={() => handleSend(risk)}>
              {risk}
            </button>
          ))}
          {currentStep === 6 && ['Yes, bana do! ✅', 'Nahi, abhi nahi'].map(opt => (
            <button key={opt} className="quick-reply-btn" onClick={() => handleSend(opt)}>
              {opt}
            </button>
          ))}
          {currentStep === 7 && (
            <button className="quick-reply-btn" onClick={resetChat}>
              Reset Chat 🔄
            </button>
          )}
        </div>

        {/* Input Area */}
        <div style={{ 
          padding: '16px 20px 24px', 
          background: 'var(--bg-card)', 
          borderTop: '1px solid var(--border-color)' 
        }}>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
          >
            <input 
              ref={inputRef}
              type="text" 
              className="input-base"
              placeholder="Type a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{ paddingRight: '50px', fontSize: '14px' }}
            />
            <button 
              type="submit"
              style={{ 
                position: 'absolute', right: '8px', 
                background: inputText ? 'var(--primary)' : 'transparent',
                color: inputText ? 'white' : 'var(--text-secondary)',
                border: 'none', width: '36px', height: '36px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s'
              }}
              disabled={!inputText}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
