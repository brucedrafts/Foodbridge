import React, { useState } from 'react';
import { useDonations } from '../context/DonationContext';
import { Search, Filter, MapPin, Clock, AlertCircle } from 'lucide-react';

const BeneficiaryDashboard = () => {
  const { donations, claimDonation } = useDonations();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = ['all', 'Vegetables', 'Bakery', 'Grains', 'Fruits', 'Dairy'];
  
  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.foodName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || donation.category === filterCategory;
    return matchesSearch && matchesCategory && donation.status === 'available';
  });

  const nearbyDonations = filteredDonations.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Available Food Donations</h1>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search for food..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
            />
          </div>
          <div className="flex gap-2">
            <Filter className="h-5 w-5 text-gray-400 mt-2" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Nearby Donations */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <MapPin className="h-6 w-6 text-[#DDA63A]" />
          Nearby Donations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {nearbyDonations.map((donation) => (
            <div key={donation.id} className="card">
              <img src={donation.image} alt={donation.foodName} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{donation.foodName}</h3>
                <p className="text-gray-600 mb-1">{donation.quantity}</p>
                <p className="text-sm text-gray-500 flex items-center gap-1 mb-1">
                  <MapPin className="h-4 w-4" /> {donation.location} • {donation.distance}
                </p>
                <p className="text-sm text-orange-600 flex items-center gap-1 mb-3">
                  <Clock className="h-4 w-4" /> Expires: {donation.expiryDate}
                </p>
                <button
                  onClick={() => claimDonation(donation.id)}
                  className="w-full btn-primary text-sm"
                >
                  Claim Donation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Donations */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Recommended for You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDonations.slice(3, 5).map((donation) => (
            <div key={donation.id} className="card flex">
              <img src={donation.image} alt={donation.foodName} className="w-32 h-32 object-cover" />
              <div className="p-4 flex-1">
                <h3 className="font-semibold text-lg mb-1">{donation.foodName}</h3>
                <p className="text-gray-600 mb-1">{donation.quantity}</p>
                <p className="text-sm text-gray-500 mb-2">From: {donation.donor}</p>
                <button
                  onClick={() => claimDonation(donation.id)}
                  className="btn-primary text-sm"
                >
                  Claim Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BeneficiaryDashboard;