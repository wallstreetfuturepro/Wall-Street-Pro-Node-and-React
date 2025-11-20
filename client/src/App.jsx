import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import LandingPage from './pages/LandingPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MarketsPage from './pages/MarketsPage.jsx';
import P2PPage from './pages/P2PPage.jsx';
import SupportPage from './pages/SupportPage.jsx';
import AdminPage from './pages/AdminPage.jsx';

const App = () => (
  <Routes>
    <Route element={<AppShell />}>
      <Route index element={<LandingPage />} />
      <Route path="dashboard" element={<DashboardPage />} />
      <Route path="markets" element={<MarketsPage />} />
      <Route path="p2p" element={<P2PPage />} />
      <Route path="support" element={<SupportPage />} />
      <Route path="admin" element={<AdminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);

export default App;

