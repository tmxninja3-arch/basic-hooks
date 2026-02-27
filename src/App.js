// src/App.js
import React, { useState, useEffect } from 'react';
import { ClinicProvider } from './components/ClinicContext';
import ClinicInfo from './components/ClinicInfo';
import PatientForm from './components/PatientForm';
import PatientList from './components/PatientList';

const AppContent = () => {
  // useState for managing patients
  const [patients, setPatients] = useState([]);

  // useEffect with empty dependency array - runs only once on mount
  useEffect(() => {
    console.log('App component mounted - initializing data');
    
    // Simulate fetching initial data
    const initialPatients = [
      {
        id: 1,
        name: "John Smith",
        age: 45,
        condition: "General Checkup",
        admissionDate: new Date().toLocaleDateString()
      },
      {
        id: 2,
        name: "Emily Johnson",
        age: 32,
        condition: "Flu",
        admissionDate: new Date().toLocaleDateString()
      }
    ];
    
    setPatients(initialPatients);
  }, []); // Empty array = runs only once

  // Function to add new patient
  const addPatient = (newPatient) => {
    setPatients(prevPatients => [...prevPatients, newPatient]);
  };

  return (
    <div style={styles.appContainer}>
      <h1 style={styles.appTitle}>🏥 Medical Clinic Management System</h1>
      
      {/* Display clinic information using useContext */}
      <ClinicInfo />
      
      {/* Patient form using useState */}
      <PatientForm onAddPatient={addPatient} />
      
      {/* Patient list using useEffect */}
      <PatientList patients={patients} />
    </div>
  );
};

const styles = {
  appContainer: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  appTitle: {
    textAlign: 'center',
    color: '#343a40',
    marginBottom: '30px'
  }
};

const App = () => {
  return (
    <ClinicProvider>
      <AppContent />
    </ClinicProvider>
  );
};

export default App;