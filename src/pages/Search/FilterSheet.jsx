import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function FilterSheet({ isOpen, onClose, filters, setFilters, applyFilters }) {
  if (!isOpen) return null;

  const toggleFilter = (category, value) => {
    setFilters(prev => {
      const current = prev[category] || [];
      if (current.includes(value)) {
        return { ...prev, [category]: current.filter(v => v !== value) };
      } else {
        return { ...prev, [category]: [...current, value] };
      }
    });
  };

  const clearAll = () => {
    setFilters({ marketCap: [], riskLevel: [], returnPotential: [], sector: [], priceRange: [0, 5000] });
  };

  const handlePriceChange = (e) => {
    setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], parseInt(e.target.value)] }));
  };

  return (
    <>
      <div 
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 100
        }}
        onClick={onClose}
      />
      <div 
        className="animate-slide-up"
        style={{
          position: 'fixed',
          bottom: '70px',
          left: 0, right: 0,
          background: 'var(--bg-card)',
          borderTopLeftRadius: '24px',
          borderTopRightRadius: '24px',
          padding: '24px',
          zIndex: 101,
          maxHeight: '80vh',
          overflowY: 'auto'
        }}
      >
        <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
          <h2 className="text-h2">Filters</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <div className="flex-col gap-4">
          {/* Market Cap */}
          <div>
            <h3 className="text-body" style={{ fontWeight: 600, marginBottom: '8px' }}>Market Cap</h3>
            <div className="flex-row gap-2 flex-wrap">
              {['Large Cap', 'Mid Cap', 'Small Cap'].map(cap => (
                <button 
                  key={cap}
                  className={`btn-secondary ${filters.marketCap?.includes(cap) ? 'active' : ''}`}
                  onClick={() => toggleFilter('marketCap', cap)}
                  style={filters.marketCap?.includes(cap) ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
                >
                  {cap}
                </button>
              ))}
            </div>
          </div>

          {/* Risk Level */}
          <div>
            <h3 className="text-body" style={{ fontWeight: 600, marginBottom: '8px' }}>Risk Level</h3>
            <div className="flex-row gap-2 flex-wrap">
              {['Low Risk', 'Medium Risk', 'High Risk'].map(risk => (
                <button 
                  key={risk}
                  className={`btn-secondary ${filters.riskLevel?.includes(risk) ? 'active' : ''}`}
                  onClick={() => toggleFilter('riskLevel', risk)}
                  style={filters.riskLevel?.includes(risk) ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
                >
                  {risk}
                </button>
              ))}
            </div>
          </div>

          {/* Return Potential */}
          <div>
            <h3 className="text-body" style={{ fontWeight: 600, marginBottom: '8px' }}>Return Potential</h3>
            <div className="flex-row gap-2 flex-wrap">
              {['Stable', 'Moderate', 'High Growth'].map(rp => (
                <button 
                  key={rp}
                  className={`btn-secondary ${filters.returnPotential?.includes(rp) ? 'active' : ''}`}
                  onClick={() => toggleFilter('returnPotential', rp)}
                  style={filters.returnPotential?.includes(rp) ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
                >
                  {rp}
                </button>
              ))}
            </div>
          </div>

          {/* Sector */}
          <div>
            <h3 className="text-body" style={{ fontWeight: 600, marginBottom: '8px' }}>Sector</h3>
            <div className="flex-row gap-2 flex-wrap">
              {['Banking', 'IT', 'Pharma', 'Energy', 'Automobile', 'FMCG'].map(sector => (
                <button 
                  key={sector}
                  className={`btn-secondary ${filters.sector?.includes(sector) ? 'active' : ''}`}
                  onClick={() => toggleFilter('sector', sector)}
                  style={filters.sector?.includes(sector) ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
                >
                  {sector}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex-row justify-between align-center" style={{ marginBottom: '8px' }}>
              <h3 className="text-body" style={{ fontWeight: 600 }}>Max Price</h3>
              <span className="text-small">₹{filters.priceRange?.[1] || 5000}</span>
            </div>
            <input 
              type="range" 
              min="100" 
              max="5000" 
              step="100"
              value={filters.priceRange?.[1] || 5000}
              onChange={handlePriceChange}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
          </div>
        </div>

        <div className="flex-row gap-2" style={{ marginTop: '24px' }}>
          <button className="btn-secondary" onClick={clearAll} style={{ flex: 1 }}>Clear All</button>
          <button className="btn-primary" onClick={applyFilters} style={{ flex: 1 }}>Apply Filters</button>
        </div>
      </div>
    </>
  );
}
