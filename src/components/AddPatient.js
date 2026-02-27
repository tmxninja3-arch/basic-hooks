import React, { useState } from "react";

function AddPatient({ patients, setPatients }) {
  const [name, setName] = useState("");

  const addPatient = () => {
    if (name.trim() === "") return;

    setPatients([...patients, name]);
    setName("");
  };

  return (
    <div>
      <h2>Add Patient</h2>
      <input
        type="text"
        placeholder="Enter patient name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addPatient}>Add</button>
    </div>
  );
}

export default AddPatient;