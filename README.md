# FoodBridge - Zero Hunger Initiative

## 🌾 Overview

FoodBridge is a high-fidelity prototype web application addressing **UN Sustainable Development Goal 2: Zero Hunger**. The platform connects food donors (restaurants, supermarkets, farmers, hotels, households) with beneficiaries (NGOs, food banks, community centers, individuals in need) to reduce food waste and improve food redistribution.

## 🎯 Features

### Core Functionality
- **Donor Dashboard**: Manage donations, track impact
- **Beneficiary Dashboard**: Find and claim available food
- **Food Listings**: Search, filter, and sort available donations
- **Create Donation**: Easy form with image upload
- **Hunger Analytics**: Real-time statistics and charts
- **Interactive Map**: View donation spots and hunger hotspots
- **Messaging System**: Donor-beneficiary communication
- **Agricultural Support**: Farming tips and market updates
- **Admin Dashboard**: Platform monitoring and user management

## 🛠️ Technology Stack

- **Frontend**: React.js with Vite
- **Styling**: Tailwind CSS
- **UI Components**: Material UI (MUI)
- **Charts**: Recharts
- **Maps**: Leaflet.js with React-Leaflet
- **Icons**: Lucide React, React Icons
- **Routing**: React Router v6
- **State Management**: React Context API

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/foodbridge.git
cd foodbridge
Install dependencies:

bash
npm install
Start the development server:

bash
npm run dev
Open your browser and navigate to http://localhost:5173

📁 Project Structure
text
foodbridge/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── AboutSDG.jsx
│   │   ├── Login.jsx
│   │   ├── DonorDashboard.jsx
│   │   ├── BeneficiaryDashboard.jsx
│   │   ├── CreateDonation.jsx
│   │   ├── FoodListings.jsx
│   │   ├── HungerAnalytics.jsx
│   │   ├── HungerMap.jsx
│   │   ├── Messaging.jsx
│   │   ├── AgriculturalSupport.jsx
│   │   └── AdminDashboard.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── DonationContext.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
└── README.md