import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../layouts/layout.jsx';
import LoginPage from '../pages/Login/index.jsx';
import DashboardPage from '../pages/Dashboard/index.jsx';
import MembersPage from '../pages/Members/index.jsx';
import TrainersPage from '../pages/Trainers/index.jsx';
import PaymentsPage from '../pages/Payments/index.jsx';
import SettingsPage from '../pages/Settings/index.jsx';
import {
  AttendanceReport,
  FinanceReport,
  MembersReport,
  TrainersReport
} from '../pages/Reports/index.jsx';
import {
  EquipmentPage,
  ProgramsPage,
  ClassesPage
} from '../pages/Gym/index.jsx';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/trainers" element={<TrainersPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        
        <Route path="/reports/attendance" element={<AttendanceReport />} />
        <Route path="/reports/finance" element={<FinanceReport />} />
        <Route path="/reports/members" element={<MembersReport />} />
        <Route path="/reports/trainers" element={<TrainersReport />} />
        
        <Route path="/gym/equipment" element={<EquipmentPage />} />
        <Route path="/gym/programs" element={<ProgramsPage />} />
        <Route path="/gym/classes" element={<ClassesPage />} />
        
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRouter;