export const mockDonations = [
  {
    id: 1,
    foodName: 'Fresh Vegetables',
    category: 'Vegetables',
    quantity: '50 kg',
    expiryDate: '2027-01-15',
    location: 'Downtown Market',
    donor: 'Green Grocers',
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400&auto=format&fit=crop&q=80',
    distance: '1.2 km',
    status: 'available'
  },
  {
    id: 2,
    foodName: 'Bread Assortment',
    category: 'Bakery',
    quantity: '30 loaves',
    expiryDate: '2027-01-10',
    location: 'Sunshine Bakery',
    donor: 'Sunshine Bakery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80',
    distance: '2.5 km',
    status: 'available'
  },
  {
    id: 3,
    foodName: 'Rice & Grains',
    category: 'Grains',
    quantity: '100 kg',
    expiryDate: '2027-03-20',
    location: 'Whole Foods Store',
    donor: 'Whole Foods',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&auto=format&fit=crop&q=80',
    distance: '3.8 km',
    status: 'available'
  }
];

export const analyticsData = {
  monthlyDonations: [
    { month: 'Jan', donations: 450, meals: 13500 },
    { month: 'Feb', donations: 520, meals: 15600 },
    { month: 'Mar', donations: 610, meals: 18300 },
    { month: 'Apr', donations: 580, meals: 17400 },
    { month: 'May', donations: 720, meals: 21600 },
    { month: 'Jun', donations: 850, meals: 25500 }
  ],
  beneficiaries: [
    { month: 'Jan', count: 120 },
    { month: 'Feb', count: 180 },
    { month: 'Mar', count: 250 },
    { month: 'Apr', count: 310 },
    { month: 'May', count: 450 },
    { month: 'Jun', count: 580 }
  ],
  wasteReduction: 12500 // kg of food waste reduced
};

export const chatMessages = [
  {
    id: 1,
    sender: 'Fresh Foods Market',
    receiver: 'Community Kitchen',
    message: 'We have 50kg of fresh vegetables available today',
    timestamp: '2027-01-08T10:30:00',
    read: true
  },
  {
    id: 2,
    sender: 'Community Kitchen',
    receiver: 'Fresh Foods Market',
    message: 'Thank you! We will send a volunteer to pick up',
    timestamp: '2027-01-08T10:35:00',
    read: true
  }
];