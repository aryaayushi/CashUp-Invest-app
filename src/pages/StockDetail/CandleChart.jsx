import React, { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

export default function CandleChart() {
  const chartContainerRef = useRef();

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: { background: { type: 'solid', color: 'transparent' }, textColor: 'var(--text-secondary)' },
      grid: { vertLines: { color: 'rgba(150, 150, 150, 0.05)' }, horzLines: { color: 'rgba(150, 150, 150, 0.05)' } },
      width: chartContainerRef.current.clientWidth,
      height: 280,
      timeScale: { borderColor: 'rgba(150, 150, 150, 0.2)', fixLeftEdge: true, fixRightEdge: true },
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
    for (let i = 60; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const time = date.toISOString().split('T')[0];
      
      const open = basePrice + (Math.random() - 0.5) * 4;
      const close = open + (Math.random() - 0.5) * 8;
      const high = Math.max(open, close) + Math.random() * 3 + 0.1;
      const low = Math.min(open, close) - Math.random() * 3 - 0.1;
      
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
  }, []);

  return (
    <div style={{ width: '100%', height: '100%' }} ref={chartContainerRef} />
  );
}
