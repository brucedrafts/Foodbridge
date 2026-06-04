import React, { createContext, useState, useContext } from 'react';
import { mockDonations } from '../data/mockData';

const DonationContext = createContext();

export const useDonations = () => useContext(DonationContext);

export const DonationProvider = ({ children }) => {
  const [donations, setDonations] = useState(mockDonations);

  const addDonation = (donation) => {
    const newDonation = {
      ...donation,
      id: donations.length + 1,
      createdAt: new Date().toISOString(),
      status: 'available'
    };
    setDonations([newDonation, ...donations]);
  };

  const claimDonation = (id) => {
    setDonations(donations.map(d => 
      d.id === id ? { ...d, status: 'claimed' } : d
    ));
  };

  return (
    <DonationContext.Provider value={{ donations, addDonation, claimDonation }}>
      {children}
    </DonationContext.Provider>
  );
};