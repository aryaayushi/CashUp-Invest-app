import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { AssistantProvider } from './context/AssistantContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Welcome from './pages/Onboarding/Welcome';
import RiskProfile from './pages/Onboarding/RiskProfile';
import AccountSetup from './pages/Onboarding/AccountSetup';
import WatchlistSetup from './pages/Onboarding/WatchlistSetup';
import Dashboard from './pages/Home/Dashboard';
import Discovery from './pages/Search/Discovery';
import PortfolioOverview from './pages/Portfolio/PortfolioOverview';
import Learn from './pages/Learn/Learn';
import StockDetail from './pages/StockDetail/StockDetail';
import TradeSetup from './pages/Trading/TradeSetup';
import PreTradeReview from './pages/Trading/PreTradeReview';
import PositionDetail from './pages/Portfolio/PositionDetail';
import MutualFunds from './pages/Portfolio/MutualFunds';
import FundList from './pages/Portfolio/FundList';
import FundDetail from './pages/Portfolio/FundDetail';
import FundInvest from './pages/Portfolio/FundInvest';
import OrderSuccess from './pages/Trading/OrderSuccess';

import FnoPage from './pages/Home/FnoPage';
import EventsPage from './pages/Home/EventsPage';
import StockList from './pages/Home/StockList';
import IpoModule from './pages/Home/IpoModule';
import ZorvynFinance from './pages/Portfolio/ZorvynFinance';
import AlertsList from './pages/Alerts/AlertsList';
import Settings from './pages/Settings/Settings';

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <AssistantProvider>
          <Router>
          <Routes>
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/risk-profile" element={<RiskProfile />} />
            <Route path="/account-setup" element={<AccountSetup />} />
            <Route path="/watchlist-setup" element={<WatchlistSetup />} />
            
            {/* Main App Layout */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/welcome" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="search" element={<Discovery />} />
              <Route path="portfolio" element={<PortfolioOverview />} />
              <Route path="finance" element={<ZorvynFinance />} />
              <Route path="mutual-funds" element={<MutualFunds />} />
              <Route path="fund-list" element={<FundList />} />
              <Route path="fund-detail" element={<FundDetail />} />
              <Route path="fund-invest" element={<FundInvest />} />
              <Route path="fno" element={<FnoPage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="stock-list" element={<StockList />} />
              <Route path="ipo" element={<IpoModule />} />
              <Route path="position" element={<PositionDetail />} />
              <Route path="learn" element={<Learn />} />
              <Route path="stock" element={<StockDetail />} />
              <Route path="trade" element={<TradeSetup />} />
              <Route path="pre-trade" element={<PreTradeReview />} />
              <Route path="order-success" element={<OrderSuccess />} />
              <Route path="alerts" element={<AlertsList />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </Router>
        </AssistantProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
