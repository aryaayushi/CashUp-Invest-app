export const mockMutualFunds = [
  {
    id: 'f1',
    name: 'Quant Small Cap Fund',
    category: 'Equity',
    subCategory: 'Small Cap',
    risk: 'High',
    returns: { '1Y': '45.2%', '3Y': '35.4%', '5Y': '28.9%' },
    expenseRatio: '0.75%',
    manager: 'Sanjeev Sharma',
    description: 'Invests predominantly in small cap companies with high growth potential.',
    whoShouldInvest: 'Investors seeking high returns over a long-term horizon (5+ years) and who can tolerate high market volatility.',
    pros: ['Very high return potential', 'Excellent stock picking'],
    cons: ['High volatility during market corrections', 'Not suitable for short term'],
    tags: ['Wealth creation', 'Long-term', 'High']
  },
  {
    id: 'f2',
    name: 'Parag Parikh Flexi Cap Fund',
    category: 'Equity',
    subCategory: 'Flexi Cap',
    risk: 'High',
    returns: { '1Y': '32.1%', '3Y': '22.8%', '5Y': '24.1%' },
    expenseRatio: '0.65%',
    manager: 'Rajeev Thakkar',
    description: 'A flexible equity fund investing across market caps and geographic boundaries.',
    whoShouldInvest: 'Investors looking for stable wealth creation via a diversified equity portfolio including international stocks.',
    pros: ['Geographical diversification', 'Consistent performer'],
    cons: ['Heavy reliance on foreign equity taxation rules'],
    tags: ['Wealth creation', 'Medium-term', 'Long-term', 'High', 'Moderate']
  },
  {
    id: 'f3',
    name: 'SBI Equity Hybrid Fund',
    category: 'Hybrid',
    subCategory: 'Aggressive Hybrid',
    risk: 'Moderate',
    returns: { '1Y': '18.4%', '3Y': '14.2%', '5Y': '13.8%' },
    expenseRatio: '0.81%',
    manager: 'R Srinivasan',
    description: 'Invests in a mix of equity and debt instruments to balance return and risk.',
    whoShouldInvest: 'Moderate risk-takers looking for equity exposure with downside protection.',
    pros: ['Lower volatility than pure equity', 'Regular income potential'],
    cons: ['Lower returns in bull markets compared to pure equity'],
    tags: ['Wealth creation', 'Medium-term', 'Moderate']
  },
  {
    id: 'f4',
    name: 'HDFC Liquid Fund',
    category: 'Debt',
    subCategory: 'Liquid',
    risk: 'Low',
    returns: { '1Y': '7.1%', '3Y': '5.8%', '5Y': '5.4%' },
    expenseRatio: '0.25%',
    manager: 'Anil Bamboli',
    description: 'Invests in short-term money market instruments with maturity up to 91 days.',
    whoShouldInvest: 'Investors looking to park surplus cash for a short duration with high liquidity.',
    pros: ['High safety and liquidity', 'Better returns than savings account'],
    cons: ['Low return potential', 'Returns hardly beat inflation in the long term'],
    tags: ['Short-term', 'Low', 'Short-term gains']
  },
  {
    id: 'f5',
    name: 'Mirae Asset Tax Saver Fund',
    category: 'Equity',
    subCategory: 'ELSS',
    risk: 'High',
    returns: { '1Y': '28.5%', '3Y': '19.4%', '5Y': '18.2%' },
    expenseRatio: '0.70%',
    manager: 'Neelesh Surana',
    description: 'Equity Linked Savings Scheme offering tax deduction under section 80C.',
    whoShouldInvest: 'Investors looking to save tax while building long-term wealth.',
    pros: ['Dual benefit of tax saving and equity returns', 'Shortest lock-in (3 years) among 80C options'],
    cons: ['3-year lock-in period', 'High risk associated with equity'],
    tags: ['Tax saving', 'Long-term', 'High', 'Moderate']
  },
  {
    id: 'f6',
    name: 'ICICI Prudential Corporate Bond Fund',
    category: 'Debt',
    subCategory: 'Corporate Bond',
    risk: 'Low',
    returns: { '1Y': '8.2%', '3Y': '7.4%', '5Y': '7.8%' },
    expenseRatio: '0.35%',
    manager: 'Akhil Mittal',
    description: 'Invests predominantly in highest rated corporate bonds.',
    whoShouldInvest: 'Conservative investors seeking steady, predictable returns over a 1-3 year horizon.',
    pros: ['High credit quality', 'Stable returns'],
    cons: ['Interest rate risk', 'Lower returns than equity'],
    tags: ['Medium-term', 'Short-term', 'Low', 'Short-term gains']
  }
];

export const chatFlowQuestions = [
  {
    id: 'income',
    question: 'Bhai, kitna kama lete ho mahine ka?',
    options: ['₹30K', '₹50K', '₹1 Lakh+'],
    isInput: true,
    inputType: 'number',
    placeholder: 'Ya type karo (e.g. 40000)'
  },
  {
    id: 'savings',
    question: 'Har mahine kitna bacha lete ho?',
    options: ['₹5K', '₹10K', '₹20K+'],
    isInput: true,
    inputType: 'number',
    placeholder: 'Ya type karo (e.g. 5000)'
  },
  {
    id: 'goal',
    question: 'Koi solid goal hai?',
    options: ['iPhone 📱', 'Trip ✈️', 'Car 🚗', 'Future 💰']
  }
];
