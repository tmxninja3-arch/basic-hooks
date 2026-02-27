// src/components/PatientList.js
import React, { useState, useEffect } from 'react';

const PatientList = ({ patients }) => {
  const [displayCount, setDisplayCount] = useState(0);

  // useEffect with empty dependency array - runs only once on mount
  useEffect(() => {
    console.log('PatientList component mounted');
    setDisplayCount(patients.length);
  }, []); 




  // useEffect with patients dependency - runs when patients change
  useEffect(() => {
    console.log('Patients updated:', patients);
    setDisplayCount(patients.length);
    
    // Simulate some side effect when patients change
    if (patients.length > 0) {
      console.log(`Currently managing ${patients.length} patients`);
    }
  }, [patients]); // Runs when patients array changes




  // useEffect with no dependency array - runs on every render
  useEffect(() => {
    console.log('PatientList rendered');
  }); 




  return (
    <div style={styles.listContainer}>
      <h3>👥 Patient List ({displayCount} patients)</h3>
      
      {patients.length === 0 ? (
        <p style={styles.emptyMessage}>No patients registered yet.</p>
      ) : (
        <ul style={styles.list}>
          {patients.map(patient => (
            <li key={patient.id} style={styles.patientItem}>
              <div style={styles.patientInfo}>
                <strong>👤 {patient.name}</strong>
                <span>Age: {patient.age}</span>
                <span>Condition: {patient.condition}</span>
                <span>Admission: {patient.admissionDate}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const styles = {
  listContainer: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #dee2e6'
  },
  emptyMessage: {
    color: '#6c757d',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: '20px'
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  patientItem: {
    backgroundColor: 'white',
    padding: '15px',
    margin: '10px 0',
    borderRadius: '4px',
    border: '1px solid #dee2e6',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  patientInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  }
};

export default PatientList;