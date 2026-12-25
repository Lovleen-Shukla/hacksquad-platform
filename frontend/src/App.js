// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/Common/PrivateRoute';
import Navbar from './components/Common/Navbar';
import Button from './components/Common/Button';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import TeamListPage from './pages/TeamListPage';
import TeamDetailPage from './pages/TeamDetailPage';
import CreateTeamPage from './pages/CreateTeamPage';
import NotificationsPage from './pages/NotificationsPage';
import EditTeamPage from './pages/EditTeamPage';
import UserListPage from './pages/UserListPage';
import AboutPage from './pages/AboutPage';

const NotFoundPage = () => (
  <div className="min-h-screen bg-[#080b11] flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
    <div className="relative z-10">
      <p className="text-8xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-heading mb-4">
        404
      </p>
      <h1 className="text-3xl font-bold text-white mb-3 font-heading">Page Not Found</h1>
      <p className="text-mutedtext mb-8 max-w-md mx-auto">
        The route you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/">
        <Button className="mx-auto px-8">Back to Home</Button>
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#f1f5f9',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px'
          }
        }}
      />
      <AuthProvider>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/about" element={<AboutPage />} />
          {/* Publicly browsable discovery pages */}
          <Route path="/teams" element={<TeamListPage />} />
          <Route path="/teams/:id" element={<TeamDetailPage />} />
          <Route path="/users" element={<UserListPage />} />
          <Route path="/profile/:id" element={<ProfilePage />} />

          {/* Protected Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/teams/create" element={<CreateTeamPage />} />
            <Route path="/teams/:id/edit" element={<EditTeamPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
