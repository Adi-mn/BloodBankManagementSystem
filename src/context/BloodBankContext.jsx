import React, { createContext, useState, useEffect } from 'react';

export const BloodBankContext = createContext();

export const BloodBankProvider = ({ children }) => {
  // Initial Mock Data
  const initialInventory = {
    'A+': 15, 'A-': 5,
    'B+': 20, 'B-': 3,
    'AB+': 8, 'AB-': 2,
    'O+': 25, 'O-': 1
  };

  const initialClinics = [
    { id: 1, name: 'City Central Hospital', location: 'Downtown', distance: '2 miles' },
    { id: 2, name: 'Metro Health Clinic', location: 'West End', distance: '5 miles' },
    { id: 3, name: 'Sunrise Blood Center', location: 'East Side', distance: '8 miles' }
  ];

  // State Management with localStorage
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('blood_inventory');
    return saved ? JSON.parse(saved) : initialInventory;
  });

  const [clinics, setClinics] = useState(() => {
    const saved = localStorage.getItem('clinics');
    return saved ? JSON.parse(saved) : initialClinics;
  });

  const [donationRequests, setDonationRequests] = useState(() => {
    const saved = localStorage.getItem('donation_requests');
    return saved ? JSON.parse(saved) : [];
  });

  const [patientRequests, setPatientRequests] = useState(() => {
    const saved = localStorage.getItem('patient_requests');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist State Changes
  useEffect(() => {
    localStorage.setItem('blood_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('donation_requests', JSON.stringify(donationRequests));
  }, [donationRequests]);

  useEffect(() => {
    localStorage.setItem('patient_requests', JSON.stringify(patientRequests));
  }, [patientRequests]);

  // Actions
  const updateInventory = (bloodGroup, quantityChange) => {
    setInventory(prev => ({
      ...prev,
      [bloodGroup]: Math.max(0, prev[bloodGroup] + quantityChange)
    }));
  };

  const registerDonation = (donorName, bloodGroup, clinicId) => {
    const newRequest = {
      id: Date.now(),
      donorName,
      bloodGroup,
      clinicId,
      status: 'Pending',
      date: new Date().toLocaleDateString()
    };
    setDonationRequests(prev => [...prev, newRequest]);
  };

  const requestBlood = (patientName, bloodGroup, clinicId, units) => {
    if (inventory[bloodGroup] >= units) {
      updateInventory(bloodGroup, -units);
      const newRequest = {
        id: Date.now(),
        patientName,
        bloodGroup,
        units,
        clinicId,
        status: 'Approved',
        date: new Date().toLocaleDateString()
      };
      setPatientRequests(prev => [...prev, newRequest]);
      return true; // Success
    }
    return false; // Not enough blood
  };

  return (
    <BloodBankContext.Provider value={{
      inventory,
      clinics,
      donationRequests,
      patientRequests,
      updateInventory,
      registerDonation,
      requestBlood
    }}>
      {children}
    </BloodBankContext.Provider>
  );
};
