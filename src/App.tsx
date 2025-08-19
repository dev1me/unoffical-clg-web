import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Notices from './pages/Notices';
import Forums from './pages/Forums';
import Resources from './pages/Resources';
import Events from './pages/Events';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={
          <Layout>
            <Dashboard />
          </Layout>
        } />
        <Route path="/notices" element={
          <Layout>
            <Notices />
          </Layout>
        } />
        <Route path="/forums" element={
          <Layout>
            <Forums />
          </Layout>
        } />
        <Route path="/resources" element={
          <Layout>
            <Resources />
          </Layout>
        } />
        <Route path="/events" element={
          <Layout>
            <Events />
          </Layout>
        } />
        <Route path="/clubs" element={
          <Layout>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Clubs & Societies</h2>
              <p className="text-gray-600">Coming soon! Join and manage student organizations.</p>
            </div>
          </Layout>
        } />
        <Route path="/marketplace" element={
          <Layout>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Marketplace</h2>
              <p className="text-gray-600">Coming soon! Buy and sell items with fellow students.</p>
            </div>
          </Layout>
        } />
        <Route path="/placements" element={
          <Layout>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Placement Corner</h2>
              <p className="text-gray-600">Coming soon! Get placement insights and opportunities.</p>
            </div>
          </Layout>
        } />
        <Route path="/map" element={
          <Layout>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Campus Map</h2>
              <p className="text-gray-600">Coming soon! Navigate your campus with ease.</p>
            </div>
          </Layout>
        } />
        <Route path="/voting" element={
          <Layout>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Online Voting</h2>
              <p className="text-gray-600">Coming soon! Participate in college elections and polls.</p>
            </div>
          </Layout>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;