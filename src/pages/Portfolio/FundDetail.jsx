import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Info, Search, Share2, Sparkles, AlertTriangle, TrendingUp, User, Bookmark } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

export default function FundDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const fund = location.state || { 
    name: 'Quant Small Cap Fund', 
    type: 'Equity Small Cap', 
    cagr: '42.50%', 
    color: '#00d09c',
    returns: { '1Y': '45.2%', '3Y': '35.4%', '5Y': '28.9%' },
    expenseRatio: '0.75%',
    manager: 'Sanjeev Sharma',
    description: 'Invests predominantly in small cap companies with high growth potential.',
    whoShouldInvest: 'Investors seeking high returns over a long-term horizon (5+ years) and who can tolerate high market volatility.',
    pros: ['Very high return potential', 'Excellent stock picking'],
    cons: ['High volatility during market corrections', 'Not suitable for short term'],
    risk: 'High'
  };

  const [activeTab, setActiveTab] = useState('Overview');

  // Chart States
  const [navTimeframe, setNavTimeframe] = useState('1Y');
  const [sipAmount, setSipAmount] = useState(5000);
  const [sipYears, setSipYears] = useState(5);

  const navData = useMemo(() => {
    const pts = navTimeframe === '1M' ? 30 : navTimeframe === '6M' ? 30 : navTimeframe === '1Y' ? 12 : navTimeframe === '3Y' ? 36 : navTimeframe === '5Y' ? 60 : 120;
    const data = [];
    let val = 100;
    for(let i=0; i<pts; i++) {
        val += (Math.random() - 0.4) * 2.5;
        data.push({ date: `T${i}`, nav: parseFloat(val.toFixed(2)) });
    }
    return data;
  }, [navTimeframe]);

  const sipData = useMemo(() => {
    const rate = parseFloat(fund.returns?.['3Y']) || 12; // Use 3Y returns or 12%
    const months = sipYears * 12;
    const monthlyRate = rate / 12 / 100;
    const fv = sipAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const invested = sipAmount * months;
    return { invested, fv, profit: fv - invested };
  }, [sipAmount, sipYears, fund.returns]);

  return (
    <div className="flex-col" style={{ paddingBottom: '90px', height: '100%', overflowY: 'auto', background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="flex-row justify-between align-center" style={{ padding: '16px 20px', position: 'sticky', top: 0, background: 'var(--bg-primary)', zIndex: 10 }}>
        <ChevronLeft size={24} color="var(--text-primary)" onClick={() => navigate(-1)} style={{ cursor: 'pointer' }} />
        <div className="flex-row gap-4">
          <Search size={22} color="var(--text-primary)" />
          <Share2 size={22} color="var(--text-primary)" />
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Fund Title & Badges */}
        <div className="flex-row gap-3 align-center" style={{ marginBottom: '12px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: fund.color || 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '20px' }}>
            {fund.name.charAt(0)}
          </div>
          <div className="flex-col">
            <h1 className="text-h2" style={{ fontSize: '22px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '1.2' }}>{fund.name}</h1>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{fund.type}</span>
          </div>
        </div>
        
        {/* CAGR and NAV */}
        <div className="flex-row gap-6 align-center" style={{ marginBottom: '24px' }}>
          <div className="flex-col">
            <span className="text-body" style={{ color: '#00d09c', fontSize: '24px', fontWeight: 700 }}>{fund.returns?.['3Y'] || fund.cagr}</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>3Y Annualised</span>
          </div>
          <div className="flex-col">
            <span className="text-body" style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 700 }}>₹{navData[navData.length-1].nav}</span>
            <span className="text-small" style={{ color: 'var(--text-secondary)' }}>NAV • Live</span>
          </div>
        </div>

        {/* Horizontal Tabs similar to Image 2 */}
        <div className="flex-row gap-6 align-center shadow-sm" style={{ borderBottom: '1px solid var(--border-color)', marginBottom: '24px', overflowX: 'auto', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
           {['Overview', 'News', 'Events', 'AI Assistant'].map(tab => (
             <div 
               key={tab} 
               onClick={() => setActiveTab(tab)}
               style={{ 
                 position: 'relative',
                 padding: '12px 4px', 
                 cursor: 'pointer', 
                 color: activeTab === tab ? (tab === 'AI Assistant' ? '#10b981' : 'var(--text-primary)') : 'var(--text-secondary)',
                 fontWeight: activeTab === tab ? 700 : 600,
                 fontSize: '15px',
                 whiteSpace: 'nowrap',
                 display: 'flex',
                 alignItems: 'center',
                 gap: '4px'
               }}
             >
               {tab} {tab === 'AI Assistant' && <span style={{ fontSize: '14px' }}>⭐</span>}
               {activeTab === tab && (
                 <div style={{ position: 'absolute', bottom: '-1px', left: 0, right: 0, height: '3px', borderRadius: '3px 3px 0 0', backgroundColor: tab === 'AI Assistant' ? '#10b981' : 'var(--primary)' }} />
               )}
             </div>
           ))}
        </div>

        {/* AI Assistant Dedicated Tab */}
        {activeTab === 'AI Assistant' && (
          <div className="animate-fade-in flex-col gap-4 mb-4">
             <div className="glass-panel" style={{ padding: '20px', borderRadius: '12px', border: '1px solid #10b981', background: 'rgba(16, 185, 129, 0.05)' }}>
               <h3 className="text-body flex-row gap-2 align-center" style={{ color: '#10b981', marginBottom: '12px', fontSize: '18px', fontWeight: 600 }}>
                 <Sparkles size={20} /> AI Properties & Insights
               </h3>
               <p className="text-small" style={{ lineHeight: '1.6', fontSize: '14px', color: 'var(--text-primary)', marginBottom: '16px' }}>
                 {fund.name} exhibits very strong fundamental structures. With a <strong>{fund.risk || 'High'} risk</strong> profile and a historically stable CAGR of <strong>{fund.returns?.['3Y'] || fund.cagr}</strong>, it aligns perfectly within the <strong>{fund.type}</strong> growth category.
               </p>
               
               <div className="flex-col gap-3 border-t border-gray-800 pt-4">
                 <h4 className="text-small font-semibold text-gray-300">Why should you invest?</h4>
                 {['Strong potential over 3+ years', 'Better than 80% peers in alpha generation'].map((p, i) => (
                   <div key={`ip-${i}`} className="flex-row gap-2 align-start">
                     <TrendingUp size={16} color="#10b981" style={{ marginTop: '2px' }}/>
                     <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{p}</span>
                   </div>
                 ))}
               </div>

               <div className="flex-col gap-3 border-t border-gray-800 pt-4 mt-4">
                 <h4 className="text-small font-semibold text-gray-300">Risks to consider</h4>
                 {['Prone to high market turbulence', 'Needs minimum 5-year lock-in patience'].map((c, i) => (
                   <div key={`ic-${i}`} className="flex-row gap-2 align-start">
                     <AlertTriangle size={16} color="var(--danger)" style={{ marginTop: '2px' }}/>
                     <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{c}</span>
                   </div>
                 ))}
               </div>
               
             </div>
          </div>
        )}

        {/* Normal Overview Content */}
        {activeTab !== 'AI Assistant' && (
          <div className="animate-fade-in flex-col gap-4">

        {/* NAV Growth Chart */}
        <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
            <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
                <h3 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>NAV Growth</h3>
                <div className="flex-row gap-1 bg-gray-900 border border-gray-800 p-1 rounded-lg">
                    {['1M', '6M', '1Y', '3Y', '5Y', 'MAX'].map(tf => (
                        <button
                            key={tf}
                            onClick={() => setNavTimeframe(tf)}
                            style={{ background: navTimeframe === tf ? 'var(--primary)' : 'transparent', color: navTimeframe === tf ? '#fff' : 'var(--text-secondary)', border: 'none', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: navTimeframe === tf ? 600 : 500, transition: 'all 0.2s' }}
                        >
                            {tf}
                        </button>
                    ))}
                </div>
            </div>
            <div style={{ width: '100%', height: '200px' }}>
                <ResponsiveContainer>
                    <AreaChart data={navData}>
                        <defs>
                            <linearGradient id="colorNav" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={fund.color || '#00d09c'} stopOpacity={0.4} />
                                <stop offset="95%" stopColor={fund.color || '#00d09c'} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="date" hide />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff' }} 
                          itemStyle={{ color: '#00d09c' }}
                          formatter={(value) => [`₹${value}`, "NAV"]}
                          labelFormatter={() => ""}
                        />
                        <Area type="monotone" dataKey="nav" stroke={fund.color || '#00d09c'} strokeWidth={2.5} fillOpacity={1} fill="url(#colorNav)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* SIP Calculator Snippet */}
        <div className="glass-panel" style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '24px', background: 'var(--bg-card)' }}>
            <h3 className="text-body flex align-center gap-2" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>
              <TrendingUp size={18} color="var(--primary)" />
              SIP Growth Calculator
            </h3>
            
            <div className="flex-col gap-5" style={{ marginBottom: '24px' }}>
                <div className="flex-row justify-between align-center">
                    <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Monthly Investment</span>
                    <div style={{ background: 'var(--bg-primary)', padding: '6px 12px', borderRadius: '6px', fontWeight: 600, color: 'var(--text-primary)' }}>₹{sipAmount.toLocaleString()}</div>
                </div>
                <input type="range" min="500" max="100000" step="500" value={sipAmount} onChange={e => setSipAmount(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--primary)' }} />
                
                <div className="flex-row justify-between align-center">
                    <span className="text-small" style={{ color: 'var(--text-secondary)' }}>Duration</span>
                    <div style={{ background: 'var(--bg-primary)', padding: '6px 12px', borderRadius: '6px', fontWeight: 600, color: 'var(--text-primary)' }}>{sipYears} Years</div>
                </div>
                <input type="range" min="1" max="30" step="1" value={sipYears} onChange={e => setSipYears(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--primary)' }} />
            </div>

            <div className="flex-row gap-4 align-end border-t border-gray-800 pt-4" style={{ marginTop: '8px' }}>
                <div style={{ flex: 1, height: '140px' }}>
                    <ResponsiveContainer>
                        <BarChart data={[ { name: 'Invested', val: sipData.invested, fill: '#6366f1' }, { name: 'Estimated', val: sipData.fv, fill: '#00d09c' } ]}>
                            <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff' }} formatter={(val) => `₹${Math.round(val).toLocaleString()}`} />
                            <Bar dataKey="val" radius={[6,6,0,0]} barSize={35} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex-col justify-center" style={{ flex: 1, paddingBottom: '12px' }}>
                    <span className="text-small" style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>Estimated Value</span>
                    <span className="text-h2" style={{ color: '#00d09c', fontWeight: 700, fontSize: '24px', lineHeight: 1.1 }}>₹{Math.round(sipData.fv).toLocaleString()}</span>
                    
                    <div className="mt-3 flex-col gap-1">
                      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Total Invested: <strong className="text-gray-300">₹{sipData.invested.toLocaleString()}</strong></span>
                      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Est. Returns: <strong className="text-green-400">₹{Math.round(sipData.profit).toLocaleString()}</strong></span>
                    </div>
                </div>
            </div>
        </div>

        {/* Comparison Chart */}
        <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
            <h3 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Performance vs Category Avg</h3>
            <div style={{ width: '100%', height: '220px' }}>
                <ResponsiveContainer>
                    <BarChart data={[
                        { name: '1Y', Fund: parseFloat(fund.returns?.['1Y'] || 20), Target: parseFloat(fund.returns?.['1Y'] || 20) - 4.5 },
                        { name: '3Y', Fund: parseFloat(fund.returns?.['3Y'] || 15), Target: parseFloat(fund.returns?.['3Y'] || 15) - 3.8 },
                        { name: '5Y', Fund: parseFloat(fund.returns?.['5Y'] || 12), Target: parseFloat(fund.returns?.['5Y'] || 12) - 2.2 }
                    ]}>
                        <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis hide domain={[0, 'dataMax + 10']} />
                        <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff' }} formatter={(val) => `${val}%`} />
                        <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }} iconType="circle" />
                        <Bar dataKey="Fund" fill={fund.color || '#6366f1'} radius={[4,4,0,0]} barSize={24} name={fund.name} />
                        <Bar dataKey="Target" fill="#374151" radius={[4,4,0,0]} barSize={24} name="Category Avg" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Complete Journey Details */}
        {fund.description && (
          <div style={{ marginBottom: '24px' }}>
            <h3 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>About {fund.name}</h3>
            <p className="text-small" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{fund.description}</p>
          </div>
        )}

        {fund.returns && (
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
            <h3 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Historical Returns</h3>
            <div className="flex-row justify-between text-center">
              <div className="flex-col">
                <span className="text-small text-secondary mb-1">1 Year</span>
                <span className="text-body text-success" style={{ fontWeight: 600 }}>{fund.returns['1Y']}</span>
              </div>
              <div className="flex-col">
                <span className="text-small text-secondary mb-1">3 Years</span>
                <span className="text-body text-success" style={{ fontWeight: 600 }}>{fund.returns['3Y']}</span>
              </div>
              <div className="flex-col">
                <span className="text-small text-secondary mb-1">5 Years</span>
                <span className="text-body text-success" style={{ fontWeight: 600 }}>{fund.returns['5Y']}</span>
              </div>
            </div>
          </div>
        )}

        {(fund.expenseRatio || fund.manager) && (
           <div className="flex-row gap-3" style={{ marginBottom: '24px' }}>
              <div className="glass-panel w-full" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', flex: 1 }}>
                <span className="text-small text-secondary block mb-1">Expense Ratio</span>
                <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{fund.expenseRatio}</span>
              </div>
              <div className="glass-panel w-full" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', flex: 1 }}>
                <span className="text-small text-secondary block mb-1">Fund Manager</span>
                <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{fund.manager}</span>
              </div>
           </div>
        )}

        {(fund.pros || fund.cons) && (
          <div style={{ marginBottom: '24px' }}>
            <h3 className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>Pros & Cons</h3>
            <div className="flex-col gap-2">
              {fund.pros?.map((p, i) => (
                <div key={`p-${i}`} className="flex-row gap-2 align-start">
                  <TrendingUp size={16} color="var(--success)" style={{ marginTop: '2px' }}/>
                  <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{p}</span>
                </div>
              ))}
              {fund.cons?.map((c, i) => (
                <div key={`c-${i}`} className="flex-row gap-2 align-start">
                  <AlertTriangle size={16} color="var(--danger)" style={{ marginTop: '2px' }}/>
                  <span className="text-small" style={{ color: 'var(--text-secondary)' }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        )}

          </div>
        )}

      </div>

      {/* Sticky Bottom Actions */}
      <div className="flex-row gap-3 shadow-lg" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '16px 20px', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)', zIndex: 10 }}>
        <button 
          className="btn" 
          onClick={() => navigate('/fund-invest', { state: { ...fund, mode: 'Onetime' } })}
          style={{ flex: 1, padding: '16px', borderRadius: '8px', background: 'var(--bg-card-hover)', border: '1px solid var(--text-primary)', color: 'var(--text-primary)', fontWeight: 600, fontSize: '16px' }}
        >
          One Time
        </button>
        <button 
          className="btn" 
          onClick={() => navigate('/fund-invest', { state: { ...fund, mode: 'SIP' } })}
          style={{ flex: 1, padding: '16px', borderRadius: '8px', background: '#00d09c', border: 'none', color: '#fff', fontWeight: 600, fontSize: '16px' }}
        >
          Start SIP
        </button>
      </div>
    </div>
  );
}
