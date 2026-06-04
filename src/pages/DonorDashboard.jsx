import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDonations } from '../context/DonationContext';
import { Package, TrendingUp, Users, Plus, Clock } from 'lucide-react';

const DonorDashboard = () => {
  const { user } = useAuth();
  const { donations } = useDonations();
  const navigate = useNavigate();

  const stats = [
    { icon: <Package className="h-6 w-6" />, label: 'Total Donated', value: '1,250 kg', color: 'bg-blue-100 text-blue-600' },
    { icon: <TrendingUp className="h-6 w-6" />, label: 'Meals Saved', value: '3,750', color: 'bg-green-100 text-green-600' },
    { icon: <Users className="h-6 w-6" />, label: 'People Helped', value: '1,250', color: 'bg-purple-100 text-purple-600' },
    { icon: <Clock className="h-6 w-6" />, label: 'Impact Score', value: '98%', color: 'bg-orange-100 text-orange-600' }
  ];

  const recentDonations = donations.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#DDA63A] to-[#F57C00] rounded-xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-lg">Thank you for helping us fight hunger. Your donations make a real difference.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-md">
            <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Create Donation Button */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/create-donation')}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Create New Donation
        </button>
      </div>

      {/* Recent Donations */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Recent Donations</h2>
        <div className="space-y-4">
          {recentDonations.map((donation) => (
            <div key={donation.id} className="border-b pb-4 last:border-0">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{donation.foodName}</h3>
                  <p className="text-gray-600">{donation.quantity} • {donation.category}</p>
                  <p className="text-sm text-gray-500">Expires: {donation.expiryDate}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  donation.status === 'claimed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {donation.status === 'claimed' ? 'Claimed' : 'Available'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;