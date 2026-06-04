import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, TrendingUp, Users, Package, ShieldCheck, Leaf, MapPin } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: <Package className="h-8 w-8" />, value: '15,000+', label: 'Meals Saved', color: 'text-[#DDA63A]' },
    { icon: <Users className="h-8 w-8" />, value: '5,000+', label: 'People Served', color: 'text-[#2E7D32]' },
    { icon: <TrendingUp className="h-8 w-8" />, value: '200+', label: 'Partner Organizations', color: 'text-[#F57C00]' }
  ];

  const features = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Waste Reduction',
      description: 'Turn surplus food into shared meals for families in need.'
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: 'Local Reach',
      description: 'Connect with community centers and food banks across your area.'
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: 'Trusted Partners',
      description: 'Work with verified donors and beneficiary organizations.'
    }
  ];

  const successStories = [
    {
      title: 'Fresh Food for Families',
      description: 'Local supermarkets donate 500kg of fresh produce weekly to community centers.',
      image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400'
    },
    {
      title: 'Farmers Fighting Hunger',
      description: '40 local farmers have joined our network, reducing waste by 60%.',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-[#DDA63A]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.35),_transparent_35%)] opacity-75" />
        <div className="max-w-7xl mx-auto px-4 py-24 relative">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-sm">
                <Heart className="h-5 w-5 text-white" />
                community driven impact
              </div>
              <h1 className="mt-8 text-5xl md:text-6xl font-extrabold leading-tight">
                Zero Hunger Starts with Smarter Food Sharing
              </h1>
              <p className="mt-6 text-lg md:text-xl max-w-2xl text-white/90">
                FoodBridge connects donors, nonprofits, and volunteers to reduce waste and deliver fresh meals to people who need them most.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button onClick={() => navigate('/login')} className="btn-primary w-full sm:w-auto">
                  Donate Food
                </button>
                <button onClick={() => navigate('/food-listings')} className="btn-secondary w-full sm:w-auto">
                  Find Food
                </button>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.3em] text-white/80">Food donation made easy</p>
                <h2 className="mt-4 text-3xl font-bold text-white">Deliver meals in minutes</h2>
                <p className="mt-4 text-white/80">List food, match with beneficiaries, and confirm delivery through the platform—fast and safe.</p>
              </div>
              <div className="rounded-[2rem] bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.3em] text-white/80">Community support</p>
                <h2 className="mt-4 text-3xl font-bold text-white">Support local networks</h2>
                <p className="mt-4 text-white/80">Leverage local partners and volunteers to expand your impact where it matters most.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-sm text-[#DDA63A]">How it works</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">A simple platform for powerful change</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">From donors to beneficiaries, every step is built to make food sharing more efficient and more humane.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="card p-8">
              <div className="inline-flex items-center justify-center rounded-2xl bg-[#FFF4D9] h-14 w-14 text-[#DDA63A] mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Impact So Far</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className={`${stat.color} flex justify-center mb-4`}>{stat.icon}</div>
              <div className="text-4xl font-bold text-gray-800 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="card">
                <img src={story.image} alt={story.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
                  <p className="text-gray-600">{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#2E7D32] text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Join the Movement Against Hunger</h2>
          <p className="text-xl mb-8">Together we can achieve Zero Hunger by 2030</p>
          <button onClick={() => navigate('/login')} className="bg-[#DDA63A] px-8 py-3 rounded-full font-semibold hover:bg-[#F57C00] transition-all">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;