import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { analyticsData } from '../data/mockData';
import { TrendingUp, Package, Users, Leaf } from 'lucide-react';

const HungerAnalytics = () => {
  const COLORS = ['#DDA63A', '#2E7D32', '#F57C00', '#FFC107'];

  const summaryStats = [
    { icon: <Package className="h-8 w-8" />, label: 'Total Donations', value: '3,250 kg', change: '+23%' },
    { icon: <TrendingUp className="h-8 w-8" />, label: 'Meals Saved', value: '97,500', change: '+28%' },
    { icon: <Users className="h-8 w-8" />, label: 'Beneficiaries', value: '2,850', change: '+45%' },
    { icon: <Leaf className="h-8 w-8" />, label: 'Waste Reduced', value: '12.5 tons', change: '+32%' }
  ];

  const categoryData = [
    { name: 'Vegetables', value: 35 },
    { name: 'Grains', value: 25 },
    { name: 'Fruits', value: 20 },
    { name: 'Bakery', value: 20 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Hunger Analytics Dashboard</h1>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {summaryStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-[#DDA63A] mb-3">{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
            <div className="text-green-600 text-xs mt-1">{stat.change} vs last month</div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Monthly Donations Chart */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Food Donations by Month</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.monthlyDonations}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="donations" stroke="#DDA63A" name="Donations (kg)" />
              <Line yAxisId="right" type="monotone" dataKey="meals" stroke="#2E7D32" name="Meals Saved" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Beneficiary Growth Chart */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Beneficiary Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.beneficiaries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#F57C00" name="Beneficiaries" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donation Categories */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Donation by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Impact Metrics */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Environmental Impact</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span>Food Waste Reduction</span>
                <span className="font-semibold">{analyticsData.wasteReduction} kg</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#2E7D32] h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span>CO₂ Emissions Saved</span>
                <span className="font-semibold">18,750 kg</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#DDA63A] h-2 rounded-full" style={{ width: '68%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span>Water Saved</span>
                <span className="font-semibold">1.2M liters</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#F57C00] h-2 rounded-full" style={{ width: '82%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HungerAnalytics;