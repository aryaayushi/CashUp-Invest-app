import React, { useState, useMemo } from 'react';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, CreditCard, TrendingUp, ArrowUpRight, ArrowDownRight, Plus, Activity, Lightbulb } from 'lucide-react';


export default function ZorvynFinance() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [cashflowView, setCashflowView] = useState('Weekly');

  // Interactive State handling
  const [transactions, setTransactions] = useState([
    { id: 1, title: 'Salary Deposit', date: 'Oct 15, 2023', amount: 4500.00, type: 'income', category: 'Salary' },
    { id: 2, title: 'AWS Cloud Services', date: 'Oct 14, 2023', amount: 120.50, type: 'expense', category: 'Utilities' },
    { id: 3, title: 'Whole Foods Market', date: 'Oct 12, 2023', amount: 145.20, type: 'expense', category: 'Food' },
    { id: 4, title: 'Uber Ride', date: 'Oct 11, 2023', amount: 35.00, type: 'expense', category: 'Transport' },
    { id: 5, title: 'Dividend AAPL', date: 'Oct 10, 2023', amount: 84.50, type: 'income', category: 'Investment' }
  ]);

  const [newTx, setNewTx] = useState({ title: '', amount: '', type: 'expense' });

  // Dynamically calculate KPIs
  const { totalIncome, totalExpense } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(tx => {
      if(tx.type === 'income') income += tx.amount;
      if(tx.type === 'expense') expense += tx.amount;
    });
    return { totalIncome: income, totalExpense: expense };
  }, [transactions]);

  const totalBalance = totalIncome - totalExpense;

  // Generate dynamic spend categories for PieChart
  const spendAnalysis = useMemo(() => {
    const categories = { 'Housing': 0, 'Food': 0, 'Utilities': 0, 'Transport': 0, 'Investment': 0, 'Other': 0 };
    const colors = { 'Housing': '#3b82f6', 'Food': '#10b981', 'Utilities': '#8b5cf6', 'Transport': '#f59e0b', 'Investment': '#6366f1', 'Other': '#94a3b8' };
    transactions.forEach(tx => {
      if(tx.type === 'expense') {
        if(categories[tx.category] !== undefined) categories[tx.category] += tx.amount;
        else categories['Other'] += tx.amount;
      }
    });
    
    return Object.keys(categories)
      .filter(k => categories[k] > 0)
      .map(k => ({ name: k, value: categories[k], color: colors[k] }));
  }, [transactions]);

  const mockCashflowDaily = [
    { name: 'Mon', income: 400, expense: 240 },
    { name: 'Tue', income: 300, expense: 139 },
    { name: 'Wed', income: 200, expense: 980 },
    { name: 'Thu', income: parseFloat(totalIncome)*0.1, expense: parseFloat(totalExpense)*0.2 },
    { name: 'Fri', income: parseFloat(totalIncome)*0.2, expense: parseFloat(totalExpense)*0.4 },
    { name: 'Sat', income: 239, expense: 380 },
    { name: 'Sun', income: 349, expense: 430 },
  ];

  const mockCashflowWeekly = [
    { name: 'Week 1', income: 1400, expense: 800 },
    { name: 'Week 2', income: 1600, expense: 1100 },
    { name: 'Week 3', income: 1200, expense: 1500 },
    { name: 'Week 4', income: parseFloat(totalIncome)*0.4, expense: parseFloat(totalExpense)*0.6 },
  ];

  const mockCashflowMonthly = [
    { name: 'Jan', income: 2400, expense: 1800 },
    { name: 'Feb', income: 3100, expense: 2100 },
    { name: 'Mar', income: 2800, expense: 2600 },
    { name: 'Apr', income: 3500, expense: 2200 },
    { name: 'May', income: parseFloat(totalIncome)*1.2, expense: parseFloat(totalExpense)*1.1 },
    { name: 'Jun', income: parseFloat(totalIncome)*1.5, expense: parseFloat(totalExpense)*1.3 },
  ];

  const handleAddTx = () => {
    if(!newTx.title || !newTx.amount) return;
    const added = {
      id: Date.now(),
      title: newTx.title,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      amount: parseFloat(newTx.amount),
      type: newTx.type,
      category: newTx.type === 'expense' ? 'Other' : 'Salary'
    };
    setTransactions([added, ...transactions]);
    setShowAddModal(false);
    setNewTx({ title: '', amount: '', type: 'expense' });
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%', overflowY: 'auto', padding: '16px', paddingBottom: '90px' }}>
      
      {/* Dashboard Top Header */}
      <div className="flex-row justify-between align-center" style={{ marginBottom: '8px' }}>
        <div>
          <h1 className="text-h1" style={{ fontSize: '24px' }}>Your Financial Dashboard</h1>
          <p className="text-subtitle">Connected Financial Suite</p>
        </div>
        <button className="btn-primary flex-row gap-2" style={{ padding: '8px 16px', width: 'auto' }} onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> New
        </button>
      </div>

      {/* Internal Tab Navigation */}
      <div className="flex-row gap-4" style={{ borderBottom: '1px solid var(--border-color)', overflowX: 'auto', paddingTop: '6px', paddingBottom: '8px' }}>
        {['Overview', 'Transactions', 'Insights', 'Analytics'].map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)} 
            style={{ background: 'none', border: 'none', color: activeTab === tab ? 'var(--primary)' : 'var(--text-secondary)', fontWeight: activeTab === tab ? 700 : 500, fontSize: '14px', borderBottom: activeTab === tab ? '2px solid var(--primary)' : 'none', padding: '4px 0', marginTop: '2px', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div className="flex-col gap-4 animate-fade-in">
          {/* KPI Cards Row */}
          <div className="flex-row gap-3" style={{ overflowX: 'auto', paddingBottom: '8px', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
            
            {/* Total Balance */}
            <div className="glass-panel flex-col gap-2" style={{ minWidth: '180px', padding: '16px', borderLeft: '4px solid var(--primary)' }}>
              <div className="flex-row justify-between align-center">
                <span className="text-subtitle">Total Balance</span>
                <DollarSign size={20} color="var(--primary)" />
              </div>
              <h2 className="text-h1" style={{ fontSize: '28px', color: 'var(--text-primary)' }}>${totalBalance.toFixed(2)}</h2>
              <span className="text-small flex-row align-center gap-1" style={{ color: 'var(--success)' }}>
                <ArrowUpRight size={14} /> +20.1% vs last month
              </span>
            </div>

            {/* Total Income */}
            <div className="glass-panel flex-col gap-2" style={{ minWidth: '180px', padding: '16px', borderLeft: '4px solid var(--success)' }}>
              <div className="flex-row justify-between align-center">
                <span className="text-subtitle">Total Income</span>
                <TrendingUp size={20} color="var(--success)" />
              </div>
              <h2 className="text-h1" style={{ fontSize: '28px', color: 'var(--text-primary)' }}>+${totalIncome.toFixed(2)}</h2>
              <span className="text-small flex-row align-center gap-1" style={{ color: 'var(--success)' }}>
                <ArrowUpRight size={14} /> +10.5% vs last month
              </span>
            </div>

            {/* Total Expenses */}
            <div className="glass-panel flex-col gap-2" style={{ minWidth: '180px', padding: '16px', borderLeft: '4px solid var(--danger)' }}>
              <div className="flex-row justify-between align-center">
                <span className="text-subtitle">Total Spend</span>
                <CreditCard size={20} color="var(--danger)" />
              </div>
              <h2 className="text-h1" style={{ fontSize: '28px', color: 'var(--text-primary)' }}>-${totalExpense.toFixed(2)}</h2>
              <span className="text-small flex-row align-center gap-1" style={{ color: 'var(--danger)' }}>
                <ArrowDownRight size={14} /> -4.2% vs last month
              </span>
            </div>
          </div>

          <div className="flex-row gap-4" style={{ flexWrap: 'wrap' }}>
            {/* Spend Analysis Donut */}
            <div className="glass-panel flex-col gap-3" style={{ flex: '1 1 300px', padding: '16px' }}>
              <h2 className="text-h2" style={{ fontSize: '18px' }}>Spend Analysis</h2>
              {spendAnalysis.length > 0 ? (
                <div className="flex-row align-center justify-center" style={{ height: '200px' }}>
                  <div style={{ width: '50%', height: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={spendAnalysis} innerRadius={50} outerRadius={70} paddingAngle={2} dataKey="value" stroke="none">
                          {spendAnalysis.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-col gap-3" style={{ flex: 1, paddingLeft: '16px' }}>
                    {spendAnalysis.map(exp => (
                      <div key={exp.name} className="flex-row justify-between align-center">
                        <div className="flex-row gap-2 align-center">
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: exp.color }} />
                          <span className="text-small" style={{ color: 'var(--text-primary)' }}>{exp.name}</span>
                        </div>
                        <span className="text-small" style={{ color: 'var(--text-secondary)' }}>${exp.value.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-small text-center" style={{ paddingTop: '50px' }}>No expense data generated yet.</p>
              )}
            </div>

            {/* Overivew Mini-List */}
            <div className="glass-panel flex-col" style={{ flex: '1 1 300px', padding: '16px' }}>
              <div className="flex-row justify-between align-center" style={{ marginBottom: '16px' }}>
                <h2 className="text-h2" style={{ fontSize: '18px' }}>Recent Activity</h2>
                <span className="text-small" style={{ color: 'var(--primary)', cursor: 'pointer' }} onClick={() => setActiveTab('Transactions')}>See All</span>
              </div>
              <div className="flex-col gap-4">
                {transactions.slice(0,3).map(tx => (
                  <div key={tx.id} className="flex-row justify-between align-center" style={{ borderBottom: '1px solid rgba(150,150,150,0.1)', paddingBottom: '12px' }}>
                    <div className="flex-col gap-1">
                      <span className="text-subtitle" style={{ color: 'var(--text-primary)' }}>{tx.title}</span>
                      <span className="text-small">{tx.date}</span>
                    </div>
                    <span className="text-subtitle" style={{ color: tx.type === 'income' ? 'var(--success)' : 'var(--text-primary)', fontWeight: 600 }}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Transactions' && (
        <div className="glass-panel flex-col gap-2 animate-fade-in" style={{ padding: '20px 16px' }}>
          <h2 className="text-h2" style={{ fontSize: '18px', marginBottom: '8px' }}>All Transactions</h2>
          {transactions.map(tx => (
            <div key={tx.id} className="flex-row justify-between align-center hover-bg" style={{ padding: '12px', borderBottom: '1px solid rgba(150,150,150,0.1)', borderRadius: '8px' }}>
              <div className="flex-col gap-1">
                <span className="text-subtitle" style={{ color: 'var(--text-primary)' }}>{tx.title}</span>
                <span className="text-small">{tx.date} • {tx.category}</span>
              </div>
              <span className="text-subtitle" style={{ color: tx.type === 'income' ? 'var(--success)' : 'var(--text-primary)', fontWeight: 600 }}>
                {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Insights' && (
        <div className="flex-col gap-4 animate-fade-in">
          
          <div className="glass-panel flex-col gap-3" style={{ padding: '16px' }}>
            <h2 className="text-h2" style={{ fontSize: '18px' }}>Cumulative Balance Trend</h2>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={[
                  { date: 'Week 1', balance: 45000 },
                  { date: 'Week 2', balance: 46200 },
                  { date: 'Week 3', balance: 45800 },
                  { date: 'Week 4', balance: 48500 }
                ]}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--success)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--success)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: 'none', color: 'var(--text-primary)' }} />
                  <Area type="monotone" dataKey="balance" stroke="var(--success)" fillOpacity={1} fill="url(#colorBalance)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel flex-row gap-3 align-start" style={{ padding: '16px', borderLeft: '4px solid var(--accent)' }}>
            <Lightbulb color="var(--accent)" size={24} style={{ marginTop: '4px', flexShrink: 0 }}/>
            <div className="flex-col">
              <h3 className="text-subtitle" style={{ color: 'var(--text-primary)' }}>High Categorical Spending</h3>
              <p className="text-small line-height-1.5" style={{ marginTop: '4px' }}>Your largest category of spend this month is <strong>Food & Dining</strong>. Consider reallocating $100.00 from Food into your automated Tech Investment Portfolio to meet your goals.</p>
            </div>
          </div>
          
          <div className="glass-panel flex-row gap-3 align-start" style={{ padding: '16px', borderLeft: '4px solid var(--success)' }}>
            <Activity color="var(--success)" size={24} style={{ marginTop: '4px', flexShrink: 0 }}/>
            <div className="flex-col">
              <h3 className="text-subtitle" style={{ color: 'var(--text-primary)' }}>Income Growth</h3>
              <p className="text-small line-height-1.5" style={{ marginTop: '4px' }}>Your passive income (Dividends) is up 12% week over week. AAPL yielded a total of $84.50 this cycle.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Analytics' && (
        <div className="glass-panel flex-col gap-4 animate-fade-in" style={{ padding: '16px' }}>
          <div className="flex-row justify-between align-center">
            <h2 className="text-h2" style={{ fontSize: '18px' }}>Cash Flow Dynamics</h2>
            <div className="flex-row gap-1 bg-gray-900 border border-gray-800 p-1 rounded-lg">
                {['Daily', 'Weekly', 'Monthly'].map(tf => (
                    <button
                        key={tf}
                        onClick={() => setCashflowView(tf)}
                        style={{ background: cashflowView === tf ? 'var(--primary)' : 'transparent', color: cashflowView === tf ? '#fff' : 'var(--text-secondary)', border: 'none', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: cashflowView === tf ? 600 : 500, transition: 'all 0.2s' }}
                    >
                        {tf}
                    </button>
                ))}
            </div>
          </div>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflowView === 'Daily' ? mockCashflowDaily : (cashflowView === 'Weekly' ? mockCashflowWeekly : mockCashflowMonthly)} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150,150,150,0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}
                  cursor={{ fill: 'rgba(150,150,150,0.1)' }}
                />
                <Bar dataKey="income" fill="var(--success)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="var(--danger)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <span className="text-small text-center" style={{ marginTop: '-12px' }}>Tracks projected vs realized cash flow per {cashflowView.toLowerCase().replace('ly', '').replace('i', 'y')}</span>
        </div>
      )}

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', alignItems: 'center', justifyItems: 'center', transition: 'all 0.2s' }}>
          <div className="glass-panel flex-col gap-4 animate-slide-up" style={{ width: '90%', maxWidth: '400px', margin: '0 auto', padding: '24px', background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <h2 className="text-h2" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Record Entry</h2>
            
            <div className="flex-col gap-2">
              <span className="text-small">Description</span>
              <input type="text" className="input-base" placeholder="e.g. Graphic Design Freelance" value={newTx.title} onChange={e => setNewTx({...newTx, title: e.target.value})} />
            </div>
            
            <div className="flex-col gap-2">
              <span className="text-small">Amount</span>
              <input type="number" className="input-base" placeholder="1500.00" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} />
            </div>
            
            <div className="flex-row gap-2" style={{ marginTop: '8px' }}>
              <button className="btn-secondary" style={{ flex: 1, borderColor: newTx.type === 'expense' ? 'var(--danger)' : 'var(--border-color)', color: newTx.type === 'expense' ? 'var(--danger)' : 'var(--text-secondary)' }} onClick={() => setNewTx({...newTx, type: 'expense'})}>Expense</button>
              <button className="btn-secondary" style={{ flex: 1, borderColor: newTx.type === 'income' ? 'var(--success)' : 'var(--border-color)', color: newTx.type === 'income' ? 'var(--success)' : 'var(--text-secondary)' }} onClick={() => setNewTx({...newTx, type: 'income'})}>Income</button>
            </div>
            
            <div className="flex-row gap-3" style={{ marginTop: '16px' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn-primary" style={{ flex: 1 }} onClick={handleAddTx}>Confirm</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
