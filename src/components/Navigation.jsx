import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Briefcase, BookOpen, Bot, PieChart } from 'lucide-react';
import { useAssistant } from '../context/AssistantContext';
import { useTheme } from '../context/ThemeContext';

export default function Navigation() {
  const { openAssistant } = useAssistant();
  const { theme } = useTheme();

  const navItems = [
    { name: 'Stocks', path: '/dashboard', icon: <Home size={24} /> },
    { name: 'Search', path: '/search', icon: <Search size={24} /> },
    { name: 'Assistant', path: '#', icon: <Bot size={28} style={{ color: 'var(--primary)' }} />, special: true, onClick: () => openAssistant() },
    { name: 'Finance', path: '/finance', icon: <PieChart size={24} /> },
    { name: 'Portfolio', path: '/portfolio', icon: <Briefcase size={24} /> },
    { name: 'Learn', path: '/learn', icon: <BookOpen size={24} /> },
  ];

  return (
    <nav style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '84px',
      backgroundColor: 'var(--bg-card)',
      borderTop: '1px solid var(--border-color)',
      zIndex: 100
    }}>
      <div className="flex-row justify-between" style={{ width: '100%', padding: '0 16px', height: '100%' }}>
        {navItems.map((item, idx) => (
          item.onClick ? (
            <div 
              key={idx}
              onClick={item.onClick}
              style={{ 
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: '56px',
                color: 'var(--text-secondary)',
                cursor: 'pointer'
              }}
            >
               <div 
                style={{
                   background: 'var(--bg-card)',
                   borderRadius: '50%',
                   padding: '12px',
                   marginTop: '-40px',
                   border: '1px solid var(--border-color)',
                   boxShadow: theme === 'dark' ? '0 -4px 15px rgba(0,0,0,0.6)' : '0 -4px 15px rgba(0,0,0,0.1)',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center'
                }}
              >
                {item.icon}
              </div>
              <span className="text-small" style={{ fontSize: '11px', marginTop: '6px', fontWeight: 600 }}>
                {item.name}
              </span>
            </div>
          ) : (
            <NavLink 
              key={idx} 
              to={item.path}
              className={({ isActive }) => `${isActive && !item.special ? 'active-nav' : ''}`}
              style={({ isActive }) => ({ 
                textDecoration: 'none', 
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: '56px',
                color: (isActive && !item.special) ? 'var(--primary)' : 'var(--text-secondary)'
              })}
            >
              {item.icon}
              <span className="text-small" style={{ fontSize: '11px', marginTop: '6px', fontWeight: 600 }}>
                {item.name}
              </span>
            </NavLink>
          )
        ))}
      </div>
    </nav>
  );
}
