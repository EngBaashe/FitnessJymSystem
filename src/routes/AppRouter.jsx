import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Layout from '../layouts/layout.jsx';
import LoginPage from '../pages/Login/index.jsx';
import RegisterPage from '../pages/Register/index.jsx';
import NotFoundPage from '../pages/NotFound/index.jsx';
import DashboardPage from '../pages/Dashboard/index.jsx';
import MembersPage from '../pages/Members/index.jsx';
import MemberProfilePage from '../pages/MemberProfile/index.jsx';
import TrainersPage from '../pages/Trainers/index.jsx';
import TrainerProfilePage from '../pages/TrainerProfile/index.jsx';
import PaymentsPage from '../pages/Payments/index.jsx';
import SettingsPage from '../pages/Settings/index.jsx';
import {
  AttendanceReport,
  FinanceReport,
  MembersReport
} from '../pages/Reports/index.jsx';
import {
  EquipmentPage,
  ProgramsPage,
  ClassesPage
} from '../pages/Gym/index.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="members" element={<MembersPage />} />
        <Route path="members/:memberName" element={<MemberProfilePage />} />
        <Route path="trainers" element={<TrainersPage />} />
        <Route path="trainers/:trainerName" element={<TrainerProfilePage />} />
        <Route path="payments" element={<PaymentsPage />} />

        <Route path="reports/attendance" element={<AttendanceReport />} />
        <Route path="reports/finance" element={<FinanceReport />} />
        <Route path="reports/members" element={<MembersReport />} />

        <Route path="gym/equipment" element={<EquipmentPage />} />
        <Route path="gym/programs" element={<ProgramsPage />} />
        <Route path="gym/classes" element={<ClassesPage />} />

        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<ProtectedRoute><NotFoundPage /></ProtectedRoute>} />
    </Routes>
  );
};

export default AppRouter;