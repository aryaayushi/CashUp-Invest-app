import React, { createContext, useContext, useState, useEffect } from 'react';

const defaultProfile = {
  name: 'Ayushi Arya',
  email: 'ayushi@example.com',
  phone: '+91 9876543210',
  experienceStyle: '', // guided, trading, mixed
  investmentHorizon: '',
  experienceLevel: '',
  marketStyle: '',
  riskComfort: '',
  capitalRange: '',
  instruments: [],
  language: 'English',
  accountType: 'guest', // guest, email
  followedSectors: [],
  followedCompanies: [],
  isOnboardingComplete: false
};

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('tradeSenseProfile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  useEffect(() => {
    localStorage.setItem('tradeSenseProfile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (data) => setProfile(prev => ({ ...prev, ...data }));
  
  const resetProfile = () => setProfile(defaultProfile);

  return (
    <UserContext.Provider value={{ profile, updateProfile, resetProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
