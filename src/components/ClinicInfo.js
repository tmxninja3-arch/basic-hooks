// src/components/ClinicInfo.js
import React, { useContext } from 'react';
import { ClinicContext } from './ClinicContext';

const ClinicInfo = () => {
  // Use useContext to access clinic information
  const { clinicInfo } = useContext(ClinicContext);

  return (
    <div style={styles.infoContainer}>
      <h2 style={styles.clinicName}>🏥 {clinicInfo.name}</h2>
      <div style={styles.infoDetails}>
        <p>📍 <strong>Address:</strong> {clinicInfo.address}</p>
        <p>📞 <strong>Phone:</strong> {clinicInfo.phone}</p>
      </div>
    </div>
  );
};

const styles = {
  infoContainer: {
    backgroundColor: '#28a745',
    color: 'white',
    padding: '30px',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  clinicName: {
    margin: '0 0 15px 0',
    fontSize: '28px'
  },
  infoDetails: {
    fontSize: '16px',
    lineHeight: '1.8'
  }
};

export default ClinicInfo;