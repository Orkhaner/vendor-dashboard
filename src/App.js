import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import VendorList from './pages/VendorList';
import RateVendors from './pages/RateVendors';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/vendor-list" element={<VendorList />} />
        <Route path="/rate-vendors" element={<RateVendors />} />
      </Routes>
    </Router>
  );
}

export default App;
