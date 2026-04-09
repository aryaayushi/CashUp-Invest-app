import React, { useState, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, YAxis, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { ArrowLeft, AlarmClock, Bookmark, Search, Calendar, ChevronRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import OverviewTab from './OverviewTab';
import EventsTab from './EventsTab';
import AITab from './AITab';
import { ShieldAlert, Target, Activity, Sparkles } from 'lucide-react';

const Candle = (props) => {
  const { x, width, y, height, payload } = props;
  const isGrowing = payload.close >= payload.open;
  const color = isGrowing ? '#00d09c' : '#eb5b3c';
  
  const highLowRange = payload.high - payload.low;
  const wickCenter = x + width / 2;
  
  const openOffset = highLowRange === 0 ? 0 : ((payload.high - payload.open) / highLowRange) * height;
  const closeOffset = highLowRange === 0 ? 0 : ((payload.high - payload.close) / highLowRange) * height;
  
  const bodyTop = Math.min(openOffset, closeOffset);
  const bodyHeight = Math.abs(openOffset - closeOffset);
  
  return (
    <g stroke={color} fill={color} strokeWidth="1.5">
      <line x1={wickCenter} y1={y} x2={wickCenter} y2={y + height} />
      <rect x={x} y={y + bodyTop} width={width} height={Math.max(bodyHeight, 2)} />
    </g>
  );
};

export default function StockDetail() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [timeframe, setTimeframe] = useState('1D');
  const [chartType, setChartType] = useState('line');
  const [showAiPrediction, setShowAiPrediction] = useState(false);
  const [aiPredictionHorizon, setAiPredictionHorizon] = useState('1D');
  const navigate = useNavigate();
  const location = useLocation();
  
  // Handle different navigation payload structures
  const passedStock = location.state?.stock || (location.state?.name ? location.state : null);
  
  const defaultStock = { 
    name: 'Triveni Turbine', 
    symbol: 'TRIVENI', 
    price: 154.20, 
    currentPrice: 154.20,
    change: 1.52,
    changePercent: 1.52,
    initial: 'T', 
    color: '#8b5cf6',
    peRatio: 28.4,
    marketCap: 'Mid Cap',
    high52Week: 199.62,
    low52Week: 155.98
  };

  const rawChange = passedStock?.change !== undefined ? parseFloat(passedStock.change) : defaultStock.change;
  
  const stockInfo = passedStock ? {
    ...defaultStock,
    ...passedStock,
    price: passedStock.currentPrice || passedStock.price || defaultStock.price,
    change: rawChange,
    changePercent: passedStock.percent ? parseFloat(passedStock.percent.replace(/[^0-9.-]/g, '')) : (rawChange / (passedStock.currentPrice - rawChange) * 100) || defaultStock.changePercent
  } : defaultStock;

  // ensure currentPrice is set if missing
  if (!stockInfo.currentPrice) stockInfo.currentPrice = stockInfo.price;

  const chartData = useMemo(() => {
    let points = 30;
    if (timeframe === '1W') points = 7;
    if (timeframe === '1M') points = 30;
    if (timeframe === '1Y') points = 52;
    
    const data = [];
    let price = stockInfo.currentPrice * 0.8; 
    for (let i = 0; i < points; i++) {
        const open = price;
        price = price + (Math.random() - 0.4) * 5;
        const close = price;
        const high = Math.max(open, close) + Math.random() * 3 + 0.1;
        const low = Math.min(open, close) - Math.random() * 3 - 0.1;
        
        data.push({ 
          time: `T+${i}`, 
          price: Number(price.toFixed(2)),
          open: Number(open.toFixed(2)),
          close: Number(close.toFixed(2)),
          high: Number(high.toFixed(2)),
          low: Number(low.toFixed(2)),
          range: [Number(low.toFixed(2)), Number(high.toFixed(2))]
        });
    }
    
    // Set final known state
    const lastOpen = price;
    const lastClose = stockInfo.currentPrice;
    data.push({ 
      time: 'Now', 
      price: lastClose,
      open: lastOpen,
      close: lastClose,
      predicted: lastClose, // hook the prediction line to current price
      high: Math.max(lastOpen, lastClose) + 0.5,
      low: Math.min(lastOpen, lastClose) - 0.5,
      range: [Math.min(lastOpen, lastClose) - 0.5, Math.max(lastOpen, lastClose) + 0.5]
    });

    if (showAiPrediction) {
      let pDate = lastClose;
      let trendMult = stockInfo.change >= 0 ? 1 : -1; 
      const steps = aiPredictionHorizon === '1D' ? 5 : 10;
      for (let k = 1; k <= steps; k++) {
         pDate += (Math.random() * 2.5) * trendMult + (Math.random() - 0.5);
         data.push({
           time: `+${k}H`,
           predicted: Number(pDate.toFixed(2))
         });
      }
    }
    
    return data;
  }, [timeframe, stockInfo.currentPrice, showAiPrediction, aiPredictionHorizon]);

  const isPositive = chartData.length > 0 && chartData[chartData.length - 1].price >= chartData[0].price;
  const chartColor = isPositive ? '#00d09c' : '#eb5b3c';

  return (
    <div className="flex-col" style={{ paddingBottom: '90px', height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      
      {/* Sticky Header */}
      <div className="flex-row justify-between align-center" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-primary)', zIndex: 10 }}>
        <ArrowLeft size={24} color="var(--text-primary)" onClick={() => navigate(-1)} style={{ cursor: 'pointer' }} />
        <div className="flex-row gap-4">
          <AlarmClock size={22} color="var(--text-primary)" />
          <Bookmark size={22} color="var(--text-primary)" />
          <Search size={22} color="var(--text-primary)" />
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Stock Title */}
        <div className="flex-row gap-2 align-center" style={{ marginBottom: '8px' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: stockInfo.color || 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '12px' }}>
            {stockInfo.initial || stockInfo.name.charAt(0)}
          </div>
          <h1 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{stockInfo.name}</h1>
        </div>

        {/* Price Section */}
        <div className="flex-col" style={{ marginBottom: '8px' }}>
          <span style={{ fontSize: '32px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
            ₹{stockInfo.price.toFixed(2)}
          </span>
          <span className="text-small" style={{ color: stockInfo.change >= 0 ? '#00d09c' : '#eb5b3c', fontWeight: 500, marginTop: '4px' }}>
            {stockInfo.change >= 0 ? '+' : ''}{parseFloat(stockInfo.change).toFixed(2)} ({stockInfo.change >= 0 ? '+' : ''}{parseFloat(stockInfo.changePercent).toFixed(2)}%) <span style={{ color: 'var(--text-secondary)' }}>1D</span>
          </span>
        </div>
        
        {/* Ask AI Button */}
        <button 
          className="btn-primary" 
          style={{ width: '100%', padding: '10px 16px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid var(--primary)', color: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '12px', fontSize: '15px' }}
          onClick={() => { /* open AI assistant panel - handled globally or by context later */
            window.dispatchEvent(new CustomEvent('open-ai-assistant', { detail: { context: stockInfo } }));
          }}
        >
          ✨ Ask AI about this stock
        </button>

        {/* Chart Section with visible X & Y Axis */}
        <div style={{ height: '280px', width: '100%', marginTop: '24px', position: 'relative', paddingLeft: '10px' }}>
          <ResponsiveContainer width="100%" height={280}>
            {chartType === 'line' ? (
              <LineChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150,150,150,0.1)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} minTickGap={30} />
                <YAxis domain={['dataMin', 'dataMax']} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} orientation="right" />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', border: 'none', borderRadius: '8px', color: 'var(--text-primary)' }}
                  labelStyle={{ display: 'none' }}
                  itemStyle={{ color: chartColor, fontWeight: 'bold' }}
                  animationDuration={200}
                />
                <Line 
                  type="linear" 
                  dataKey="price" 
                  stroke={chartColor} 
                  strokeWidth={2} 
                  dot={false} 
                  isAnimationActive={true} 
                  animationDuration={800} 
                  animationEasing="ease-in-out" 
                />
                {showAiPrediction && (
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#8b5cf6" 
                    strokeWidth={2.5} 
                    strokeDasharray="5 5" 
                    dot={false} 
                    isAnimationActive={true} 
                    animationDuration={800} 
                  />
                )}
              </LineChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150,150,150,0.1)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} minTickGap={30} />
                <YAxis domain={['dataMin', 'dataMax']} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} orientation="right" />
                <Bar dataKey="range" shape={<Candle />} isAnimationActive={true} animationDuration={800} />
                {showAiPrediction && (
                  <LineChart data={chartData} style={{ pointerEvents: 'none' }}>
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#8b5cf6" 
                      strokeWidth={2.5} 
                      strokeDasharray="5 5" 
                      dot={false} 
                    />
                  </LineChart>
                )}
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Timeframe selector */}
        <div className="flex-row justify-between align-center" style={{ padding: '16px 20px', borderBottom: '1px dashed var(--border-color)' }}>
          <span className="text-small" style={{ color: '#00d09c', fontWeight: 'bold' }}>NSE</span>
          <div className="flex-row gap-2">
            {['1D', '1W', '1M', '1Y', '5Y', 'ALL'].map(tf => (
              <button 
                key={tf}
                onClick={() => setTimeframe(tf)}
                style={{
                  background: timeframe === tf ? 'var(--bg-card-hover)' : 'transparent',
                  border: timeframe === tf ? '1px solid var(--text-primary)' : '1px solid transparent',
                  borderRadius: '16px',
                  color: timeframe === tf ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '4px 10px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {tf}
              </button>
            ))}
          </div>
          <div style={{ cursor: 'pointer', color: chartType === 'candle' ? 'var(--text-primary)' : '#00d09c' }} onClick={() => setChartType(prev => prev === 'line' ? 'candle' : 'line')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3v18M15 3v18M6 8h6M6 16h6M12 6h6M12 14h6"/></svg>
          </div>
        </div>

        {/* AI Prediction Overlay Toggle & Panel */}
        <div className="flex-row justify-between align-center" style={{ marginTop: '16px', padding: '12px 16px', background: showAiPrediction ? 'rgba(139, 92, 246, 0.1)' : 'var(--bg-card)', borderRadius: '12px', border: showAiPrediction ? '1px solid rgba(139, 92, 246, 0.4)' : '1px solid var(--border-color)' }}>
           <div className="flex-row gap-3 align-center">
              <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '6px', borderRadius: '8px' }}><Sparkles size={18} color="#8b5cf6"/></div>
              <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>AI Line Prediction</span>
           </div>
           
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
             {showAiPrediction && (
               <div className="flex-row gap-1 bg-gray-900 border border-gray-800 p-1 rounded-lg">
                 <button onClick={() => setAiPredictionHorizon('1D')} style={{ background: aiPredictionHorizon === '1D' ? '#8b5cf6' : 'transparent', color: aiPredictionHorizon === '1D' ? '#fff' : 'var(--text-secondary)', padding: '2px 8px', borderRadius: '4px', border: 'none', fontSize: '11px', fontWeight: 'bold' }}>1D</button>
                 <button onClick={() => setAiPredictionHorizon('2D')} style={{ background: aiPredictionHorizon === '2D' ? '#8b5cf6' : 'transparent', color: aiPredictionHorizon === '2D' ? '#fff' : 'var(--text-secondary)', padding: '2px 8px', borderRadius: '4px', border: 'none', fontSize: '11px', fontWeight: 'bold' }}>2D</button>
               </div>
             )}
             <div onClick={() => setShowAiPrediction(!showAiPrediction)} style={{ width: '40px', height: '22px', background: showAiPrediction ? '#8b5cf6' : 'var(--border-color)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}>
                <div style={{ position: 'absolute', top: '2px', left: showAiPrediction ? '20px' : '2px', width: '18px', height: '18px', background: '#fff', borderRadius: '50%', transition: 'left 0.3s' }} />
             </div>
           </div>
        </div>

        {showAiPrediction && (
          <div className="glass-panel" style={{ marginTop: '16px', padding: '16px', borderRadius: '12px', border: '1px solid rgba(139, 92, 246, 0.3)', background: 'rgba(139, 92, 246, 0.05)' }}>
            <div className="flex-row justify-between align-center" style={{ marginBottom: '12px' }}>
              <span className="text-body" style={{ fontWeight: 600, color: '#8b5cf6' }}>AI Analyst Forecast</span>
              <span style={{ fontSize: '12px', color: stockInfo.change >= 0 ? '#10b981' : '#ef4444', fontWeight: 600, background: stockInfo.change >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', padding: '4px 8px', borderRadius: '4px' }}>Direction: {stockInfo.change >= 0 ? 'BULLISH 📈' : 'BEARISH 📉'}</span>
            </div>
            
            <p className="text-small" style={{ color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
              Stock is likely to go <strong>{stockInfo.change >= 0 ? 'UP' : 'DOWN'} {(Math.abs(stockInfo.changePercent) + 1.2).toFixed(2)}%</strong> in the next {aiPredictionHorizon === '1D' ? '24 hours' : '48 hours'}.
            </p>
            
            <div className="grid grid-cols-3 gap-2 text-center" style={{ marginBottom: '16px' }}>
              <div style={{ padding: '10px', background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                 <div className="text-xs text-secondary mb-1 flex justify-center items-center"><Target size={14} className="mr-1"/> Entry</div>
                 <div className="text-sm font-bold text-primary">₹{(stockInfo.price * 0.995).toFixed(2)}</div>
              </div>
              <div style={{ padding: '10px', background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                 <div className="text-xs text-secondary mb-1">Target</div>
                 <div className="text-sm font-bold text-success">₹{(stockInfo.price * (stockInfo.change >= 0 ? 1.02 : 0.98)).toFixed(2)}</div>
              </div>
              <div style={{ padding: '10px', background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                 <div className="text-xs text-secondary mb-1 flex justify-center items-center"><ShieldAlert size={14} className="text-danger mr-1"/> Stop Loss</div>
                 <div className="text-sm font-bold text-danger">₹{(stockInfo.price * (stockInfo.change >= 0 ? 0.98 : 1.02)).toFixed(2)}</div>
              </div>
            </div>
            
            <div style={{ padding: '12px', background: 'var(--bg-primary)', borderRadius: '8px', borderLeft: '3px solid #8b5cf6' }}>
               <span className="text-xs font-bold text-secondary flex items-center mb-1"><Activity size={14} className="mr-1"/> Technical Indicators Setup</span>
               <p className="text-xs text-secondary leading-relaxed">
                 {stockInfo.change >= 0 ? 'RSI indicates oversold conditions converging with a MACD bullish crossover. Volume breakout detected.' : 'RSI is overbought. Moving averages indicate approaching resistance zone with descending volume.'}
               </p>
               <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-800">
                  <span className="text-xs text-gray-500">Risk Score: <strong className={stockInfo.change >= 0 ? 'text-yellow-500' : 'text-red-500'}>{stockInfo.change >= 0 ? 'Moderate' : 'High'}</strong></span>
                  <span className="text-xs text-indigo-400 font-bold">78% Confidence</span>
               </div>
            </div>
          </div>
        )}

        {/* Create Stock SIP Card */}
        <div style={{ padding: '16px 20px' }}>
          <div className="glass-panel flex-row justify-between align-center" style={{ padding: '16px', border: '1px solid var(--border-color)', borderRadius: '12px', cursor: 'pointer' }}>
            <div className="flex-row gap-3 align-center">
              <div style={{ background: 'var(--bg-card-hover)', padding: '8px', borderRadius: '50%' }}>
                <Calendar size={18} color="var(--text-secondary)" />
              </div>
              <div className="flex-col">
                <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Create Stock SIP</span>
                <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Automate your investments in this stock</span>
              </div>
            </div>
            <ChevronRight size={18} color="var(--text-secondary)" />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex-row" style={{ borderBottom: '1px solid var(--border-color)', overflowX: 'auto', WebkitOverflowScrolling: 'touch', minHeight: '45px' }}>
          {['Overview', 'News', 'Events', 'AI Assistant ⭐'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab ? '2px solid #00d09c' : '2px solid transparent',
                color: activeTab === tab ? '#00d09c' : 'var(--text-primary)',
                padding: '12px 16px',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ padding: '16px 20px' }}>
          {activeTab === 'Overview' && <OverviewTab stock={stockInfo} />}
          {activeTab === 'Events' && <EventsTab />}
          {activeTab === 'AI Assistant ⭐' && <AITab stock={stockInfo} />}
          {activeTab === 'News' && (
            <div className="flex-col gap-4 animate-fade-in">
              {[
                { title: `${stockInfo.name} announces huge quarterly profit jump details.`, source: 'Mint', time: '2h ago' },
                { title: `Analysts upgrade ${stockInfo.name} target price by 15% following strategic acquisition.`, source: 'Economic Times', time: '5h ago' },
                { title: `${stockInfo.name} global expansion plans revealed at recent summit.`, source: 'Moneycontrol', time: '1d ago' }
              ].map((news, i) => (
                <div key={i} className="flex-col gap-1" style={{ borderBottom: '1px solid rgba(150,150,150,0.1)', paddingBottom: '12px' }}>
                  <span className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 500, lineHeight: '1.4' }}>{news.title}</span>
                  <div className="flex-row justify-between align-center">
                    <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{news.source}</span>
                    <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{news.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Fixed Buy/Sell Bottom Actions */}
      <div style={{ 
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        padding: '16px 20px', 
        paddingBottom: 'calc(16px + env(safe-area-inset-bottom, 0px))',
        background: 'var(--bg-primary)', 
        display: 'flex', 
        gap: '16px', 
        zIndex: 100, 
        borderTop: '1px solid var(--border-color)',
        boxShadow: '0 -4px 12px rgba(0,0,0,0.2)'
      }}>
        <button 
          onClick={() => navigate('/trade', { state: { action: 'SELL', stock: stockInfo } })}
          style={{ flex: 1, background: '#ef4444', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}
        >
          SELL
        </button>
        <button 
          onClick={() => navigate('/trade', { state: { action: 'BUY', stock: stockInfo } })}
          style={{ flex: 1, background: '#00d09c', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}
        >
          BUY
        </button>
      </div>

    </div>
  );
}
