import { Routes, Route, Navigate } from 'react-router-dom';
import OverviewPage from '../pages/OverviewPage.jsx';
import OccupancyPage from '../pages/OccupancyPage.jsx';
import BuildingPage from '../pages/BuildingPage.jsx';
import NightAuditPage from '../pages/NightAuditPage.jsx';

export const NAV_ITEMS = [
  { path: '/overview', label: 'Overview', key: 'overview' },
  { path: '/occupancy', label: 'Occupancy Report', key: 'occupancy' },
  { path: '/building', label: 'Building Info', key: 'building' },
  { path: '/nightaudit', label: 'Night Audit', key: 'nightaudit' },
];

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/overview" replace />} />
      <Route path="/overview" element={<OverviewPage />} />
      <Route path="/occupancy" element={<OccupancyPage />} />
      <Route path="/building" element={<BuildingPage />} />
      <Route path="/nightaudit" element={<NightAuditPage />} />
    </Routes>
  );
}
