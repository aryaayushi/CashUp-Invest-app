import React, { useState } from 'react';
import { Search, QrCode, User, ChevronRight, TrendingUp, Calendar, Megaphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import DashboardHeader from './DashboardHeader';
import AIChatDrawer from '../../components/Assistant/AIChatDrawer';

export default function Dashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  
  const [activeChip, setActiveChip] = useState('Explore');

  const indices = [
    { name: 'NIFTY 50', value: '24,194.50', change: '-27.40', percent: '(0.11%)', isPositive: false },
    { name: 'BANK NIFTY', value: '52,191.50', change: '-16.00', percent: '(0.03%)', isPositive: false },
    { name: 'SENSEX', value: '79,485.10', change: '+120.40', percent: '(0.15%)', isPositive: true },
  ];

  const chips = ['Explore', 'Holdings', 'ETF', 'Mutual Funds', 'Gold'];

  const mostBought = [
    { name: 'Apple', symbol: 'AAPL', price: '173.50', change: '+2.40', percent: '(1.40%)', isPositive: true, color: '#3b82f6', initial: 'A' },
    { name: 'Zomato', symbol: 'ZOMATO', price: '280.11', change: '+6.80', percent: '(2.49%)', isPositive: true, color: '#ef4444', initial: 'Z' },
    { name: 'Swiggy', symbol: 'SWIGGY', price: '461.90', change: '+31.20', percent: '(7.24%)', isPositive: true, color: '#f59e0b', initial: 'S' },
    { name: 'Tesla', symbol: 'TSLA', price: '198.20', change: '-4.50', percent: '(2.22%)', isPositive: false, color: '#8b5cf6', initial: 'T' }
  ];

  const holdingsList = [
    { name: 'Advance Metering...', shares: 100, price: '8,200.00', isPositive: false },
    { name: 'Coal India', shares: 50, price: '8,200.00', isPositive: true },
    { name: 'Infosys', shares: 100, price: '8,200.00', isPositive: false },
    { name: 'McLeod Russel', shares: 100, price: '8,200.00', isPositive: false }
  ];

  const tools = [
    { name: 'F&O', icon: '📈' },
    { name: 'Events', icon: '📅' },
    { name: 'IPO', icon: '📢', badge: '3' },
    { name: 'All Stocks', icon: '🔍' }
  ];

  return (
    <div className="flex-col" style={{ paddingBottom: '90px', height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      
      <DashboardHeader />

      <AIChatDrawer />

      <div style={{ padding: '0 20px' }}>
        
        {/* Indices Sliding Window */}
        <div className="flex-row gap-3" style={{ overflowX: 'auto', paddingBottom: '12px', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none', scrollbarWidth: 'none', margin: '4px -20px 12px 0', paddingLeft: '20px' }}>
          {indices.map(idx => (
            <div key={idx.name} className="flex-col justify-center" style={{ minWidth: '160px', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-card)' }}>
              <span className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{idx.name}</span>
              <div className="flex-row align-center gap-2" style={{ marginTop: '4px' }}>
                <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{idx.value}</span>
                <span className="text-small" style={{ color: idx.isPositive ? 'var(--success)' : 'var(--danger)', fontSize: '11px' }}>
                  {idx.change} {idx.percent}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Chips */}
        <div className="flex-row gap-2" style={{ overflowX: 'auto', paddingBottom: '16px', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none', scrollbarWidth: 'none', margin: '0 -20px 16px 0', paddingLeft: '20px' }}>
          {chips.map((chip, i) => (
            <div 
              key={chip} 
              onClick={() => {
                if (chip === 'Mutual Funds') {
                  navigate('/mutual-funds');
                } else {
                  setActiveChip(chip);
                }
              }}
              style={{ padding: '6px 16px', borderRadius: '20px', border: activeChip === chip ? '1px solid var(--text-primary)' : '1px solid var(--border-color)', background: activeChip === chip ? 'var(--text-primary)' : 'var(--bg-card)', color: activeChip === chip ? 'var(--bg-primary)' : 'var(--text-secondary)', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap', cursor: 'pointer' }}
            >
              {chip}
            </div>
          ))}
        </div>

        {/* Explore View */}
        {activeChip === 'Explore' && (
          <div className="animate-fade-in">
            <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
              <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>Most bought on TradeSense</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
              {mostBought.map(stock => (
                <div key={stock.symbol} onClick={() => navigate('/stock', { state: { name: stock.name, symbol: stock.symbol, currentPrice: parseFloat(stock.price), initial: stock.initial, color: stock.color } })} className="flex-col justify-between" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', cursor: 'pointer', minHeight: '130px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: stock.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '18px', marginBottom: '12px' }}>
                    {stock.initial}
                  </div>
                  <div className="flex-col gap-1">
                    <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{stock.name}</span>
                    <span className="text-body" style={{ color: 'var(--text-primary)' }}>₹{stock.price}</span>
                    <span className="text-small" style={{ color: stock.isPositive ? '#00d09c' : '#eb5b3c', fontWeight: 500 }}>
                      {stock.change} {stock.percent}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
              <h2 className="text-h2" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>Product & Tools</h2>
            </div>
            <div className="flex-row justify-between" style={{ marginBottom: '32px' }}>
              {[
                { label: 'F&O', icon: <TrendingUp size={24} color="#8b5cf6" />, route: '/fno' },
                { label: 'Events', icon: <Calendar size={24} color="#3b82f6" />, route: '/events' },
                { label: 'IPO', icon: <Megaphone size={24} color="#ec4899" />, badge: '3', route: '/ipo' },
                { label: 'All Stocks', icon: <Search size={24} color="#8b5cf6" />, route: '/stock-list' }
              ].map(item => (
                <div key={item.label} onClick={() => navigate(item.route)} className="flex-col align-center gap-2 hover-target" style={{ cursor: 'pointer', position: 'relative' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {item.icon}
                  </div>
                  {item.badge && (
                    <div style={{ position: 'absolute', top: '-6px', right: '-2px', background: '#00d09c', color: 'white', fontSize: '10px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '10px', border: '2px solid var(--bg-primary)', zIndex: 2 }}>
                      {item.badge}
                    </div>
                  )}
                  <span className="text-small" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Holdings View */}
        {activeChip === 'Holdings' && (
          <div className="flex-col animate-fade-in pt-2">
            <div className="glass-panel flex-col" style={{ padding: '20px', borderRadius: '16px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
              <div className="flex-row align-center gap-1" style={{ marginBottom: '4px' }}>
                <span className="text-small" style={{ color: 'var(--text-secondary)', fontWeight: 'bold', letterSpacing: '0.5px' }}>ZERODHA (15)</span>
                <ChevronRight size={14} color="var(--text-secondary)" />
              </div>
              <h1 style={{ fontSize: '32px', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '20px' }}>₹26,60,22,014</h1>
              
              <div className="flex-row justify-between align-center" style={{ marginBottom: '8px' }}>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>1D returns</span>
                <span className="text-body" style={{ color: '#eb5b3c', fontWeight: 600 }}>-₹77,516 (1.12%)</span>
              </div>
              <div className="flex-row justify-between align-center">
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Last refreshed</span>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>9:00 PM, 23 Apr</span>
              </div>
            </div>

            <div className="flex-row justify-between align-center" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Sort ≡</span>
              <span className="text-small" style={{ color: 'var(--text-secondary)' }}>&lt; &gt; Current</span>
            </div>

            <div className="flex-col gap-0">
              {holdingsList.map((hold, idx) => (
                <div key={idx} className="flex-row justify-between align-center" style={{ padding: '16px 0', borderBottom: '1px solid rgba(150,150,150,0.1)' }}>
                  <div className="flex-col" style={{ flex: 1 }}>
                    <span className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{hold.name}</span>
                    <span className="text-small" style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{hold.shares} shares</span>
                  </div>
                  <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                     <svg width="60" height="20" viewBox="0 0 60 20">
                       <polyline points="0,15 10,12 20,18 30,8 40,14 50,5 60,10" fill="none" stroke={hold.isPositive ? '#00d09c' : '#eb5b3c'} strokeWidth="1.5" />
                     </svg>
                  </div>
                  <div className="flex-col align-end" style={{ flex: 1 }}>
                    <span className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹{hold.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ETF & Gold View */}
        {(activeChip === 'ETF' || activeChip === 'Gold') && (
          <div className="animate-fade-in" style={{ padding: '20px 0', textAlign: 'center' }}>
            <span className="text-body" style={{ color: 'var(--text-secondary)' }}>No active {activeChip} investments found.</span>
          </div>
        )}

      </div>
    </div>
  );
}
