// src/components/ClinicContext.js
import React, { createContext, useState } from 'react';

// Create context
export const ClinicContext = createContext();

// Provider component
export const ClinicProvider = ({ children }) => {
  const [clinicInfo, setClinicInfo] = useState({
    name: "City Medical Center",
    address: "123 Health Street, Medical District",
    phone: "+1-555-HEALTH"
  });

  return (
    <ClinicContext.Provider value={{ clinicInfo, setClinicInfo }}>
      {children}
    </ClinicContext.Provider>
  );
};