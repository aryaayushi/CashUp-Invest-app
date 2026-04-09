import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navigation from './Navigation';

export default function Layout() {
  const location = useLocation();
  
  // Routes where bottom navigation should be hidden
  const hideNavRoutes = [
    '/stock', 
    '/trade', 
    '/pre-trade', 
    '/order-success', 
    '/fund-detail', 
    '/fund-invest', 
    '/position',
    '/account-setup',
    '/risk-profile',
    '/watchlist-setup',
    '/welcome'
  ];

  const shouldShowNav = !hideNavRoutes.some(route => location.pathname.startsWith(route));

  return (
    <div className="app-layout">
      {/* Content Area */}
      <div className="page-content animate-fade-in" style={{ paddingBottom: shouldShowNav ? '84px' : '0' }}>
        <Outlet />
      </div>
      
      {/* Bottom Navigation */}
      {shouldShowNav && <Navigation />}
    </div>
  );
}
