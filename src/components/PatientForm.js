// src/components/PatientForm.js
import React, { useState } from 'react';

const PatientForm = ({ onAddPatient }) => {
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [condition, setCondition] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!patientName || !age || !condition) {
      alert('Please fill in all fields');
      return;
    }

    // Create new patient object
    const newPatient = {
      id: Date.now(),
      name: patientName,
      age: parseInt(age),
      condition: condition,
      admissionDate: new Date().toLocaleDateString()
    };

    // Add patient using the callback function
    onAddPatient(newPatient);

    // Reset form
    setPatientName('');
    setAge('');
    setCondition('');
  };

  return (
    <div style={styles.formContainer}>
      <h3>🏥 Add New Patient</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label>Patient Name:</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Enter patient name"
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Age:</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter age"
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Condition:</label>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            style={styles.input}
          >
            <option value="">Select condition</option>
            <option value="General Checkup">General Checkup</option>
            <option value="Flu">Flu</option>
            <option value="Injury">Injury</option>
            <option value="Chronic Condition">Chronic Condition</option>
            <option value="Emergency">Emergency</option>
          </select>
        </div>

        <button type="submit" style={styles.button}>
          ➕ Add Patient
        </button>
      </form>
    </div>
  );
};

const styles = {
  formContainer: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
    margin: '20px 0',
    border: '1px solid #dee2e6'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  input: {
    padding: '10px',
    border: '1px solid #ced4da',
    borderRadius: '4px',
    fontSize: '14px'
  },
  button: {
    padding: '12px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  }
};

export default PatientForm;