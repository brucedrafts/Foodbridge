import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDonations } from '../context/DonationContext';
import { Upload, X } from 'lucide-react';

const CreateDonation = () => {
  const navigate = useNavigate();
  const { addDonation } = useDonations();
  const [formData, setFormData] = useState({
    foodName: '',
    category: '',
    quantity: '',
    expiryDate: '',
    location: '',
    image: ''
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = ['Vegetables', 'Fruits', 'Grains', 'Bakery', 'Dairy', 'Cooked Food', 'Other'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDonation = {
      ...formData,
      donor: 'Current Donor',
      distance: '0 km',
      status: 'available',
      id: Date.now(),
      image: imagePreview || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
    };
    addDonation(newDonation);
    setShowSuccess(true);
    setTimeout(() => {
      navigate('/donor-dashboard');
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Create New Donation</h1>
      
      {showSuccess && (
        <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
          ✅ Donation created successfully! Redirecting...
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Food Name</label>
          <input
            type="text"
            name="foodName"
            value={formData.foodName}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
            placeholder="e.g., Fresh Organic Vegetables"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
          >
            <option value="">Select category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
          <input
            type="text"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
            placeholder="e.g., 50 kg, 100 meals"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
          <input
            type="date"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DDA63A]"
            placeholder="Street address, city"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Food Image</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            {imagePreview ? (
              <div className="relative inline-block">
                <img src={imagePreview} alt="Preview" className="h-32 w-32 object-cover rounded-lg" />
                <button
                  type="button"
                  onClick={() => setImagePreview(null)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Click to upload an image</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        <button type="submit" className="btn-primary w-full">
          Create Donation
        </button>
      </form>
    </div>
  );
};

export default CreateDonation;