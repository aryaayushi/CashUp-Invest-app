import React, { useEffect, useRef, useState } from 'react';
import { createChart } from 'lightweight-charts';
import { Maximize2, Zap, AlertTriangle, Crosshair, ChevronRight, Info } from 'lucide-react';

export default function ChartTab({ symbol = 'AAPL' }) {
  const chartContainerRef = useRef();
  const [timeframe, setTimeframe] = useState('1M');
  const [highlightExpanded, setHighlightExpanded] = useState(false);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: { background: { type: 'solid', color: 'transparent' }, textColor: 'var(--text-secondary)' },
      grid: { vertLines: { color: 'rgba(150, 150, 150, 0.05)' }, horzLines: { color: 'rgba(150, 150, 150, 0.05)' } },
      width: chartContainerRef.current.clientWidth,
      height: 280,
      timeScale: { borderColor: 'rgba(150, 150, 150, 0.2)' },
      rightPriceScale: { borderColor: 'rgba(150, 150, 150, 0.2)' },
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: '#00d09c',
      downColor: '#eb5b3c',
      borderVisible: false,
      wickUpColor: '#00d09c',
      wickDownColor: '#eb5b3c'
    });

    // Generate accurate-looking OHLC data
    const data = [];
    let basePrice = 150;
    const now = new Date();
    // Recharts uses T- dates, lightweight uses YYYY-MM-DD
    for (let i = 60; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const time = date.toISOString().split('T')[0];
      
      const open = basePrice + (Math.random() - 0.5) * 4;
      const close = open + (Math.random() - 0.5) * 8;
      const high = Math.max(open, close) + Math.random() * 3;
      const low = Math.min(open, close) - Math.random() * 3;
      
      data.push({ time, open, high, low, close });
      basePrice = close;
    }
    
    candleSeries.setData(data);
    chart.timeScale().fitContent();

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [timeframe, symbol]);

  return (
    <div className="flex-col gap-4" style={{ height: '100%', paddingBottom: '24px' }}>
      {/* Container for the real Lightweight Chart */}
      <div className="glass-panel" style={{ height: '280px', position: 'relative', overflow: 'hidden', padding: '0', borderRadius: '12px' }}>
        <div ref={chartContainerRef} style={{ width: '100%', height: '100%' }} />
        
        {/* Highlight Zone Interactive Overlay from Section 7 */}
        <div 
          onClick={() => setHighlightExpanded(!highlightExpanded)}
          style={{ position: 'absolute', top: '15%', left: '10%', width: '80%', background: 'rgba(239, 68, 68, 0.1)', border: '1px dashed var(--danger)', borderRadius: '8px', padding: '8px', display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'all 0.2s', zIndex: 10, backdropFilter: 'blur(2px)' }}
        >
          <div className="flex-row justify-between align-center">
            <span className="text-small" style={{ color: 'var(--danger)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}><AlertTriangle size={14}/> Resistance Zone</span>
            <ChevronRight size={16} color="var(--danger)" style={{ transform: highlightExpanded ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'all 0.2s' }} />
          </div>
          
          {highlightExpanded && (
            <div className="animate-fade-in" style={{ marginTop: '8px' }}>
              <ul style={{ margin: 0, paddingLeft: '16px', color: 'white' }} className="text-small">
                <li>Price has reacted here 3 times</li>
                <li style={{ marginTop: '4px' }}>Break above with volume may change structure</li>
                <li style={{ marginTop: '4px', color: 'var(--warning)' }}>Failure here increases rejection risk</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="flex-row gap-3 mt-2">
        <div className="glass-panel flex-1 flex-col justify-center align-center" style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '12px', background: 'var(--bg-card)' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Volume Profile</span>
          <span className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>High (3.2M)</span>
        </div>
        <div className="glass-panel flex-1 flex-col justify-center align-center" style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '12px', background: 'var(--bg-card)' }}>
          <span className="text-small" style={{ color: 'var(--text-secondary)' }}>RSI (14)</span>
          <span className="text-body" style={{ color: 'var(--warning)', fontWeight: 600 }}>68 (Near OB)</span>
        </div>
      </div>
      
    </div>
  );
}
