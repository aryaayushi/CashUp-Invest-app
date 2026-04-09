import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';

export default function StockList() {
  const navigate = useNavigate();

  const allStocks = [
    { name: 'Apple', symbol: 'AAPL', price: '173.50', change: '+2.40', percent: '(1.40%)', isPositive: true, color: '#3b82f6', initial: 'A' },
    { name: 'Zomato', symbol: 'ZOMATO', price: '280.11', change: '+6.80', percent: '(2.49%)', isPositive: true, color: '#ef4444', initial: 'Z' },
    { name: 'Swiggy', symbol: 'SWIGGY', price: '461.90', change: '+31.20', percent: '(7.24%)', isPositive: true, color: '#f59e0b', initial: 'S' },
    { name: 'Tesla', symbol: 'TSLA', price: '198.20', change: '-4.50', percent: '(2.22%)', isPositive: false, color: '#8b5cf6', initial: 'T' },
    { name: 'Triveni Turbine', symbol: 'TRIVENI', price: '154.20', change: '+2.10', percent: '(1.38%)', isPositive: true, color: '#10b981', initial: 'T' },
    { name: 'Infosys', symbol: 'INFY', price: '1430.50', change: '-12.40', percent: '(0.85%)', isPositive: false, color: '#3b82f6', initial: 'I' },
    { name: 'HDFC Bank', symbol: 'HDFCBANK', price: '1520.00', change: '+18.50', percent: '(1.23%)', isPositive: true, color: '#ef4444', initial: 'H' },
    { name: 'Reliance', symbol: 'RELIANCE', price: '2940.30', change: '+45.20', percent: '(1.56%)', isPositive: true, color: '#3b82f6', initial: 'R' }
  ];

  return (
    <div className="flex-col" style={{ height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      <div className="flex-row justify-between align-center shadow-sm" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-primary)', zIndex: 10 }}>
        <div className="flex-row align-center gap-3">
          <ChevronLeft size={24} color="var(--text-primary)" onClick={() => navigate(-1)} style={{ cursor: 'pointer' }} />
          <h1 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>All Stocks</h1>
        </div>
        <Search size={22} color="var(--text-primary)" />
      </div>

      <div className="flex-col gap-0">
        {allStocks.map(stock => (
          <div 
            key={stock.symbol} 
            onClick={() => navigate('/stock', { state: { name: stock.name, symbol: stock.symbol, currentPrice: parseFloat(stock.price), initial: stock.initial, color: stock.color } })} 
            className="flex-row justify-between align-center hover-target" 
            style={{ padding: '16px 20px', borderBottom: '1px solid rgba(150,150,150,0.1)', cursor: 'pointer' }}
          >
            <div className="flex-row gap-3 align-center">
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: stock.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                {stock.initial}
              </div>
              <div className="flex-col">
                <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{stock.name}</span>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{stock.symbol}</span>
              </div>
            </div>
            <div className="flex-col align-end">
              <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>₹{stock.price}</span>
              <span className="text-small" style={{ color: stock.isPositive ? '#00d09c' : '#eb5b3c', fontWeight: 500 }}>
                {stock.change} {stock.percent}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
