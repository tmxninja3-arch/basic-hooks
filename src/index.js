import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ClinicProvider } from "./context/ClinicContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <ClinicProvider>
    <App />
  </ClinicProvider>
);