import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

import HomePage from './pages/HomePage';
import SectionPage from './pages/SectionPage';
import LawyersPage from './pages/LawyersPage';
import LawyerProfilePage from './pages/LawyerProfilePage';
import LawyerRegisterPage from './pages/LawyerRegisterPage';
import LoginPage from './pages/LoginPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ContactPage from './pages/ContactPage';
import SuggestionPage from './pages/SuggestionPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminApplications from './pages/AdminApplications';
import AdminApplicationDetail from './pages/AdminApplicationDetail';
import AdminAnalytics from './pages/AdminAnalytics';
import AdminAddLawyer from './pages/AdminAddLawyer';

export default function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sections/:slug" element={<SectionPage />} />
          <Route path="/lawyers" element={<LawyersPage />} />
          <Route path="/lawyers/:id" element={<LawyerProfilePage />} />
          <Route path="/lawyer/register" element={<ProtectedRoute><LawyerRegisterPage /></ProtectedRoute>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/suggest" element={<SuggestionPage />} />
          <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/applications" element={<ProtectedRoute roles={['ADMIN']}><AdminApplications /></ProtectedRoute>} />
          <Route path="/admin/lawyers/add" element={<ProtectedRoute roles={['ADMIN']}><AdminAddLawyer /></ProtectedRoute>} />
          <Route path="/admin/applications/:id" element={<ProtectedRoute roles={['ADMIN']}><AdminApplicationDetail /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute roles={['ADMIN']}><AdminAnalytics /></ProtectedRoute>} />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}
