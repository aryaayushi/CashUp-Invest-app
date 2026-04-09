import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function ChatMessage({ sender, text, children }) {
  const isBot = sender === 'bot';
  
  return (
    <div className={`flex-col ${isBot ? 'align-start' : 'align-end'}`} style={{ width: '100%', marginBottom: '12px' }}>
      <div className={`chat-bubble ${isBot ? 'bot' : 'user'}`}>
        {text && <p style={{ margin: 0 }}>{text}</p>}
        {children}
        <div style={{ 
          fontSize: '10px', 
          opacity: 0.7, 
          textAlign: 'right', 
          marginTop: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '4px'
        }}>
          Now {!isBot && <CheckCircle2 size={10} />}
        </div>
      </div>
    </div>
  );
}
