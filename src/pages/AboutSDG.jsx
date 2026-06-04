import React from 'react';
import { Target, Globe, Heart, TrendingUp, Shield, Users } from 'lucide-react';

const AboutSDG = () => {
  const challenges = [
    { icon: <Globe className="h-8 w-8" />, title: 'Global Hunger', desc: 'Over 800 million people worldwide suffer from chronic hunger' },
    { icon: <TrendingUp className="h-8 w-8" />, title: 'Food Waste', desc: '1.3 billion tons of food is wasted annually' },
    { icon: <Shield className="h-8 w-8" />, title: 'Climate Impact', desc: 'Extreme weather affects food production globally' }
  ];

  const solutions = [
    { icon: <Heart className="h-8 w-8" />, title: 'Food Redistribution', desc: 'Connect surplus food with communities in need' },
    { icon: <Users className="h-8 w-8" />, title: 'Community Partnership', desc: 'Work with local organizations to reach those in need' },
    { icon: <Target className="h-8 w-8" />, title: 'Sustainable Practices', desc: 'Promote waste reduction and sustainable agriculture' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#DDA63A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">UN Sustainable Development Goal 2: Zero Hunger</h1>
          <p className="text-xl max-w-3xl mx-auto">End hunger, achieve food security, improve nutrition, and promote sustainable agriculture</p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            FoodBridge is committed to achieving Zero Hunger by reducing food waste and improving food redistribution systems. 
            We connect food donors with communities in need, ensuring no good food goes to waste while fighting hunger.
          </p>
        </div>

        {/* Global Challenges */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Global Hunger Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md text-center">
                <div className="text-[#DDA63A] flex justify-center mb-4">{challenge.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{challenge.title}</h3>
                <p className="text-gray-600">{challenge.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How FoodBridge Helps */}
        <div className="bg-gray-100 rounded-xl p-8 mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">How FoodBridge Helps Achieve SDG 2</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-md">
                  <div className="text-[#2E7D32]">{solution.icon}</div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{solution.title}</h3>
                <p className="text-gray-600">{solution.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-r from-[#DDA63A] to-[#F57C00] rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Expected Social Impact</h3>
            <ul className="space-y-3">
              <li>✓ Reduce food waste by up to 60% in participating communities</li>
              <li>✓ Provide over 1 million meals annually to food-insecure individuals</li>
              <li>✓ Create sustainable food distribution networks</li>
              <li>✓ Support local farmers and reduce post-harvest losses</li>
              <li>✓ Empower communities through food security education</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-4">Get Involved</h3>
            <p className="text-gray-600 mb-4">
              Every contribution matters. Whether you're a food business, farmer, or individual, 
              you can help us achieve Zero Hunger.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>🍎 Donate surplus food</li>
              <li>🤝 Partner with local food banks</li>
              <li>📢 Spread awareness about food waste</li>
              <li>💰 Support our initiatives through donations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSDG;