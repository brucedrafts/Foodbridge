import React, { useState } from 'react';
import { useDonations } from '../context/DonationContext';
import { MapPin, Clock, Filter, Search, SortAsc } from 'lucide-react';

const FoodListings = () => {
  const { donations, claimDonation } = useDonations();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('expiry');

  const categories = ['all', 'Vegetables', 'Fruits', 'Grains', 'Bakery', 'Dairy', 'Cooked Food'];
  
  const availableDonations = donations.filter(d => d.status === 'available');
  
  const filteredDonations = availableDonations.filter(donation => {
    const matchesSearch = donation.foodName.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || donation.category === category;
    return matchesSearch && matchesCategory;
  });

  const sortedDonations = [...filteredDonations].sort((a, b) => {
    if (sortBy === 'expiry') return new Date(a.expiryDate) - new Date(b.expiryDate);
    if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Available Food Donations</h1>

      {/* Filters Bar */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search food items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
            />
          </div>
          
          <div className="flex gap-4">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                ))}
              </select>
            </div>
            
            <div className="relative">
              <SortAsc className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
              >
                <option value="expiry">Sort by Expiry</option>
                <option value="distance">Sort by Distance</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Donations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedDonations.map((donation) => (
          <div key={donation.id} className="card">
            <img src={donation.image} alt={donation.foodName} className="w-full h-48 object-cover" />
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{donation.foodName}</h3>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">{donation.category}</span>
              </div>
              <p className="text-gray-600 mb-2">{donation.quantity}</p>
              <p className="text-sm text-gray-500 flex items-center gap-1 mb-1">
                <MapPin className="h-4 w-4" /> {donation.location}
              </p>
              <p className="text-sm text-orange-600 flex items-center gap-1 mb-3">
                <Clock className="h-4 w-4" /> Expires: {donation.expiryDate}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => claimDonation(donation.id)}
                  className="flex-1 btn-primary text-sm"
                >
                  Claim Food
                </button>
                <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  📍
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedDonations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No donations found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default FoodListings;