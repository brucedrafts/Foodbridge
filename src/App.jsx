import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AboutSDG from './pages/AboutSDG';
import Login from './pages/Login';
import DonorDashboard from './pages/DonorDashboard';
import BeneficiaryDashboard from './pages/BeneficiaryDashboard';
import CreateDonation from './pages/CreateDonation';
import FoodListings from './pages/FoodListings';
import HungerAnalytics from './pages/HungerAnalytics';
import HungerMap from './pages/HungerMap';
import Messaging from './pages/Messaging';
import AgriculturalSupport from './pages/AgriculturalSupport';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider } from './context/AuthContext';
import { DonationProvider } from './context/DonationContext';

function App() {
  return (
    <AuthProvider>
      <DonationProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<AboutSDG />} />
              <Route path="/login" element={<Login />} />
              <Route path="/donor-dashboard" element={<DonorDashboard />} />
              <Route path="/beneficiary-dashboard" element={<BeneficiaryDashboard />} />
              <Route path="/create-donation" element={<CreateDonation />} />
              <Route path="/food-listings" element={<FoodListings />} />
              <Route path="/analytics" element={<HungerAnalytics />} />
              <Route path="/hunger-map" element={<HungerMap />} />
              <Route path="/messages" element={<Messaging />} />
              <Route path="/agriculture" element={<AgriculturalSupport />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </div>
        </Router>
      </DonationProvider>
    </AuthProvider>
  );
}

export default App;