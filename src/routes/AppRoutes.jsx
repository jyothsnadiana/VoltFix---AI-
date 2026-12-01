import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import Layout from '../components/common/Layout';

// Application Pages (13 Total)
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import BikeHealthPage from '../pages/BikeHealthPage';
import TroubleshootPage from '../pages/TroubleshootPage';
import ManualLibraryPage from '../pages/ManualLibraryPage';
import BatteryHealthPage from '../pages/BatteryHealthPage';
import ErrorCodeSearchPage from '../pages/ErrorCodeSearchPage';
import PartFinderPage from '../pages/PartFinderPage';
import ServiceQuoteGeneratorPage from '../pages/ServiceQuoteGeneratorPage';
import MyBikesPage from '../pages/MyBikesPage';
import ProfilePage from '../pages/ProfilePage';
import SettingsPage from '../pages/SettingsPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected Workstation Pages (wrapped in Layout with Navbar + Sidebar) */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={
            <Layout>
              <DashboardPage />
            </Layout>
          }
        />
        <Route
          path="/my-bikes"
          element={
            <Layout>
              <MyBikesPage />
            </Layout>
          }
        />
        <Route
          path="/bike-health"
          element={
            <Layout>
              <BikeHealthPage />
            </Layout>
          }
        />
        <Route
          path="/troubleshoot"
          element={
            <Layout>
              <TroubleshootPage />
            </Layout>
          }
        />
        <Route
          path="/manuals"
          element={
            <Layout>
              <ManualLibraryPage />
            </Layout>
          }
        />
        <Route
          path="/battery-health"
          element={
            <Layout>
              <BatteryHealthPage />
            </Layout>
          }
        />
        <Route
          path="/error-codes"
          element={
            <Layout>
              <ErrorCodeSearchPage />
            </Layout>
          }
        />
        <Route
          path="/part-finder"
          element={
            <Layout>
              <PartFinderPage />
            </Layout>
          }
        />
        <Route
          path="/quote-generator"
          element={
            <Layout>
              <ServiceQuoteGeneratorPage />
            </Layout>
          }
        />
        <Route
          path="/profile"
          element={
            <Layout>
              <ProfilePage />
            </Layout>
          }
        />
        <Route
          path="/settings"
          element={
            <Layout>
              <SettingsPage />
            </Layout>
          }
        />
      </Route>

      {/* Catch-all redirect to Dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
