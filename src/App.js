import React, { useState, useEffect, useContext } from "react";
import { ClinicContext } from "./context/ClinicContext";
import AddPatient from "./components/AddPatient";
import PatientList from "./components/PatientList";

function App() {
  const { clinicName } = useContext(ClinicContext);

  const [patients, setPatients] = useState([]);

  // // With Dependency
  // useEffect(() => {
  //   console.log("Patient list changed!");
  // }, [patients]); // dependency

// // Empty Dependency 

useEffect(() => {
  console.log("Runs only once on mount");
}, []);


  return (
    <div style={{ padding: "20px" }}>
      <h1>{clinicName}</h1>

      <AddPatient patients={patients} setPatients={setPatients} />

      <PatientList patients={patients} />

      <h3>Total Patients: {patients.length}</h3>
    </div>
  );
}

export default App;