import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import LoginForm from './components/Auth/LoginForm';
import SignupForm from './components/Auth/SignupForm';
import ProfileSetup from './components/Profile/ProfileSetup';
import Dashboard from './pages/Dashboard';
import Notices from './pages/Notices';
import Forums from './pages/Forums';
import Resources from './pages/Resources';
import Events from './pages/Events';
import Marketplace from './pages/Marketplace';
import Placement from './pages/Placement';
import CampusMap from './pages/CampusMap';
import AdminPanel from './pages/AdminPanel';
import Layout from './components/Layout/Layout';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <Layout>
                <ProfileSetup />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/notices" element={
            <ProtectedRoute>
              <Layout>
                <Notices />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/forums" element={
            <ProtectedRoute>
              <Layout>
                <Forums />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/resources" element={
            <ProtectedRoute>
              <Layout>
                <Resources />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/events" element={
            <ProtectedRoute>
              <Layout>
                <Events />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/marketplace" element={
            <ProtectedRoute>
              <Layout>
                <Marketplace />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/placement" element={
            <ProtectedRoute>
              <Layout>
                <Placement />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/map" element={
            <ProtectedRoute>
              <Layout>
                <CampusMap />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute adminOnly>
              <Layout>
                <AdminPanel />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

// Import statements at the top
export default App;