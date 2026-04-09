import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { Check } from 'lucide-react';

export default function WatchlistSetup() {
  const navigate = useNavigate();
  const { updateProfile } = useUser();
  const [selectedItems, setSelectedItems] = useState([]);

  const options = [
    { category: 'Sectors', items: ['Technology', 'Healthcare', 'Energy', 'Finance'] },
    { category: 'Themes', items: ['AI & Robotics', 'Clean Energy', 'Metaverse', 'High Dividend'] },
    { category: 'Indexes', items: ['S&P 500', 'NASDAQ 100', 'Russell 2000'] }
  ];

  const handleToggle = (item) => {
    setSelectedItems(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const handleFinish = () => {
    updateProfile({ 
      followedSectors: selectedItems,
      isOnboardingComplete: true 
    });
    navigate('/dashboard');
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%', padding: '24px', overflowY: 'auto' }}>
      <div>
        <h1 className="text-h1">Personalize Feed</h1>
        <p className="text-subtitle" style={{ marginTop: '8px' }}>Select the sectors and themes you want to follow to build your initial watchlist.</p>
      </div>

      <div className="flex-col gap-4" style={{ flex: 1, paddingBottom: '32px' }}>
        {options.map(group => (
          <div key={group.category} className="flex-col gap-2">
            <h3 className="text-subtitle" style={{ color: 'white', marginTop: '8px' }}>{group.category}</h3>
            <div className="flex-row gap-2 flex-wrap">
              {group.items.map(item => {
                const isSelected = selectedItems.includes(item);
                return (
                  <button 
                    key={item}
                    onClick={() => handleToggle(item)}
                    style={{
                      background: isSelected ? 'var(--primary-glow)' : 'var(--bg-primary)',
                      border: isSelected ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                      color: isSelected ? 'white' : 'var(--text-secondary)',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.2s'
                    }}
                  >
                    {item}
                    {isSelected && <Check size={14} color="var(--primary)" />}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto' }}>
        <button className="btn-primary" onClick={handleFinish}>
          Complete Setup
        </button>
      </div>
    </div>
  );
}
