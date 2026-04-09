import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FilterSheet from './FilterSheet';
import { MOCK_STOCKS } from '../../utils/mockStocks';

export default function Discovery() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({ marketCap: [], riskLevel: [], returnPotential: [], sector: [], priceRange: [0, 5000] });
  const [aiMode, setAiMode] = useState(false);

  // Filter application
  const displayStocks = useMemo(() => {
    let result = MOCK_STOCKS;
    
    if (query) {
       result = result.filter(s => s.name.toLowerCase().includes(query.toLowerCase()) || s.symbol.toLowerCase().includes(query.toLowerCase()));
    }
    
    if (aiMode) {
       // Mock AI Logic: Find low risk, high score, stable companies
       result = result.filter(s => s.aiScore >= 7.5).sort((a, b) => b.aiScore - a.aiScore);
    } else {
       if (filters.marketCap?.length > 0) result = result.filter(s => filters.marketCap.includes(s.marketCap));
       if (filters.riskLevel?.length > 0) result = result.filter(s => filters.riskLevel.includes(s.riskLevel));
       if (filters.returnPotential?.length > 0) result = result.filter(s => filters.returnPotential.includes(s.returnPotential));
       if (filters.sector?.length > 0) result = result.filter(s => filters.sector.includes(s.sector));
       if (filters.priceRange?.[1] && filters.priceRange[1] < 5000) result = result.filter(s => s.price <= filters.priceRange[1]);
    }
    
    return result;
  }, [query, filters, aiMode]);

  return (
    <div className="flex-col gap-4" style={{ paddingBottom: '90px' }}>
      <h1 className="text-h1">Discovery</h1>
      
      {/* Search Input Box */}
      <div className="flex-row gap-2 align-center">
        <div style={{ position: 'relative', flex: 1 }}>
          <div style={{ position: 'absolute', left: '16px', top: '14px', zIndex: 10 }}>
            <Search size={20} color="var(--text-secondary)" />
          </div>
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-base" 
            placeholder="Search stocks, mutual funds..." 
            style={{ paddingLeft: '44px', width: '100%', boxSizing: 'border-box' }}
          />
        </div>
        <button 
          className="glass-panel" 
          style={{ padding: '14px', border: 'none', background: 'var(--bg-card)', cursor: 'pointer', borderRadius: '12px' }}
          onClick={() => setIsFilterOpen(true)}
        >
          <Filter size={20} color={Object.values(filters).some(x => Array.isArray(x) ? x.length > 0 : Array.isArray(x) && x < 5000) ? "var(--primary)" : "var(--text-secondary)"} />
        </button>
      </div>

      <div className="flex-row justify-between align-center" style={{ marginTop: '8px' }}>
        <h2 className="text-h2" style={{ fontSize: '18px' }}>
          {aiMode ? "✨ Recommended for You" : "All Stocks"} <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>({displayStocks.length})</span>
        </h2>
        <button 
          className="btn-primary" 
          style={{ 
            width: 'auto', 
            padding: '8px 16px', 
            fontSize: '14px', 
            background: aiMode ? 'var(--primary)' : 'var(--bg-primary)', 
            color: aiMode ? '#fff' : 'var(--primary)',
            border: aiMode ? 'none' : '1px solid var(--primary-glow)',
            boxShadow: aiMode ? '0 0 10px var(--primary-glow)' : 'none'
          }}
          onClick={() => {
            setAiMode(!aiMode);
            // Optionally clear human filters when enabling AI mode
            if (!aiMode) setQuery('');
          }}
        >
          {aiMode ? "Disable ✨" : "✨ AI Suggest"}
        </button>
      </div>

      <div className="flex-col gap-3">
        {displayStocks.map((stock) => (
          <div 
            key={stock.id} 
            className="glass-panel flex-row justify-between align-center" 
            style={{ padding: '16px', cursor: 'pointer', transition: 'transform 0.2s' }}
            onClick={() => navigate('/stock', { state: { stock } })}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div className="flex-col gap-1">
              <span className="text-h2" style={{ color: 'white', fontSize: '16px' }}>{stock.symbol}</span>
              <span className="text-small">{stock.name}</span>
              <div className="flex-row gap-2 flex-wrap" style={{ marginTop: '6px' }}>
                <span className="text-small" style={{ background: 'var(--bg-primary)', padding: '2px 8px', borderRadius: '4px' }}>{stock.marketCap}</span>
                {aiMode && (
                  <span className="text-small" style={{ 
                    background: stock.riskLevel === 'Low Risk' ? 'rgba(0,200,83,0.15)' : 'rgba(255,171,0,0.15)', 
                    color: stock.riskLevel === 'Low Risk' ? 'var(--success)' : 'var(--warning)', 
                    padding: '2px 8px', 
                    borderRadius: '4px',
                    fontWeight: 600
                  }}>
                    {stock.riskLevel === 'Low Risk' ? 'Low Risk' : 'High Growth'} • Score: {stock.aiScore}/10
                  </span>
                )}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="text-h2" style={{ color: 'white', fontSize: '16px' }}>₹{stock.price.toFixed(2)}</span>
              <span className="text-small block" style={{ color: stock.change >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
              </span>
            </div>
          </div>
        ))}
        {displayStocks.length === 0 && (
          <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No stocks found matching your criteria.
          </div>
        )}
      </div>

      <FilterSheet 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
        filters={filters} 
        setFilters={setFilters} 
        applyFilters={() => setIsFilterOpen(false)}
      />
    </div>
  );
}
