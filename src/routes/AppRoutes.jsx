import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import KpiDetailPage from '../pages/KpiDetailPage';
import NotFoundPage from '../pages/NotFoundPage';
import { SmartInsightsDetail } from '../components/Dashboard/SmartInsightsPanel/SmartInsightsPanel';

const AppRoutes = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/dashboard/smart-insights" element={<SmartInsightsDetail />} />
      <Route path="/dashboard/:slug" element={<KpiDetailPage />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default AppRoutes;
