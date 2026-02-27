import React, { createContext } from "react";

export const ClinicContext = createContext();

export const ClinicProvider = ({ children }) => {
  const clinicName = "City Medical Clinic";

  return (
    <ClinicContext.Provider value={{ clinicName }}>
      {children}
    </ClinicContext.Provider>
  );
};