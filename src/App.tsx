import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './styles/theme';
import { AuthProvider, UserRole } from './contexts/AuthContext';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Donate from './pages/Donate';
import Campaigns from './pages/Campaigns';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';

// Layout
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './components/layout/DashboardLayout';

// Auth
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route path="campaigns" element={<Campaigns />} />
              <Route path="donate/:campaignId" element={<Donate />} />
              <Route path="unauthorized" element={<Unauthorized />} />
            </Route>

            {/* Protected Routes - Donor Access */}
            <Route element={
              <ProtectedRoute allowedRoles={[UserRole.DONOR, UserRole.ORGANIZATION, UserRole.ADMIN]} />
            }>
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="campaigns" element={<Campaigns />} />
              </Route>
            </Route>

            {/* Admin Only Routes */}
            <Route element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN]} redirectPath="/unauthorized" />
            }>
              <Route path="/admin" element={<div>Admin Panel</div>} />
            </Route>

            {/* Organization Only Routes */}
            <Route element={
              <ProtectedRoute allowedRoles={[UserRole.ORGANIZATION, UserRole.ADMIN]} redirectPath="/unauthorized" />
            }>
              <Route path="/organization" element={<div>Organization Dashboard</div>} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
