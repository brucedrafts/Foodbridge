import React from 'react';
import { Sprout, Droplets, Sun, TrendingUp, BookOpen, Video as VideoIcon, FileText } from 'lucide-react';

const AgriculturalSupport = () => {
  const farmingTips = [
    { icon: <Sprout className="h-8 w-8" />, title: 'Climate-Smart Agriculture', desc: 'Adapt farming practices to climate conditions for better yields' },
    { icon: <Droplets className="h-8 w-8" />, title: 'Water Conservation', desc: 'Drip irrigation and rainwater harvesting techniques' },
    { icon: <Sun className="h-8 w-8" />, title: 'Crop Management', desc: 'Rotation and intercropping for soil health' }
  ];

  const marketPrices = [
    { crop: 'Rice', price: '$45/quintal', trend: '+5%' },
    { crop: 'Wheat', price: '$38/quintal', trend: '+2%' },
    { crop: 'Maize', price: '$32/quintal', trend: '-1%' },
    { crop: 'Vegetables', price: '$28/kg', trend: '+8%' }
  ];

  const resources = [
    { icon: <BookOpen className="h-6 w-6" />, title: 'Sustainable Farming Guide', type: 'PDF', size: '2.5 MB' },
    { icon: <VideoIcon className="h-6 w-6" />, title: 'Water Management Techniques', type: 'Video', duration: '15 mins' },
    { icon: <FileText className="h-6 w-6" />, title: 'Crop Calendar 2025', type: 'PDF', size: '1.8 MB' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Agricultural Support Center</h1>

      {/* Farming Tips */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Sprout className="h-7 w-7 text-[#2E7D32]" />
          Smart Farming Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {farmingTips.map((tip, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
              <div className="text-[#2E7D32] mb-4">{tip.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{tip.title}</h3>
              <p className="text-gray-600">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Market Updates */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="h-7 w-7 text-[#F57C00]" />
          Market Price Updates
        </h2>
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Crop</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Current Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {marketPrices.map((item, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 text-gray-800">{item.crop}</td>
                  <td className="px-6 py-4 text-gray-800">{item.price}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-sm ${
                      item.trend.includes('+') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {item.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Resource Library */}
      <div>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <BookOpen className="h-7 w-7 text-[#DDA63A]" />
          Resource Library
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="text-[#DDA63A]">{resource.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1">{resource.title}</h3>
                  <p className="text-sm text-gray-500">
                    {resource.type} • {resource.size || resource.duration}
                  </p>
                  <button className="mt-3 text-[#DDA63A] text-sm font-semibold hover:underline">
                    Download →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weather Advisory */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6">
        <h3 className="font-semibold text-lg mb-2">🌤️ Weather Advisory</h3>
        <p className="text-gray-700">Favorable conditions for planting in the coming week. Light rainfall expected in northern regions.</p>
      </div>
    </div>
  );
};

export default AgriculturalSupport;