import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import AppLayout from '../layouts/AppLayout';
import DashboardPage from '../pages/DashboardPage';
import DailyRecordsPage from '../pages/DailyRecordsPage';
import LoginPage from '../pages/LoginPage';
import MaintenancePage from '../pages/MaintenancePage';
import PrintersPage from '../pages/PrintersPage';
import ReportsPage from '../pages/ReportsPage';
import SuppliesPage from '../pages/SuppliesPage';

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
      <Route path="/supervision" element={<Navigate to="/dashboard" replace />} />
      <Route path="/operaciones" element={<Navigate to="/daily-records" replace />} />
      <Route path="/mantenimiento" element={<Navigate to="/maintenance" replace />} />
      <Route path="/printers" element={<PrintersPage />} />
      <Route
        path="/supplies"
        element={
          <ProtectedRoute roles={['administrador', 'supervisor', 'operario']}>
            <SuppliesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/maintenance"
        element={
          <ProtectedRoute roles={['administrador', 'supervisor', 'tecnico']}>
            <MaintenancePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/daily-records"
        element={
          <ProtectedRoute roles={['administrador', 'supervisor', 'operario']}>
            <DailyRecordsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reports"
        element={
          <ProtectedRoute roles={['administrador', 'supervisor']}>
            <ReportsPage />
          </ProtectedRoute>
        }
      />
    </Route>
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);

export default AppRoutes;
