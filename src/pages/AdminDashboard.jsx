import React, { useState } from 'react';
import { useDonations } from '../context/DonationContext';
import { Users, Package, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { analyticsData } from '../data/mockData';

const AdminDashboard = () => {
  const { donations } = useDonations();
  const [users] = useState([
    { id: 1, name: 'Fresh Foods Market', email: 'contact@freshfoods.com', role: 'donor', status: 'active', donations: 45 },
    { id: 2, name: 'Community Kitchen', email: 'help@communitykitchen.org', role: 'beneficiary', status: 'active', donations: 0 },
    { id: 3, name: 'Green Grocers Inc', email: 'info@greengrocers.com', role: 'donor', status: 'pending', donations: 12 }
  ]);

  const stats = [
    { icon: <Users className="h-8 w-8" />, label: 'Total Users', value: users.length, change: '+15%', color: 'text-blue-600' },
    { icon: <Package className="h-8 w-8" />, label: 'Total Donations', value: donations.length, change: '+28%', color: 'text-green-600' },
    { icon: <TrendingUp className="h-8 w-8" />, label: 'Meals Saved', value: '97,500', change: '+32%', color: 'text-yellow-600' },
    { icon: <AlertTriangle className="h-8 w-8" />, label: 'Pending Approvals', value: '3', change: '-2', color: 'text-orange-600' }
  ];

  const activeDonations = donations.filter(d => d.status === 'available').length;
  const claimedDonations = donations.filter(d => d.status === 'claimed').length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-md">
            <div className={`${stat.color} mb-3`}>{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
            <div className="text-green-600 text-xs mt-1">{stat.change} vs last month</div>
          </div>
        ))}
      </div>

      {/* Donations Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Donations Overview</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Available Donations</span>
              <span className="font-semibold text-2xl text-green-600">{activeDonations}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(activeDonations / donations.length) * 100}%` }}></div>
            </div>
            <div className="flex justify-between items-center mt-4">
              <span className="text-gray-600">Claimed Donations</span>
              <span className="font-semibold text-2xl text-blue-600">{claimedDonations}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(claimedDonations / donations.length) * 100}%` }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Platform Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-400" />
                <span>Active Sessions</span>
              </div>
              <span className="font-semibold">24</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>Completed Pickups Today</span>
              </div>
              <span className="font-semibold">8</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                <span>Pending Reports</span>
              </div>
              <span className="font-semibold">2</span>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Registered Users</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Role</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Donations</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 text-gray-800">{user.name}</td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.role === 'donor' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.donations}</td>
                  <td className="px-6 py-4">
                    <button className="text-[#DDA63A] hover:text-[#F57C00] text-sm font-semibold">
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;