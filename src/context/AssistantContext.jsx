import React, { createContext, useState, useContext, useEffect } from 'react';

const AssistantContext = createContext();

export const useAssistant = () => useContext(AssistantContext);

export const AssistantProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [userProfile, setUserProfile] = useState({
    income: '',
    expenses: '',
    savings: '',
    goal: '',
    risk: ''
  });
  const [contextData, setContextData] = useState(null);
  const [plan, setPlan] = useState(null);

  // Reset chat flow
  const resetChat = () => {
    setMessages([]);
    setCurrentStep(0);
    setUserProfile({
      income: '',
      expenses: '',
      savings: '',
      goal: '',
      risk: ''
    });
    setPlan(null);
  };

  const openAssistant = (initialContext = null) => {
    if (initialContext) {
      setContextData(initialContext);
    }
    setIsOpen(true);
  };

  const closeAssistant = () => {
    setIsOpen(false);
  };

  const toggleAssistant = () => setIsOpen(prev => !prev);

  const addMessage = (message) => {
    setMessages(prev => [...prev, message]);
  };

  const updateProfile = (key, value) => {
    setUserProfile(prev => ({ ...prev, [key]: value }));
  };

  const generatePlan = () => {
    const income = parseFloat(userProfile.income.replace(/[^0-9.]/g, '')) || 0;
    const expenses = parseFloat(userProfile.expenses.replace(/[^0-9.]/g, '')) || 0;
    const monthlySavings = income - expenses;
    
    if (monthlySavings <= 0) return null;

    let allocation = [];
    const risk = userProfile.risk.toLowerCase();

    if (risk === 'low') {
      allocation = [
        { type: 'Mutual Funds (SIP)', amount: Math.round(monthlySavings * 0.5), route: '/mutual-funds', icon: '📈' },
        { type: 'Gold ETF', amount: Math.round(monthlySavings * 0.3), route: '/stocks', state: { name: 'Gold ETF', symbol: 'GOLD' }, icon: '🟡' },
        { type: 'Fixed Deposit / Savings', amount: Math.round(monthlySavings * 0.2), route: '/finance', icon: '🛡️' }
      ];
    } else if (risk === 'high') {
      allocation = [
        { type: 'Growth Stocks', amount: Math.round(monthlySavings * 0.6), route: '/stock-list', icon: '🚀' },
        { type: 'Mutual Funds (Index)', amount: Math.round(monthlySavings * 0.3), route: '/mutual-funds', icon: '📊' },
        { type: 'Gold / Hedging', amount: Math.round(monthlySavings * 0.1), route: '/stocks', state: { name: 'Gold ETF', symbol: 'GOLD' }, icon: '🟡' }
      ];
    } else {
      // Medium
      allocation = [
        { type: 'Bluechip Stocks', amount: Math.round(monthlySavings * 0.4), route: '/stocks', icon: '🏦' },
        { type: 'Hybrid Mutual Funds', amount: Math.round(monthlySavings * 0.4), route: '/mutual-funds', icon: '⚖️' },
        { type: 'Gold ETF', amount: Math.round(monthlySavings * 0.2), route: '/stocks', state: { name: 'Gold ETF', symbol: 'GOLD' }, icon: '🟡' }
      ];
    }

    const generatedPlan = {
      savings: monthlySavings,
      goal: userProfile.goal,
      allocation
    };
    
    setPlan(generatedPlan);
    return generatedPlan;
  };

  return (
    <AssistantContext.Provider value={{
      isOpen,
      openAssistant,
      closeAssistant,
      toggleAssistant,
      messages,
      addMessage,
      currentStep,
      setCurrentStep,
      userProfile,
      updateProfile,
      resetChat,
      contextData,
      setContextData,
      plan,
      generatePlan
    }}>
      {children}
    </AssistantContext.Provider>
  );
};
